// Makes one mp3 per approved narration sentence with the free Kokoro
// voice model (voice "af_heart"). Runs on this computer only: no account, no API key, no paid service.
// It also writes public/narration/timing.json: when each cue word is spoken, so pictures appear on their word.
//
//   cd tools/voice
//   npm install
//   node generate.mjs            (only remakes files whose words changed; always refreshes the timing)
//   node generate.mjs --all      (remakes every file)
//   node generate.mjs --phonemes (only prints how each sentence will be pronounced)

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { KokoroTTS } from 'kokoro-js'
import { Mp3Encoder } from '@breezystack/lamejs'
import { phonemize } from 'phonemizer'
import { chapters } from '../../src/explore.ts'
import { info, infoFile, infoWords } from '../../src/info.ts'
import { audioFile, spoken } from '../../src/script.ts'
import { env } from '@huggingface/transformers'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.resolve(here, '../../public/narration')
const manifestPath = path.join(here, 'manifest.json')
const timingPath = path.join(out, 'timing.json')
const VOICE = 'af_heart'
const SPEED = 0.95 // a little slower than normal, for a calm pace
const MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX'

const args = new Set(process.argv.slice(2))
const sentenceJobs = chapters.flatMap(c => c.sentences.map((s, si) => ({ file: audioFile(c.no, si), text: s.text, say: spoken(s.text), cues: s.cues })))
const jobs = [...sentenceJobs, ...Object.keys(info).map(t => ({ file: infoFile(t), text: infoWords(t), say: spoken(infoWords(t)), cues: [] }))]
env.allowRemoteModels = false // use only the voice model already on this computer

if (args.has('--phonemes')) {
  for (const job of jobs) console.log(job.file, (await phonemize(job.say, 'en-us')).join(' '))
  process.exit(0)
}

const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {}
const timing = fs.existsSync(timingPath) ? JSON.parse(fs.readFileSync(timingPath, 'utf8')) : {}
fs.mkdirSync(out, { recursive: true })
const todo = jobs.filter(job => args.has('--all') || manifest[job.file] !== job.say || !fs.existsSync(path.join(out, job.file)) || (job.cues.length && !timing[job.file]?.speech))

/** Trims silence at both ends, keeping a short natural edge. The app adds the pause between sentences. */
function trim(samples, rate) {
  const limit = 0.004
  let a = 0, b = samples.length - 1
  while (a < b && Math.abs(samples[a]) < limit) a++
  while (b > a && Math.abs(samples[b]) < limit) b--
  const pad = Math.round(rate * 0.06)
  return samples.subarray(Math.max(0, a - pad), Math.min(samples.length, b + pad))
}

/** The stretches of speech between pauses, in seconds. */
function speechParts(samples, rate) {
  const win = Math.round(rate * 0.01)
  const loud = []
  for (let i = 0; i + win <= samples.length; i += win) {
    let sum = 0
    for (let j = i; j < i + win; j++) sum += samples[j] * samples[j]
    loud.push(Math.sqrt(sum / win) > 0.012)
  }
  const parts = []
  let start = -1, quiet = 0
  for (let k = 0; k < loud.length; k++) {
    if (loud[k]) {
      if (start < 0) start = k
      quiet = 0
    } else if (start >= 0 && ++quiet >= 14) {
      parts.push([start / 100, (k - quiet + 1) / 100])
      start = -1
      quiet = 0
    }
  }
  if (start >= 0) parts.push([start / 100, (loud.length - quiet) / 100])
  return parts
}

function toMp3(samples, rate) {
  const pcm = new Int16Array(samples.length)
  for (let i = 0; i < samples.length; i++) pcm[i] = Math.max(-1, Math.min(1, samples[i])) * 0x7fff
  const encoder = new Mp3Encoder(1, rate, 64)
  const parts = []
  for (let i = 0; i < pcm.length; i += 1152) {
    const chunk = encoder.encodeBuffer(pcm.subarray(i, i + 1152))
    if (chunk.length) parts.push(Buffer.from(chunk))
  }
  const end = encoder.flush()
  if (end.length) parts.push(Buffer.from(end))
  return Buffer.concat(parts)
}

/** How long a piece of text takes to say, counted in sounds. */
async function weight(text) {
  const t = spoken(text).trim()
  if (!t) return 0
  return (await phonemize(t, 'en-us')).join('').replace(/[\sˈˌ.,;:!?'"-]/g, '').length
}

/** When each cue word is spoken. Each comma or colon in the text is pinned to the pause heard nearest to where
 *  it should fall; between those pins, the sounds are spread over the time spent speaking (pauses left out).
 *  So a pause where the text has no comma, or a faster or slower stretch, cannot shift the words after it. */
async function cueTimes(job, speech) {
  const text = job.text
  const total = (await weight(text)) || 1
  // Real time for a fraction of the speaking time between t0 and t1.
  const within = (t0, t1, f) => {
    const bits = speech.map(([s, e]) => [Math.max(s, t0), Math.min(e, t1)]).filter(([s, e]) => e > s)
    let left = f * bits.reduce((t, [s, e]) => t + e - s, 0)
    for (const [s, e] of bits) {
      if (left <= e - s) return s + left
      left -= e - s
    }
    return t1
  }
  const start = speech[0][0], end = speech[speech.length - 1][1]
  const gaps = speech.slice(1).map(([s], k) => ({ from: speech[k][1], to: s }))
  // Commas and heard pauses are matched in order, all together, so that their places fit best overall.
  // Leaving a comma without a pause, or a clear pause without a comma, costs more than a poor fit.
  const commas = []
  for (const m of text.matchAll(/[,;:]\s/g)) {
    const w = await weight(text.slice(0, m.index))
    commas.push({ w, guess: within(start, end, w / total) })
  }
  const skipComma = 2, skipGap = g => (g.to - g.from > 0.3 ? 1.5 : 0.2)
  const I = commas.length, J = gaps.length
  const cost = Array.from({ length: I + 1 }, () => Array(J + 1).fill(Infinity))
  const how = Array.from({ length: I + 1 }, () => Array(J + 1).fill(''))
  cost[0][0] = 0
  for (let i = 0; i <= I; i++) for (let j = 0; j <= J; j++) {
    const c = cost[i][j]
    if (c === Infinity) continue
    if (i < I && c + skipComma < cost[i + 1][j]) { cost[i + 1][j] = c + skipComma; how[i + 1][j] = 'c' }
    if (j < J && c + skipGap(gaps[j]) < cost[i][j + 1]) { cost[i][j + 1] = c + skipGap(gaps[j]); how[i][j + 1] = 'g' }
    if (i < I && j < J) {
      const m = c + (commas[i].guess - gaps[j].from) ** 2
      if (m < cost[i + 1][j + 1]) { cost[i + 1][j + 1] = m; how[i + 1][j + 1] = 'm' }
    }
  }
  const matched = []
  for (let i = I, j = J; i > 0 || j > 0;) {
    const h = how[i][j]
    if (h === 'm') { matched.unshift([commas[i - 1].w, gaps[j - 1]]); i--; j-- }
    else if (h === 'c') i--
    else j--
  }
  const pins = [[0, start]]
  for (const [w, g] of matched) pins.push([w, g.from], [w + 1e-6, g.to])
  pins.push([total, end])
  const times = []
  for (const cue of job.cues) {
    const at = Math.max(0, text.indexOf(cue.at))
    const w = await weight(text.slice(0, at))
    let k = 0
    while (k < pins.length - 2 && pins[k + 1][0] <= w) k++
    const [w0, t0] = pins[k], [w1, t1] = pins[k + 1]
    const t = within(t0, t1, w1 > w0 ? (w - w0) / (w1 - w0) : 0)
    times.push(Math.max(0, +(t - 0.05).toFixed(3)))
  }
  return times
}

if (todo.length) {
  console.log(`Loading Kokoro (${MODEL})…`)
  const tts = await KokoroTTS.from_pretrained(MODEL, { dtype: 'fp32', device: 'cpu' })
  for (const [n, job] of todo.entries()) {
    const audio = await tts.generate(job.say, { voice: VOICE, speed: SPEED })
    const samples = trim(audio.audio, audio.sampling_rate)
    fs.writeFileSync(path.join(out, job.file), toMp3(samples, audio.sampling_rate))
    manifest[job.file] = job.say
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
    if (job.cues.length) timing[job.file] = { dur: +(samples.length / audio.sampling_rate).toFixed(3), speech: speechParts(samples, audio.sampling_rate) }
    console.log(`${n + 1}/${todo.length}  ${job.file}  ${(samples.length / audio.sampling_rate).toFixed(1)}s  ${job.text}`)
  }
}

// Cue times are worked out again every run, so changing a cue needs no new recording.
for (const job of sentenceJobs) {
  const t = timing[job.file]
  if (t?.speech) t.cues = await cueTimes(job, t.speech)
}
const wanted = new Set(jobs.map(job => job.file))
for (const key of Object.keys(timing)) if (!wanted.has(key)) delete timing[key]
fs.writeFileSync(timingPath, JSON.stringify(timing) + '\n')

// Remove files for sentences that no longer exist.
for (const file of fs.readdirSync(out)) if (file.endsWith('.mp3') && !wanted.has(file)) fs.rmSync(path.join(out, file))
for (const key of Object.keys(manifest)) if (!wanted.has(key)) delete manifest[key]
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log('Done.')

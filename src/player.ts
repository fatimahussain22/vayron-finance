// Plays the tour or one chapter, or shows a layer to explore.
// One recorded sentence at a time; each picture appears as its word is spoken.
import { useSyncExternalStore } from 'react'
import { asset } from './asset'
import { clock } from './clock'
import { chapters } from './explore'
import { infoFile } from './info'
import { audioFile, chapters as told } from './script'
import { DOCK, animate, cameraNow, cameraTo, layerView, reveal, revealMs, runAlong, setState, showAll, zoomBy } from './stage'

export const speeds = [0.75, 1, 1.25, 1.5]
const gap = 450
/** The longest time, in seconds, that pictures may start before the voice, and that one cue may take. */
const PRE = 0.75, LONGEST = 1.3
// The tour plays the told chapters. The Explore chapters come after them in the list.
const tour = told.map((_, i) => i)

export type View = {
  screen: 'start' | 'play' | 'explore'
  layer: 1 | 2 | 3
  /** Chapters being played (places in `chapters`), and the one playing now. */
  list: number[]
  seg: number
  index: number
  caption: string
  /** The end of a tour (on the full map) or of one chapter. */
  ended: boolean
  paused: boolean
  speed: number
  muted: boolean
  captions: boolean
  /** The clicked picture whose words are being said now. */
  about: string | null
}
type Timing = Record<string, { dur: number; cues?: number[] }>
let timing: Timing = {}
export const timingReady = (window.__offline
  ? Promise.resolve(JSON.parse(atob(window.__offline['narration/timing.json'].split(',')[1])))
  : fetch(asset('narration/timing.json')).then(r => (r.ok ? r.json() : {}))).then(t => { timing = t }).catch(() => {})

declare global { interface Window { __cues?: { file: string; at: string; word: number; shown: number }[]; __voice?: { file: string; ok: boolean }[]; __about?: { file: string; ok: boolean }[]; __rec?: { file: string; at: number }[] } }

class Player {
  view: View = { screen: 'start', layer: 1, list: tour, seg: 0, index: -1, caption: '', ended: false, paused: false, speed: 1, muted: false, captions: true, about: null }
  private subs = new Set<() => void>()
  private control?: AbortController
  private audio?: HTMLAudioElement

  subscribe = (f: () => void) => {
    this.subs.add(f)
    return () => { this.subs.delete(f) }
  }
  private set(patch: Partial<View>) {
    this.view = { ...this.view, ...patch }
    this.subs.forEach(f => f())
  }
  get isTour() { return this.view.list.length > 1 }
  /** The full map is on screen: every picture can be clicked, and the view can be zoomed. */
  get onMap() { return this.view.screen === 'explore' || (this.view.screen === 'play' && this.view.ended && this.isTour) }

  /** Says the words of a clicked picture. The tour is already waiting. */
  private words?: HTMLAudioElement
  playAbout(topic: string) {
    this.stopAbout()
    const file = infoFile(topic), audio = new Audio(asset(`narration/${file}`))
    this.words = audio
    audio.preservesPitch = true
    audio.playbackRate = this.view.speed
    audio.muted = this.view.muted
    const finish = (ok: boolean) => {
      if (this.words !== audio) return
      ;(window.__about ??= []).push({ file, ok })
      this.words = undefined
      this.set({ about: null })
    }
    audio.onended = () => finish(true)
    audio.onerror = () => finish(false)
    this.set({ about: topic })
    audio.play().catch(() => finish(false))
  }
  stopAbout() {
    if (!this.words) return
    this.words.pause()
    this.words = undefined
    this.set({ about: null })
  }

  private halt() {
    this.stopAbout()
    this.control?.abort()
    this.control = undefined
    this.audio?.pause()
    this.audio = undefined
  }
  private fresh() {
    this.halt()
    this.control = new AbortController()
    return this.control.signal
  }

  private play(audio: HTMLAudioElement, signal: AbortSignal) {
    return new Promise<boolean>(resolve => {
      let over = false
      const finish = (ok: boolean) => {
        if (over) return
        over = true
        signal.removeEventListener('abort', aborted)
        audio.pause()
        resolve(ok)
      }
      const aborted = () => finish(true)
      signal.addEventListener('abort', aborted, { once: true })
      audio.onended = () => finish(true)
      audio.onerror = () => finish(false)
      this.audio = audio
      if (!clock.paused) audio.play().catch(() => { if (!clock.paused) finish(false) })
    })
  }

  /** When each cue starts, so that its last picture is complete on its word. If the first word comes too soon
   *  for that, the pictures start up to PRE seconds before the voice, inside the pause after the last sentence. */
  private plan(c: number, si: number) {
    const s = chapters[c].sentences[si], measured = timing[audioFile(chapters[c].no, si)]
    const estimate = measured?.dur ?? 0.9 + s.text.length * 0.062
    const cues = s.cues.map((cue, k) => {
      const word = measured?.cues?.[k] || (Math.max(0, s.text.indexOf(cue.at)) / s.text.length) * estimate
      const sum = (cue.show ?? []).reduce((t, id) => t + revealMs(id), 0) / 1000, cam = cue.camera ? 0.6 : 0
      return { cue, word, sum, cam, lead: Math.min(sum, LONGEST) + cam }
    })
    const pre = Math.min(PRE, Math.max(0, ...cues.map(q => q.lead - q.word)))
    return { estimate, pre, cues: cues.map(q => ({ ...q, lead: Math.min(q.lead, q.word + pre), pace: q.sum ? Math.max(0.1, Math.min(q.lead, q.word + pre) - q.cam) / q.sum : 1 })) }
  }

  /** Voice files are fetched one sentence ahead, so each one starts at once. */
  private waiting = new Map<string, HTMLAudioElement>()
  private load(file: string) {
    const audio = this.waiting.get(file) ?? new Audio(asset(`narration/${file}`))
    this.waiting.delete(file)
    audio.preload = 'auto'
    return audio
  }
  private loadNext(c: number, si: number) {
    const { list, seg } = this.view, more = si + 1 < chapters[c].sentences.length, next = more ? c : list[seg + 1]
    this.waiting.clear()
    if (next === undefined) return
    const file = audioFile(chapters[next].no, more ? si + 1 : 0)
    this.waiting.set(file, this.load(file))
  }

  private async speak(c: number, si: number, signal: AbortSignal) {
    const { no } = chapters[c], s = chapters[c].sentences[si], file = audioFile(no, si), { estimate, pre, cues } = this.plan(c, si)
    this.set({ caption: s.text })
    for (const id of s.hide ?? []) animate(id, 0, 300, signal)
    const dock = s.dock ? DOCK : 0, travel = cameraTo(s.camera, 1000, signal, dock)

    const audio = this.load(file)
    this.loadNext(c, si)
    audio.preservesPitch = true
    audio.playbackRate = this.view.speed
    audio.muted = this.view.muted
    // While the video is made the voice is not played: its place in time is logged and added later.
    const recording = clock.manual, asked = clock.now
    // The pictures and the voice start together, so wait for the voice to be ready, but never for long.
    if (!recording) await clock.until(() => audio.readyState >= 3 || !!audio.error || clock.now - asked > 1500, signal)
    if (signal.aborted) return
    let start = clock.now + pre * 1000, began = false, failed = recording, done = false
    // Seconds on the voice's own time line; below 0 before it starts.
    const now = () => (!began || failed ? (clock.now - start) / 1000 : audio.currentTime)

    const chains = cues.map(async ({ cue, word, lead, pace }) => {
      await clock.until(() => done || now() >= word - lead, signal)
      if (signal.aborted) return
      for (const id of cue.hide ?? []) animate(id, 0, 300, signal)
      if (cue.camera) await cameraTo(cue.camera, 600, signal, dock)
      if (cue.run) runAlong(cue.run, signal)
      for (const id of cue.show ?? []) {
        if (signal.aborted) return
        await reveal(id, signal, pace)
      }
      ;(window.__cues ??= []).push({ file, at: cue.at, word, shown: now() })
    })
    await clock.sleep(pre * 1000, signal)
    if (signal.aborted) return
    began = true
    start = clock.now
    if (recording) (window.__rec ??= []).push({ file, at: clock.now })
    const ok = failed ? false : await this.play(audio, signal)
    if (!signal.aborted) (window.__voice ??= []).push({ file, ok })
    if (!ok && !signal.aborted) {
      failed = true
      await clock.until(() => (clock.now - start) / 1000 >= estimate, signal)
    }
    done = true
    await Promise.all([...chains, travel])
    if (this.audio === audio) this.audio = undefined
  }

  private async run(from: number, signal: AbortSignal) {
    await timingReady
    const { list } = this.view
    for (let k = from; k < list.length; k++) {
      const ch = chapters[list[k]]
      for (let i = 0; i < ch.sentences.length; i++) {
        if (signal.aborted) return
        this.set({ seg: k, index: i, layer: ch.layer })
        await this.speak(list[k], i, signal)
        const last = i === ch.sentences.length - 1, next = last ? (k < list.length - 1 ? this.plan(list[k + 1], 0).pre : 0) : this.plan(list[k], i + 1).pre
        await clock.sleep(Math.max(80, (last ? gap * 2 : gap) - next * 1000), signal)
      }
    }
    if (!signal.aborted) this.finish()
  }
  private finish() {
    if (this.isTour) {
      showAll()
      this.set({ ended: true, index: -1, caption: '', layer: 2, seg: this.view.list.length - 1 })
      cameraTo(layerView(2), 900, this.fresh())
    } else this.set({ ended: true, index: -1, caption: 'End of this chapter. Press Play to hear it again, or go back to the map.' })
  }

  /** Jumps to the start of a chapter in the list. */
  seek(seg: number) {
    const signal = this.fresh()
    const c = this.view.list[seg]
    setState(c, -1)
    // Playing on from chapter 1 zooms into Vayron; a jump starts right there.
    cameraNow(chapters[c].sentences[0].camera, chapters[c].sentences[0].dock ? DOCK : 0)
    this.set({ screen: 'play', seg, index: 0, caption: '', ended: false, layer: chapters[c].layer })
    this.run(seg, signal)
  }
  private begin(list: number[]) {
    clock.paused = false
    this.set({ list, paused: false })
    this.seek(0)
  }
  playTour() { this.begin(tour) }
  playChapter(no: number) {
    const i = chapters.findIndex(c => c.no === no)
    if (i >= 0) this.begin([i])
  }

  /** Explore a layer: everything in it is shown and can be clicked. */
  explore(layer: 1 | 2) {
    const wasOnMap = this.onMap
    const signal = this.fresh()
    clock.paused = false
    showAll()
    this.set({ screen: 'explore', layer, paused: false, ended: false, caption: '', index: -1 })
    if (wasOnMap || layer === 1) cameraTo(layerView(layer), 900, signal)
    else cameraNow(layerView(layer))
  }
  openExplore() {
    this.explore(1)
    cameraNow(layerView(1))
  }
  home() {
    this.halt()
    clock.paused = false
    this.set({ screen: 'start', paused: false, ended: false, caption: '', index: -1 })
  }
  zoom(dir: 1 | -1) {
    if (this.view.layer === 1) { if (dir === 1) this.explore(2); return }
    if (!zoomBy(dir === 1 ? 1.4 : 1 / 1.4, 0.5, 0.5, 250) && dir === -1) this.explore(1)
  }

  /** Shows a moment without playing it, for checking the screen. */
  preview(no: number, sentence: number) {
    this.halt()
    clock.paused = true
    const c = Math.max(0, chapters.findIndex(ch => ch.no === no))
    const s = Math.min(chapters[c].sentences.length, Math.max(1, sentence)) - 1
    const def = chapters[c].sentences[s]
    setState(c, s)
    cameraNow([...def.cues].reverse().find(q => q.camera)?.camera ?? def.camera, def.dock ? DOCK : 0)
    const inTour = c < tour.length
    this.set({ screen: 'play', list: inTour ? tour : [c], seg: inTour ? c : 0, index: s, caption: def.text, ended: false, paused: true, layer: chapters[c].layer })
  }

  pause() {
    clock.paused = true
    this.audio?.pause()
    this.set({ paused: true })
  }
  resume() {
    this.stopAbout()
    clock.paused = false
    if (this.audio && !this.audio.ended) this.audio.play().catch(() => {})
    this.set({ paused: false })
  }
  toggle() {
    const v = this.view
    if (v.screen !== 'play') return
    if (v.ended) return this.seek(0)
    if (!this.control) {
      this.resume()
      return this.seek(v.seg)
    }
    if (v.paused) this.resume()
    else this.pause()
  }
  next() {
    const v = this.view
    if (v.screen !== 'play' || v.ended) return
    if (v.seg < v.list.length - 1) return this.seek(v.seg + 1)
    this.halt()
    if (v.paused) this.resume()
    this.finish()
  }
  prev() {
    const v = this.view
    if (v.screen !== 'play') return
    if (v.ended) return this.seek(v.list.length - 1)
    this.seek(v.index > 0 ? v.seg : Math.max(0, v.seg - 1))
  }
  setSpeed(speed: number) {
    clock.speed = speed
    if (this.audio) this.audio.playbackRate = speed
    if (this.words) this.words.playbackRate = speed
    this.set({ speed })
  }
  toggleMute() {
    const muted = !this.view.muted
    if (this.audio) this.audio.muted = muted
    if (this.words) this.words.muted = muted
    this.set({ muted })
  }
  toggleCaptions() { this.set({ captions: !this.view.captions }) }
}
export const player = new Player()
export const usePlayer = () => useSyncExternalStore(player.subscribe, () => player.view)

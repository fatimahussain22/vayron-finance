// What is visible and where the camera looks. Everything moves on the shared clock,
// so pause and speed apply to the voice, the drawing and the camera together.
import { clock } from './clock'
import { doors } from './flows'
import { LAYER1, LAYER2, edges, layerIds, nodes } from './map'
import { chapters } from './explore'

export type Rect = { x: number; y: number; w: number; h: number }
/** The part of the screen, on the right, that the debit and credit panel takes in layer 3. */
export const DOCK = 0.47
export const store = {
  /** Progress of each part or arrow, from 0 (hidden) to 1 (shown). */
  p: {} as Record<string, number>,
  /** Coins and dots travelling along arrows that are already drawn, from 0 to 1. */
  run: {} as Record<string, number>,
  cam: { x: 0, y: 0, w: 2520, h: 1040 } as Rect,
  /** The share of the view kept free for that panel now: 0 or DOCK, or in between while it slides. */
  dock: 0,
  aspect: 16 / 9,
  stageW: 1600,
  fade: 1,
  version: 0,
}

const subs = new Set<() => void>()
let queued = false
export function subscribe(f: () => void) {
  subs.add(f)
  return () => { subs.delete(f) }
}
/** Tells the screen to redraw, at most once a frame. */
export function bump() {
  const draw = () => { queued = false; store.version++; subs.forEach(f => f()) }
  if (clock.manual) return draw()
  if (queued) return
  queued = true
  requestAnimationFrame(draw)
}

export const EDGE_MS = 550
export const NODE_MS = 450
export const revealMs = (id: string) => (id in edges ? EDGE_MS : id.endsWith('-lines') ? 900 : NODE_MS)
export function animate(id: string, to: number, ms: number, signal?: AbortSignal) {
  const from = store.p[id] ?? 0
  if (from === to) return Promise.resolve()
  return clock.tween(ms, t => { store.p[id] = from + (to - from) * t; bump() }, signal)
}
export const reveal = (id: string, signal?: AbortSignal, pace = 1) => animate(id, 1, revealMs(id) * pace, signal)
export async function runAlong(ids: string[], signal?: AbortSignal) {
  await clock.tween(1300, t => { for (const id of ids) store.run[id] = t; bump() }, signal)
  for (const id of ids) delete store.run[id]
  bump()
}

// ---- camera

let lastIds: string[] = LAYER2, lastDock = 0
export function bounds(names: string[]) {
  const ids = names.flatMap(n => (n.endsWith('*') ? Object.keys(nodes).filter(id => id.startsWith(n.slice(0, -1))) : [n]))
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const id of ids) {
    const n = nodes[id]
    if (!n) continue
    x0 = Math.min(x0, n.x + n.box[0]); y0 = Math.min(y0, n.y + n.box[1])
    x1 = Math.max(x1, n.x + n.box[2]); y1 = Math.max(y1, n.y + n.box[3])
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
}
/** The view that holds the parts. With `dock`, they sit in the free part on the left. */
export function fit(ids: string[], minWidth = 1250, dock = 0): Rect {
  const b = bounds(ids)
  const pad = b.h > 900 ? 18 : 36
  const aspect = store.aspect * (1 - dock)
  let w = Math.max(b.w + pad * 2, minWidth * (1 - dock)), h = b.h + pad * 2
  if (w / h < aspect) w = h * aspect
  else h = w / aspect
  return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w: w / (1 - dock), h }
}
const mix = (a: Rect, b: Rect, t: number): Rect => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t })
const grow = (r: Rect, f: number): Rect => ({ x: r.x + r.w * (1 - f) / 2, y: r.y + r.h * (1 - f) / 2, w: r.w * f, h: r.h * f })
const glide = (from: Rect, to: Rect, ms: number, signal?: AbortSignal, fade?: [number, number]) =>
  clock.tween(ms, t => { store.cam = mix(from, to, t); if (fade) store.fade = fade[0] + (fade[1] - fade[0]) * t; bump() }, signal)

const depth = (r: Rect) => (r.y + r.h / 2 < -1000 ? 1 : r.y + r.h / 2 < 2000 ? 2 : 3)
/** Glides to the parts. Between layers it zooms into the picture that opens (or out of it); other long jumps fade. */
export async function cameraTo(ids: string[], ms: number, signal?: AbortSignal, dock = 0) {
  const before = lastIds, dock0 = store.dock
  lastIds = ids; lastDock = dock
  const from = { ...store.cam }, to = fit(ids, undefined, dock)
  const far = Math.hypot(to.x + to.w / 2 - (from.x + from.w / 2), to.y + to.h / 2 - (from.y + from.h / 2)) > 1.8 * Math.max(from.h, to.h)
  if (!far) {
    if (dock !== dock0) clock.tween(ms, t => { store.dock = dock0 + (dock - dock0) * t }, signal)
    return glide(from, to, ms, signal)
  }
  const a = depth(from), b = depth(to), into = a < b, out = a > b
  const deep = into ? ids[0] : before[0], door = fit([Math.max(a, b) === 3 ? doors[deep.slice(0, 2)] : 'vayron'], 340)
  await glide(from, into ? door : out ? grow(from, 1.15) : from, into ? 800 : 280, signal, [1, 0])
  if (signal?.aborted) return
  store.dock = dock
  await glide(into ? grow(to, 0.8) : out ? door : to, to, into || out ? 800 : 320, signal, [0, 1])
  if (!signal?.aborted) store.fade = 1
}
export function cameraNow(ids: string[], dock = 0) {
  lastIds = ids; lastDock = store.dock = dock
  store.fade = 1
  store.cam = fit(ids, undefined, dock)
  bump()
}
/** Keeps the same view when the window or the caption bar changes size. */
export function setStage(width: number, height: number) {
  const aspect = width / Math.max(1, height)
  store.stageW = width
  if (Math.abs(aspect - store.aspect) >= 0.001) {
    store.aspect = aspect
    store.cam = fit(lastIds, undefined, lastDock)
  }
  bump()
}

/** Zoom by hand on the full map, around a point given from 0 to 1. Returns false when already fully out. */
export function zoomBy(factor: number, fx = 0.5, fy = 0.5, ms = 0) {
  const home = fit(lastIds), c = store.cam
  if (factor < 1 && c.w >= home.w * 0.999) return false
  const w = Math.min(home.w, Math.max(home.w / 4, c.w / factor)), h = w / store.aspect
  const to = inside({ x: c.x + (c.w - w) * fx, y: c.y + (c.h - h) * fy, w, h }, home)
  if (ms) glide({ ...c }, to, ms)
  else { store.cam = to; bump() }
  return true
}
export function panBy(dx: number, dy: number) {
  const k = store.cam.w / store.stageW
  store.cam = inside({ ...store.cam, x: store.cam.x - dx * k, y: store.cam.y - dy * k }, fit(lastIds))
  bump()
}
const inside = (r: Rect, home: Rect): Rect => ({
  ...r,
  x: Math.min(home.x + home.w - r.w, Math.max(home.x, r.x)),
  y: Math.min(home.y + home.h - r.h, Math.max(home.y, r.y)),
})

// ---- jumping

/** Shows everything as it is after `sentence` of chapter `c` (sentence -1: before the chapter starts). */
export function setState(c: number, sentence = -1) {
  store.p = {}
  store.run = {}
  store.fade = 1
  chapters.forEach((ch, ci) => ch.sentences.forEach((s, si) => {
    if (ci > c || (ci === c && si > sentence)) return
    for (const id of s.hide ?? []) store.p[id] = 0
    for (const cue of s.cues) {
      for (const id of cue.hide ?? []) store.p[id] = 0
      // A transaction panel belongs to its own chapter only.
      for (const id of cue.show ?? []) if (ci === c || !id.startsWith('txn-')) store.p[id] = 1
    }
  }))
  bump()
}
/** Both layers complete, for Explore and for the end of the tour. */
export function showAll() {
  store.fade = 1
  store.run = {}
  store.p = Object.fromEntries([...layerIds(1), ...layerIds(2)].map(id => [id, 1]))
  bump()
}
export const layerView = (layer: 1 | 2) => (layer === 1 ? LAYER1 : LAYER2)

// Draws the connections on the map by itself: lines run along a grid, never through a module, and never across each other.
// A new connection in links.ts needs no drawing: this file finds its way. Checked by tools/check-modules.mjs.
import type { Link, Place } from './links.ts'

export type Pt = [number, number]
export type Layout = { w: number; h: number; cell: number; node: [number, number]; at: Record<Place, Pt> }
export const wide: Layout = {
  w: 1160, h: 720, cell: 20, node: [180, 160],
  at: {
    sales: [60, 40], inflow: [340, 40], treasury: [620, 40], accounting: [900, 40],
    admin: [60, 280], outflow: [340, 280], control: [620, 280], leaders: [900, 280],
    attendance: [60, 520], payroll: [340, 520],
  },
}
export const phone: Layout = {
  w: 360, h: 750, cell: 10, node: [120, 110],
  at: {
    sales: [30, 20], inflow: [210, 20], admin: [30, 170], treasury: [210, 170], outflow: [30, 320], control: [210, 320],
    attendance: [30, 470], payroll: [210, 470], leaders: [30, 620], accounting: [210, 620],
  },
}

const DIR: Pt[] = [[1, 0], [0, 1], [-1, 0], [0, -1]]
type Ends = Pick<Link, 'id' | 'from' | 'to'>

/** One line on the grid: shortest way with few bends that keeps `space` cells from the lines already drawn. */
function way(L: Layout, link: Ends, used: Set<number>, solid: Uint8Array, cols: number, rows: number): number[] | null {
  const box = (p: Place) => { const [x, y] = L.at[p]; return [x / L.cell, y / L.cell, (x + L.node[0]) / L.cell, (y + L.node[1]) / L.cell] }
  // The places on the edge of a module where a line may start, and the direction it leaves in. Corners stay free.
  const doors = (p: Place) => {
    const [x0, y0, x1, y1] = box(p), out: [number, number, number][] = []
    for (let x = x0 + 1; x < x1; x++) out.push([x, y0, 3], [x, y1, 1])
    for (let y = y0 + 1; y < y1; y++) out.push([x0, y, 2], [x1, y, 0])
    return out
  }
  const key = (x: number, y: number) => y * cols + x
  const cost = new Float64Array(cols * rows * 4).fill(Infinity), from = new Int32Array(cols * rows * 4).fill(-1)
  const buckets: number[][] = []
  const push = (s: number, c: number, f: number) => { if (c < cost[s]) { cost[s] = c; from[s] = f; (buckets[c] ??= []).push(s) } }
  const starts = doors(link.from), ends = new Map(doors(link.to).map(([x, y, d]) => [key(x, y), (d + 2) % 4]))
  const middle = (list: [number, number, number][], x: number, y: number, d: number) => { // prefer the middle of a side
    const side = list.filter(s => s[2] === d), mid = side[side.length >> 1]
    return Math.min(3, Math.abs(mid[0] - x) + Math.abs(mid[1] - y))
  }
  for (const [x, y, d] of starts) if (!used.has(key(x, y))) push(key(x, y) * 4 + d, middle(starts, x, y, d), -1)
  for (let c = 0; c < buckets.length; c++) for (const s of buckets[c] ?? []) {
    if (cost[s] !== c) continue
    const k = s >> 2, d = s & 3, x = k % cols, y = Math.floor(k / cols)
    if (ends.get(k) === d && from[s] >= 0) {
      const path = [k]
      for (let p = from[s]; p >= 0; p = from[p]) path.push(p >> 2)
      return path.reverse()
    }
    if (ends.has(k)) continue
    for (let nd = 0; nd < 4; nd++) {
      if (nd === (d + 2) % 4 || (from[s] < 0 && nd !== d)) continue
      const nx = x + DIR[nd][0], ny = y + DIR[nd][1]
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
      const n = key(nx, ny)
      if (used.has(n) || (solid[n] && ends.get(n) !== nd)) continue
      push(n * 4 + nd, c + 2 + (nd === d ? 0 : 6), s)
    }
  }
  return null
}

const saved = new Map<string, Record<string, Pt[]>>()
/** The points of every line, for the lines shown together. A line that cannot be drawn cleanly is left out (the check finds it). */
export function drawLines(L: Layout, links: Ends[]): Record<string, Pt[]> {
  const name = `${L.w}:${links.map(l => l.id).join()}`, old = saved.get(name)
  if (old) return old
  const cols = L.w / L.cell + 1, rows = L.h / L.cell + 1, solid = new Uint8Array(cols * rows)
  for (const [x, y] of Object.values(L.at)) for (let i = x / L.cell; i <= (x + L.node[0]) / L.cell; i++) for (let j = y / L.cell; j <= (y + L.node[1]) / L.cell; j++) solid[j * cols + i] = 1
  const far = (l: Ends) => Math.abs(L.at[l.from][0] - L.at[l.to][0]) + Math.abs(L.at[l.from][1] - L.at[l.to][1])
  let best: { paths: Record<string, number[]>; score: number } | null = null
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (const space of [2, 1]) {
    for (let round = 0; round < 18; round++) {
      const list = [...links].sort((a, b) => far(a) - far(b))
      if (round) for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); if (round > 8 || Math.abs(i - j) < 3) [list[i], list[j]] = [list[j], list[i]] }
      const used = new Set<number>(), paths: Record<string, number[]> = {}
      let score = 0
      for (const l of list) {
        const p = way(L, l, used, solid, cols, rows)
        if (!p) { score += 1e6; continue }
        paths[l.id] = p
        score += p.length
        for (let i = 1; i < p.length - 1; i++) if (p[i] - p[i - 1] !== p[i + 1] - p[i]) score += 4
        for (const k of p) for (let i = 1 - space; i < space; i++) for (let j = 1 - space; j < space; j++) used.add(k + i + j * cols)
      }
      if (!best || score < best.score) best = { paths, score }
      if (links.length < 3 && best.score < 1e6) break
    }
    if (best!.score < 1e6) break
  }
  const out: Record<string, Pt[]> = {}
  for (const [id, p] of Object.entries(best!.paths)) {
    const corners = p.filter((k, i) => !i || i === p.length - 1 || p[i] - p[i - 1] !== p[i + 1] - p[i])
    out[id] = corners.map(k => [(k % cols) * L.cell, Math.floor(k / cols) * L.cell])
  }
  saved.set(name, out)
  return out
}

/** The point at a part of the way (0 to 1) along a line. */
export function along(points: Pt[], t: number): Pt {
  const len = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  let left = len.reduce((a, b) => a + b, 0) * t
  for (let i = 0; i < len.length; i++) {
    if (left <= len[i] || i === len.length - 1) { const f = Math.min(1, left / len[i]); return [points[i][0] + (points[i + 1][0] - points[i][0]) * f, points[i][1] + (points[i + 1][1] - points[i][1]) * f] }
    left -= len[i]
  }
  return points[0]
}
/** Where the number of each line sits: near its middle, and never on another number. */
export function badges(lines: Record<string, Pt[]>, gap: number): Record<string, Pt> {
  const out: Record<string, Pt> = {}
  for (const [id, pts] of Object.entries(lines).sort((a, b) => a[1].length - b[1].length)) {
    let best: Pt = along(pts, 0.5), room = -1
    for (const t of [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74, 0.2, 0.8]) {
      const p = along(pts, t), d = Math.min(1e4, ...Object.values(out).map(o => Math.hypot(o[0] - p[0], o[1] - p[1])))
      if (d >= gap) { best = p; room = d; break }
      if (d > room) { best = p; room = d }
    }
    out[id] = best
  }
  return out
}

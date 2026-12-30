// Building blocks for the parts on screen, in world units. The widest view is about 0.5 screen
// pixels per unit at 1280x720, so everything always shown is 34 units or more (at least 16px).
import type { ReactNode } from 'react'
import { C, K, type Kind } from './theme'

export type NodeDef = {
  x: number; y: number
  layer: 0 | 1 | 2 | 3
  /** Space taken around (x, y): left, top, right, bottom. Used by the camera and the checks. */
  box: [number, number, number, number]
  draw: () => ReactNode
  /** Drawn behind the arrows. */
  back?: boolean
  /** Only a label: hidden, not faint, when partly out of view. */
  tag?: boolean
  /** Holds other parts inside it. */
  container?: boolean
}
export type EdgeDef = {
  points: [number, number][]
  layer: 1 | 2 | 3
  kind: Kind
  /** Shown only when the camera is close enough to read it. */
  label?: { lines: string[]; x: number; y: number }
}
export const NAME = 36
export const TAG = 34
export const SMALL = 24
export const tw = (text: string, size: number, bold = false) => text.length * size * (bold ? 0.6 : 0.55)

/** A path through points, with rounded corners. */
export function route(points: [number, number][], r = 18) {
  const f = (n: number) => +n.toFixed(1)
  let d = `M${f(points[0][0])} ${f(points[0][1])}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1], [x, y] = points[i], [nx, ny] = points[i + 1]
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y)
    const a = Math.min(r, l1 / 2), b = Math.min(r, l2 / 2)
    d += ` L${f(x - ((x - px) / l1) * a)} ${f(y - ((y - py) / l1) * a)} Q${f(x)} ${f(y)} ${f(x + ((nx - x) / l2) * b)} ${f(y + ((ny - y) / l2) * b)}`
  }
  const [lx, ly] = points[points.length - 1]
  return `${d} L${f(lx)} ${f(ly)}`
}

/** An illustration with its name underneath. */
export function part(x: number, y: number, art: ReactNode, name: string | string[], half = 95): NodeDef {
  const lines = Array.isArray(name) ? name : [name]
  return {
    x, y, layer: 2, box: [-half, -118, half, 98 + (lines.length - 1) * 36],
    draw: () => (
      <g>
        {art}
        {lines.map((l, i) => <text key={l} y={90 + i * 36} textAnchor="middle" fontSize={NAME} fontWeight={700} fill={C.text}>{l}</text>)}
      </g>
    ),
  }
}

/** A rounded label. */
export function pill(x: number, y: number, text: string, o: { kind?: Kind; solid?: boolean; size?: number; layer?: 0 | 1 | 2 | 3 } = {}): NodeDef {
  const { kind = 'info', solid = false, size = TAG, layer = 2 } = o
  const c = K[kind], w = tw(text, size, true) + 30, h = size * 1.3
  return {
    x, y, layer, tag: true, box: [-w / 2, -h / 2, w / 2, h / 2],
    draw: () => (
      <g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={solid ? c.dark : c.pale} stroke={solid ? c.dark : c.line} strokeWidth={2} />
        <text y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight={700} fill={solid ? C.bg : c.dark}>{text}</text>
      </g>
    ),
  }
}

/** An area of the map, drawn behind everything in it. */
export function panel(x0: number, y0: number, x1: number, y1: number, title: ReactNode, kind: Kind = 'info'): NodeDef {
  return {
    x: x0, y: y0, layer: 2, back: true, container: true, box: [0, 0, x1 - x0, y1 - y0],
    draw: () => (
      <g>
        <rect width={x1 - x0} height={y1 - y0} rx={28} fill={kind === 'info' ? C.panel : C.bg} stroke={kind === 'info' ? C.border : K[kind].line} strokeOpacity={kind === 'info' ? 1 : 0.45} strokeWidth={3} />
        {typeof title === 'string' ? <text x={28} y={48} fontSize={TAG} fontWeight={700} letterSpacing={1.5} fill={K[kind].dark}>{title.toUpperCase()}</text> : title}
      </g>
    ),
  }
}

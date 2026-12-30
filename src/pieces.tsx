// Building blocks for the scenes of layer 3. y0 is where the scene starts; every other place is measured from there.
import type { ReactNode } from 'react'
import { pill, type EdgeDef, type NodeDef } from './kit'
import { C, K, type Kind } from './theme'

export const T = 28 // small words: at least 16 pixels on a 1280x720 screen
export type At = [number, number]

/** A picture with its name, and a second line in smaller words. */
export function pic(y0: number, [x, y]: At, art: ReactNode, name: string, second = '', half = 95): NodeDef {
  return {
    x, y: y0 + y, layer: 3, box: [-half, -118, half, second ? 128 : 96],
    draw: () => (
      <g>
        {art}
        <text y={86} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.text}>{name}</text>
        {second && <text y={120} textAnchor="middle" fontSize={T} fill={C.main}>{second}</text>}
      </g>
    ),
  }
}
export const tag = (y0: number, [x, y]: At, text: string, kind: Kind = 'info', solid = false) => pill(x, y0 + y, text, { kind, solid, size: T, layer: 3 })
export const arrow = (y0: number, kind: Kind, ...points: At[]): EdgeDef => ({ points: points.map(([x, y]) => [x, y0 + y]), layer: 3, kind })
/** The statuses along the top. Each one appears when it is reached. */
export function statuses(y0: number, id: string, x: number, y: number, names: string[]) {
  const out: Record<string, NodeDef> = {}
  names.forEach((name, i) => {
    const n = pill(0, y0 + y, name, { solid: true, size: T, layer: 3 }), w = n.box[2] * 2, lead = i ? 46 : 0
    x += lead + w / 2
    out[`${id}-st${i + 1}`] = { ...n, x, box: [-w / 2 - lead, n.box[1], w / 2, n.box[3]], draw: () => <g>{lead > 0 && <path d={`M${-w / 2 - 38} 0 h26 m-9 -8 l9 8 l-9 8`} fill="none" stroke={C.second} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}{n.draw()}</g> }
    x += w / 2
  })
  return out
}
export const sample = (y0: number, at: At) => tag(y0, at, 'Sample figures')

/** A card with a title and lines of words. (x, y) is its middle. */
export function card(y0: number, [x, y]: At, w: number, title: string, lines: string[] = [], o: { solid?: boolean; kind?: Kind } = {}): NodeDef {
  const h = 58 + lines.length * 36, k = K[o.kind ?? 'info']
  return {
    x, y: y0 + y, layer: 3, box: [-w / 2, -h / 2, w / 2, h / 2],
    draw: () => (
      <g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={o.solid ? k.dark : o.kind ? k.pale : C.panel} stroke={o.solid ? k.dark : o.kind ? k.line : C.border} strokeWidth={2.5} />
        <text y={-h / 2 + 39} textAnchor="middle" fontSize={30} fontWeight={700} fill={o.solid ? C.bg : k.dark}>{title}</text>
        {lines.map((l, i) => <text key={l} y={-h / 2 + 76 + i * 36} textAnchor="middle" fontSize={T} fill={o.solid ? C.bg : C.text}>{l}</text>)}
      </g>
    ),
  }
}
/** A list with a title bar, empty until its rows appear. (x, y) is its top left corner. */
export function sheet(y0: number, [x, y]: At, w: number, h: number, title: string, kind: Kind = 'info'): NodeDef {
  return {
    x, y: y0 + y, layer: 3, container: true, box: [0, 0, w, h],
    draw: () => (
      <g>
        <rect width={w} height={h} rx={16} fill={C.bg} stroke={K[kind].dark} strokeWidth={2.5} />
        <path d={`M0 54 V16 a16 16 0 0 1 16 -16 H${w - 16} a16 16 0 0 1 16 16 V54 Z`} fill={K[kind].dark} />
        <text x={w / 2} y={38} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.bg}>{title}</text>
      </g>
    ),
  }
}
export type Row = [label: string, ...amounts: string[]]
/** Rows inside a sheet. y is the middle of the first row; amounts line up on the right. */
export function rows(y0: number, [x, y]: At, w: number, list: Row[], o: { bold?: boolean; step?: number; col?: number } = {}): NodeDef {
  const { bold = false, step = 38, col = 190 } = o
  return {
    x, y: y0 + y, layer: 3, box: [0, -20, w, (list.length - 1) * step + 20],
    draw: () => (
      <g fontSize={T} fontWeight={bold ? 700 : 400} fill={C.text}>
        {bold && <path d={`M18 -22 H${w - 18}`} stroke={C.border} strokeWidth={2.5} />}
        {list.map(([label, ...amounts], i) => (
          <g key={label}>
            <text x={20} y={i * step + 10}>{label}</text>
            {amounts.map((a, k) => a && <text key={k} x={w - 20 - (amounts.length - 1 - k) * col} y={i * step + 10} textAnchor="end">{a}</text>)}
          </g>
        ))}
      </g>
    ),
  }
}
/** Something drawn by hand, such as a tick or a frame. It never counts as covering other parts. */
export const mark = (y0: number, [x, y]: At, box: NodeDef['box'], art: ReactNode): NodeDef => ({ x, y: y0 + y, layer: 3, container: true, box, draw: () => <>{art}</> })

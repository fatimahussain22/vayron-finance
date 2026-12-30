// Light isometric drawing helpers. World x runs to the lower right, y to the lower left, z up.
import type { ReactNode } from 'react'
import { C } from './theme'

const K = 0.866
export const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * K, (x + y) * 0.5 - z]
const pt = (x: number, y: number, z: number) => iso(x, y, z).map(n => n.toFixed(1)).join(',')

type BoxProps = {
  x?: number; y?: number; z?: number
  w: number; d: number; h: number
  top?: string; left?: string; right?: string
  stroke?: string; sw?: number
  children?: ReactNode
}
/** A solid block. Draw blocks further back first. */
export function Box({ x = 0, y = 0, z = 0, w, d, h, top = C.panel, left = C.soft, right = C.border, stroke = C.main, sw = 1.6 }: BoxProps) {
  return (
    <g stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
      <polygon points={[pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(' ')} fill={left} />
      <polygon points={[pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x + w, y, z + h)].join(' ')} fill={right} />
      <polygon points={[pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(' ')} fill={top} />
    </g>
  )
}

/** Draws children flat on the front-left face (the plane y = const). Inside, x runs along the face and -z is down. */
export function OnLeft({ y, children }: { y: number; children: ReactNode }) {
  const [e, f] = iso(0, y, 0)
  return <g transform={`matrix(${K} 0.5 0 1 ${e} ${f})`}>{children}</g>
}
/** Draws children flat on the front-right face (the plane x = const). Inside, y runs along the face and -z is down. */
export function OnRight({ x, children }: { x: number; children: ReactNode }) {
  const [e, f] = iso(x, 0, 0)
  return <g transform={`matrix(${-K} 0.5 0 1 ${e} ${f})`}>{children}</g>
}
/** Draws children flat on a floor or roof (the plane z = const). Inside, x and y are world x and y. */
export function OnTop({ z, children }: { z: number; children: ReactNode }) {
  const [e, f] = iso(0, 0, z)
  return <g transform={`matrix(${K} 0.5 ${-K} 0.5 ${e} ${f})`}>{children}</g>
}

/** A soft floor tile under an illustration. */
export function Floor({ w, d }: { w: number; d: number }) {
  return (
    <OnTop z={0}>
      <rect x={-w / 2} y={-d / 2} width={w} height={d} rx={14} fill={C.soft} stroke={C.border} strokeWidth={1.5} />
    </OnTop>
  )
}

/** A gable roof whose ridge runs along x. */
export function Roof({ x, y, z, w, d, rise, fill = C.second }: { x: number; y: number; z: number; w: number; d: number; rise: number; fill?: string }) {
  const front = [pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d / 2, z + rise), pt(x, y + d / 2, z + rise)].join(' ')
  const gable = [pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d / 2, z + rise)].join(' ')
  const back = [pt(x, y, z), pt(x + w, y, z), pt(x + w, y + d / 2, z + rise), pt(x, y + d / 2, z + rise)].join(' ')
  return (
    <g stroke={C.main} strokeWidth={1.6} strokeLinejoin="round">
      <polygon points={back} fill={C.light} />
      <polygon points={gable} fill={C.panel} />
      <polygon points={front} fill={fill} />
    </g>
  )
}

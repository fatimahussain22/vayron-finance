// Original illustrations in a light isometric style. Each stands on (0, 0) and stays inside
// 95 units to each side, 118 above and 58 below, so names and arrows never touch it.
import { useState, type ReactNode } from 'react'
import { asset } from './asset'
import { Box, Floor, OnLeft, OnRight, OnTop, Roof } from './iso'
import { C, K } from './theme'

const ink = { stroke: C.main, strokeWidth: 1.6, strokeLinejoin: 'round' as const }
const At = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>

export function Person({ shirt = C.second }: { shirt?: string }) {
  return (
    <g>
      <ellipse cx={0} cy={6} rx={36} ry={12} fill={C.border} opacity={0.6} />
      <rect x={-15} y={-52} width={13} height={58} rx={6.5} fill={C.main} />
      <rect x={2} y={-52} width={13} height={58} rx={6.5} fill={C.main} />
      <path d="M-27 -48 C-29 -92 -20 -106 0 -106 C20 -106 29 -92 27 -48 Z" fill={shirt} {...ink} />
      <circle cx={0} cy={-124} r={17} fill={C.panel} {...ink} strokeWidth={2} />
      <path d="M-17 -127 C-15 -146 15 -146 17 -127 C9 -134 -6 -135 -17 -127 Z" fill={C.main} />
      <path d="M-20 -92 C-24 -72 -22 -60 -18 -52 M20 -92 C24 -72 22 -60 18 -52" fill="none" stroke={C.main} strokeWidth={6} strokeLinecap="round" />
    </g>
  )
}

export function Coin({ s = 1, fill = C.light }: { s?: number; fill?: string }) {
  return (
    <g transform={`scale(${s})`}>
      <circle r={13} fill={fill} stroke={C.bg} strokeWidth={2.5} />
      <circle r={7} fill="none" stroke={C.bg} strokeWidth={2} />
    </g>
  )
}
/** Coins in a pile, drawn from the bottom up. */
function Pile({ n, fill = C.light }: { n: number; fill?: string }) {
  return (
    <g stroke={C.main} strokeWidth={1.5}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(0 ${-i * 9})`}>
          <path d="M-19 0 V7 A19 8 0 0 0 19 7 V0" fill={C.border} />
          <ellipse rx={19} ry={8} fill={fill} />
        </g>
      ))}
    </g>
  )
}
export function Paper({ w = 46, h = 60, lines = 3 }: { w?: number; h?: number; lines?: number }) {
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={C.bg} {...ink} strokeWidth={2} />
      <rect x={-w / 2 + 7} y={-h / 2 + 8} width={w * 0.5} height={5} rx={2.5} fill={C.main} />
      {Array.from({ length: lines }, (_, i) => <rect key={i} x={-w / 2 + 7} y={-h / 2 + 20 + i * 10} width={w - (i % 2 ? 24 : 14)} height={4} rx={2} fill={C.light} />)}
    </g>
  )
}
const windows = (cols: number, rows: number, x0: number, y0: number, dx: number, dy: number, fill: string) =>
  Array.from({ length: cols * rows }, (_, i) => (
    <rect key={i} x={x0 + (i % cols) * dx} y={y0 + Math.floor(i / cols) * dy} width={dx - 6} height={dy - 7} rx={1.5} fill={fill} stroke={C.main} strokeWidth={0.9} />
  ))

// ---- layer 1

/** The holding company: a tall tower with a lower wing. */
export function Tower() {
  return (
    <g>
      <Floor w={150} d={120} />
      <Box x={-58} y={-40} w={64} d={64} h={150} />
      <OnLeft y={24}>{windows(3, 7, -51, -142, 19, 20, C.border)}</OnLeft>
      <OnRight x={6}>{windows(3, 7, -33, -142, 19, 20, C.soft)}</OnRight>
      <OnTop z={150}><rect x={-48} y={-30} width={44} height={44} rx={3} fill={C.light} stroke={C.main} strokeWidth={1.2} /></OnTop>
      <Box x={10} y={-16} w={50} d={58} h={62} top={C.light} />
      <OnLeft y={42}>{windows(3, 2, 16, -54, 15, 20, C.border)}</OnLeft>
      <OnRight x={60}>{windows(3, 2, -9, -54, 17, 20, C.soft)}</OnRight>
    </g>
  )
}
/** Vayron's own office, with the logo on its front. */
function OfficeSign() {
  const [missing, setMissing] = useState(false)
  return missing ? <text x={0} y={-52} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.main}>Vayron</text> : <image href={asset('vayron-logo.png')} x={-56} y={-72} width={112} height={26.5} aria-label="Vayron" onError={() => setMissing(true)} />
}
export function VayronOffice() {
  return (
    <g>
      <Floor w={176} d={120} />
      <Box x={-72} y={-44} w={144} d={88} h={84} top={C.light} />
      <OnLeft y={44}>
        <rect x={-64} y={-78} width={128} height={38} rx={4} fill={C.bg} stroke={C.main} strokeWidth={1.2} />
        <OfficeSign />
        <rect x={-14} y={-28} width={28} height={28} rx={2} fill={C.main} />
        <rect x={-58} y={-30} width={32} height={16} rx={2} fill={C.border} stroke={C.main} strokeWidth={1} />
        <rect x={26} y={-30} width={32} height={16} rx={2} fill={C.border} stroke={C.main} strokeWidth={1} />
      </OnLeft>
      <OnRight x={72}>{windows(4, 3, -36, -76, 19, 23, C.soft)}</OnRight>
      <Box x={-50} y={-26} z={84} w={36} d={30} h={14} />
    </g>
  )
}
/** A company that only holds a place. */
export function PlainOffice() {
  const p = { top: C.bg, left: C.panel, right: C.soft, stroke: C.light }
  return (
    <g strokeDasharray="5 4">
      <Floor w={130} d={110} />
      <Box x={-44} y={-38} w={88} d={76} h={84} {...p} />
      <OnLeft y={38}>{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-36 + (i % 3) * 26} y={-74 + Math.floor(i / 3) * 26} width={19} height={16} rx={2} fill={C.bg} stroke={C.light} strokeWidth={1} />)}</OnLeft>
    </g>
  )
}

// ---- layer 2: money

export function Customers() {
  return <g><Floor w={120} d={90} /><At x={-32} y={2} s={0.72}><Person shirt={C.light} /></At><At x={30} y={14} s={0.8}><Person /></At></g>
}
export function Investor() {
  return (
    <g>
      <Floor w={120} d={90} />
      <At x={-22} y={12} s={0.84}><Person shirt={C.main} /></At>
      <At x={42} y={14}><Pile n={6} fill={K.in.line} /></At>
    </g>
  )
}
export function Bank() {
  return (
    <g>
      <Floor w={126} d={92} />
      <Box x={-60} y={-38} w={120} d={76} h={8} />
      <Box x={-52} y={-32} z={8} w={104} d={64} h={48} />
      <OnLeft y={32}>{[-44, -23, -2, 19, 38].map(x => <rect key={x} x={x} y={-52} width={8} height={42} rx={2} fill={C.bg} stroke={C.main} strokeWidth={1.1} />)}</OnLeft>
      <Roof x={-56} y={-36} z={56} w={112} d={72} rise={22} />
      <At x={52} y={16}><Pile n={3} /></At>
    </g>
  )
}
export function Vendors() {
  return (
    <g>
      <Floor w={128} d={86} />
      <Box x={-58} y={-26} z={10} w={78} d={50} h={48} />
      <OnLeft y={24}><rect x={-48} y={-46} width={56} height={24} rx={3} fill={C.bg} stroke={C.main} strokeWidth={1.1} /><path d="M-40 -34 h26 m-8 -6 l8 6 l-8 6" fill="none" stroke={C.second} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></OnLeft>
      <Box x={20} y={-26} z={10} w={36} d={50} h={32} top={C.light} left={C.second} right={C.main} />
      <OnRight x={56}><rect x={-20} y={-39} width={38} height={14} rx={2} fill={C.soft} /></OnRight>
      <OnLeft y={24}>{[-38, 34].map(x => <g key={x}><circle cx={x} cy={-10} r={11} fill={C.text} /><circle cx={x} cy={-10} r={4.5} fill={C.border} /></g>)}</OnLeft>
    </g>
  )
}
export function Employees() {
  return (
    <g>
      <Floor w={126} d={90} />
      <At x={-42} y={4} s={0.68}><Person shirt={C.light} /></At>
      <At x={42} y={4} s={0.68}><Person shirt={C.light} /></At>
      <At x={0} y={22} s={0.8}><Person /></At>
    </g>
  )
}
export function TaxOffice() {
  return (
    <g>
      <Floor w={116} d={96} />
      <Box x={-44} y={-34} w={88} d={68} h={62} />
      <OnLeft y={34}>{windows(3, 2, -37, -54, 27, 19, C.border)}<rect x={-9} y={-16} width={18} height={16} fill={C.main} /></OnLeft>
      <OnRight x={44}>{windows(3, 2, -28, -54, 21, 19, C.soft)}</OnRight>
      <OnTop z={62}><rect x={-34} y={-25} width={68} height={50} fill={C.soft} /></OnTop>
      <path d="M-2 -66 V-114" stroke={C.main} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M-2 -114 L26 -106 L-2 -97 Z" fill={C.second} stroke={C.main} strokeWidth={1.3} strokeLinejoin="round" />
    </g>
  )
}
export function PettyCash() {
  return (
    <g>
      <Floor w={116} d={92} />
      <Box x={-44} y={-30} w={88} d={60} h={34} top={C.main} />
      <OnTop z={34}><rect x={-37} y={-23} width={74} height={46} fill={C.soft} /></OnTop>
      <At x={-16} y={-34} s={0.85}><Pile n={3} /></At>
      <At x={22} y={-30} s={0.85}><Pile n={2} /></At>
      <Box x={-44} y={-36} z={34} w={88} d={6} h={44} top={C.light} left={C.border} />
      <At x={-14} y={-38} s={0.8}><Pile n={3} /></At>
      <At x={20} y={-32} s={0.8}><Pile n={2} /></At>
      <OnLeft y={30}><rect x={-9} y={-25} width={18} height={15} rx={3} fill={C.second} stroke={C.main} strokeWidth={1.2} /></OnLeft>
    </g>
  )
}
export function SmallTower() {
  return <g transform="translate(0 6) scale(0.66)"><Tower /></g>
}

// ---- layer 2: modules

/** Admin: a records cabinet with an identity card. */
export function Admin() {
  return (
    <g>
      <Floor w={118} d={94} />
      <Box x={-46} y={-32} w={58} d={62} h={88} />
      <OnLeft y={30}>{[0, 1, 2].map(i => <g key={i}><rect x={-41} y={-82 + i * 27} width={48} height={22} rx={2} fill={C.bg} stroke={C.main} strokeWidth={1.1} /><rect x={-24} y={-73 + i * 27} width={14} height={4} rx={2} fill={C.main} /></g>)}</OnLeft>
      <At x={46} y={-18}>
        <rect x={-34} y={-24} width={68} height={46} rx={6} fill={C.bg} {...ink} strokeWidth={2} />
        <circle cx={-17} cy={-8} r={7} fill={C.second} /><path d="M-29 14 a12 12 0 0 1 24 0 Z" fill={C.second} />
        <rect x={2} y={-12} width={24} height={5} rx={2.5} fill={C.main} /><rect x={2} y={-1} width={20} height={4} rx={2} fill={C.light} /><rect x={2} y={8} width={24} height={4} rx={2} fill={C.light} />
      </At>
    </g>
  )
}
/** Attendance: a wall calendar with days ticked. */
export function Attendance() {
  return (
    <g>
      <Floor w={118} d={80} />
      <Box x={-52} y={-6} w={104} d={12} h={90} top={C.main} right={C.second} />
      <OnLeft y={6}>
        <rect x={-48} y={-86} width={96} height={80} fill={C.bg} /><rect x={-48} y={-86} width={96} height={16} fill={C.second} />
        {Array.from({ length: 15 }, (_, i) => {
          const x = -42 + (i % 5) * 18, y = -64 + Math.floor(i / 5) * 19
          return <g key={i}><rect x={x} y={y} width={14} height={14} rx={2.5} fill={i === 8 ? C.bg : C.soft} stroke={i === 8 ? C.main : C.border} strokeWidth={1.2} />{i !== 8 && <path d={`M${x + 3} ${y + 7} l3 3.5 l5 -7`} fill="none" stroke={C.main} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />}</g>
        })}
      </OnLeft>
    </g>
  )
}
/** Payroll: a pay sheet, a calculator and coins. */
export function Payroll() {
  return (
    <g>
      <Floor w={118} d={92} />
      <At x={-22} y={-42} s={1.35}><Paper h={74} lines={4} /></At>
      <At x={38} y={-22}>
        <rect x={-22} y={-34} width={44} height={60} rx={6} fill={C.second} {...ink} />
        <rect x={-15} y={-27} width={30} height={13} rx={2} fill={C.soft} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-15 + (i % 3) * 11} y={-8 + Math.floor(i / 3) * 10} width={8} height={7} rx={1.5} fill={C.bg} />)}
      </At>
      <At x={2} y={30} s={0.85}><Pile n={3} /></At>
    </g>
  )
}
/** Sales: a signed contract with a price tag. */
export function Sales() {
  return (
    <g>
      <Floor w={118} d={92} />
      <Box x={-42} y={-28} w={84} d={60} h={10} top={C.light} left={C.second} right={C.main} />
      <At x={-14} y={-48} s={1.4}>
        <Paper w={54} h={74} lines={3} />
        <path d="M-18 24 q5 -10 9 -2 t9 -2 t8 -2" fill="none" stroke={C.second} strokeWidth={2.6} strokeLinecap="round" />
      </At>
      <At x={40} y={-26}>
        <path d="M-24 0 L-6 -20 H22 a5 5 0 0 1 5 5 V15 a5 5 0 0 1 -5 5 H-6 Z" fill={C.second} stroke={C.bg} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={-9} cy={0} r={4.5} fill={C.bg} /><path d="M4 -7 H19 M4 1 H19 M4 9 H13" stroke={C.bg} strokeWidth={3.4} strokeLinecap="round" />
      </At>
    </g>
  )
}
function Tray({ out = false }: { out?: boolean }) {
  return (
    <g>
      <Floor w={116} d={92} />
      <Box x={-46} y={-32} w={92} d={64} h={10} />
      <Box x={-46} y={-32} z={10} w={92} d={5} h={20} />
      <Box x={-46} y={-27} z={10} w={5} d={59} h={20} />
      <At x={-4} y={-30} s={1.05}><Paper w={60} h={66} /></At>
      <Box x={-46} y={27} z={10} w={92} d={5} h={16} top={C.light} left={C.second} />
      <At x={46} y={-68}>
        <circle r={25} fill={C.second} stroke={C.bg} strokeWidth={3} />
        <path d={out ? 'M-10 10 L10 -10 M-4 -10 H10 V4' : 'M10 -10 L-10 10 M4 10 H-10 V-4'} fill="none" stroke={C.bg} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </At>
    </g>
  )
}
export const Inflow = () => <Tray />
export const Outflow = () => <Tray out />
/** Control: a gate with a shield. */
export function Control() {
  return (
    <g>
      <Floor w={122} d={84} />
      <Box x={-56} y={-10} w={18} d={20} h={74} top={C.light} />
      <Box x={-38} y={-5} z={30} w={76} d={9} h={12} top={C.light} left={C.second} right={C.main} />
      <Box x={38} y={-10} w={18} d={20} h={74} top={C.light} />
      <At x={0} y={-50} s={1.12}>
        <path d="M0 -40 L32 -28 V-2 C32 18 18 32 0 40 C-18 32 -32 18 -32 -2 V-28 Z" fill={C.soft} stroke={C.main} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M0 -30 L23 -21 V-2 C23 12 13 23 0 29 Z" fill={C.border} />
        <path d="M-12 0 L-3 9 L14 -10" fill="none" stroke={C.main} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
      </At>
    </g>
  )
}
/** Treasury: a safe. */
export function Treasury() {
  return (
    <g>
      <Floor w={114} d={100} />
      <Box x={-44} y={-38} z={5} w={88} d={76} h={76} top={C.light} />
      <OnLeft y={38}>
        <rect x={-36} y={-73} width={72} height={60} rx={5} fill={C.bg} stroke={C.main} strokeWidth={1.8} />
        <circle cx={2} cy={-43} r={18} fill={C.soft} stroke={C.main} strokeWidth={2.4} /><circle cx={2} cy={-43} r={5} fill={C.main} />
        <path d="M2 -66 V-20 M-21 -43 H25" stroke={C.main} strokeWidth={3} strokeLinecap="round" />
        <rect x={-42} y={-66} width={7} height={12} rx={2} fill={C.main} /><rect x={-42} y={-32} width={7} height={12} rx={2} fill={C.main} />
      </OnLeft>
    </g>
  )
}
/** Accounting: an open book over a stack of ledgers. Drawn smaller, for the bar along the bottom. */
export function Ledger() {
  return (
    <g>
      <Box x={-38} y={-26} w={76} d={52} h={11} top={C.light} left={C.second} right={C.main} />
      <Box x={-34} y={-24} z={11} w={72} d={48} h={10} top={C.bg} />
      <At x={0} y={-36}>
        <path d="M0 12 C-14 2 -34 2 -48 8 V-26 C-34 -32 -14 -32 0 -22 C14 -32 34 -32 48 -26 V8 C34 2 14 2 0 12 Z" fill={C.bg} {...ink} strokeWidth={2.2} />
        <path d="M0 12 V-22" stroke={C.main} strokeWidth={2} />
        {[-18, -9, 0].map(y => <path key={y} d={`M-39 ${y} q15 -5 30 1 M9 ${y + 1} q15 -6 30 -1`} fill="none" stroke={C.light} strokeWidth={3} strokeLinecap="round" />)}
      </At>
    </g>
  )
}

// ---- layer 3

export const Tick = ({ x, y, r = 17 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 17})`}>
    <circle r={17} fill={C.second} stroke={C.bg} strokeWidth={3} />
    <path d="M-7 0 L-2 6 L8 -6" fill="none" stroke={C.bg} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
)
/** A signed paper, with a tick when it is approved or done. */
export function Signed({ tick = false }: { tick?: boolean }) {
  return (
    <g>
      <Floor w={96} d={76} />
      <At x={0} y={-36} s={1.45}><Paper w={56} h={72} lines={2} /><path d="M-18 24 q5 -10 9 -1 q4 7 8 -2 q4 -6 12 1" fill="none" stroke={C.main} strokeWidth={2.2} strokeLinecap="round" /></At>
      {tick && <Tick x={40} y={-84} r={20} />}
    </g>
  )
}
/** One person, such as someone who approves a payment. */
export function One({ shirt = C.second }: { shirt?: string }) {
  return <g><Floor w={92} d={74} /><At x={0} y={18} s={0.84}><Person shirt={shirt} /></At></g>
}
/** A desk with a laptop: the work being done. */
export function Work() {
  return (
    <g>
      <Floor w={118} d={92} />
      <Box x={-48} y={-32} w={96} d={64} h={26} top={C.bg} />
      <Box x={-28} y={-14} z={26} w={56} d={34} h={4} top={C.border} left={C.second} right={C.main} />
      <Box x={-28} y={-18} z={28} w={56} d={4} h={40} top={C.light} left={C.main} right={C.main} />
      <OnLeft y={-14}><rect x={-23} y={-63} width={46} height={30} rx={2} fill={C.soft} /><path d="M-15 -54 l7 6 l-7 6 M-2 -42 h15" fill="none" stroke={C.second} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></OnLeft>
    </g>
  )
}
/** Three papers side by side under a tick: all of them agree. */
export function Agree() {
  return (
    <g>
      <Floor w={128} d={100} />
      <At x={-44} y={-18}><Paper w={48} h={64} /></At><At x={44} y={-18}><Paper w={48} h={64} /></At><At x={0} y={-6} s={1.1}><Paper w={50} h={66} /></At>
      <Tick x={0} y={-72} r={24} />
    </g>
  )
}
/** A paper matched to money received. */
export function Receipt() {
  return <g><Floor w={92} d={76} /><At x={-8} y={-34} s={1.3}><Paper w={50} h={68} /></At><At x={34} y={10}><Pile n={3} /></At><Tick x={26} y={-76} r={19} /></g>
}
/** Office supplies: a box with pencils and a pad of paper. */
export function Supplies() {
  return (
    <g>
      <Floor w={112} d={88} />
      {[[-26, -94, C.second], [-10, -104, C.light], [6, -92, C.main]].map(([x, y, f]) => <path key={x as number} d={`M${x} -20 V${y} l5 -10 l5 10 V-20 Z`} fill={f as string} {...ink} />)}
      <Box x={-40} y={-16} w={36} d={36} h={42} top={C.border} />
      <Box x={6} y={-24} w={42} d={52} h={14} top={C.bg} left={C.light} right={C.second} />
    </g>
  )
}
/** A cabinet with three drawers, one for each group of heads. */
export function Cabinet() {
  return (
    <g>
      <Floor w={106} d={92} />
      <Box x={-38} y={-32} w={76} d={64} h={84} top={C.light} />
      <OnLeft y={32}>{[0, 1, 2].map(i => <g key={i}><rect x={-33} y={-79 + i * 26} width={66} height={21} rx={2} fill={C.bg} stroke={C.main} strokeWidth={1.1} /><rect x={-9} y={-71 + i * 26} width={18} height={5} rx={2.5} fill={C.second} /></g>)}</OnLeft>
    </g>
  )
}
/** Two people who sign together. */
export function Two() {
  return <g><Floor w={124} d={84} /><At x={-26} y={12} s={0.8}><Person shirt={C.main} /></At><At x={28} y={20} s={0.8}><Person /></At></g>
}
/** The gate between attendance and payroll. Its arm is drawn apart, closed or open. */
export function Gate() {
  return <g><Floor w={150} d={90} /><Box x={-62} y={-10} w={20} d={20} h={66} top={C.light} left={C.second} right={C.main} /><Box x={44} y={-10} w={18} d={18} h={48} top={C.light} /></g>
}
export function GateClosed() {
  return (
    <g>
      <path d="M-46 -72 L56 -14" stroke={C.main} strokeWidth={15} strokeLinecap="round" /><path d="M-46 -72 L56 -14" stroke={C.bg} strokeWidth={8} strokeDasharray="15 13" />
      <polygon points={Array.from({ length: 8 }, (_, i) => [52 * Math.cos((i + 0.5) * Math.PI / 4), -52 + 52 * Math.sin((i + 0.5) * Math.PI / 4)].map(n => n.toFixed(1)).join(',')).join(' ')} fill={C.main} stroke={C.bg} strokeWidth={5} />
      <text y={-42} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.bg}>STOP</text>
    </g>
  )
}
export function GateOpen() {
  return <g><path d="M-46 -72 L-14 -112" stroke={C.main} strokeWidth={15} strokeLinecap="round" /><path d="M-46 -72 L-14 -112" stroke={C.bg} strokeWidth={8} strokeDasharray="15 13" /><Tick x={8} y={-40} r={27} /></g>
}
/** A balance scale, level. */
export function Scale() {
  const pan = (x: number) => <g key={x}><path d={`M${x} -96 L${x - 34} -34 H${x + 34} Z`} fill="none" stroke={C.main} strokeWidth={2.5} strokeLinejoin="round" /><path d={`M${x - 42} -34 H${x + 42} C${x + 34} -10 ${x - 34} -10 ${x - 42} -34 Z`} fill={C.light} stroke={C.main} strokeWidth={2.5} /></g>
  return <g><Floor w={120} d={90} /><Box x={-26} y={-18} w={52} d={36} h={10} top={C.light} left={C.second} right={C.main} /><path d="M0 4 V-104" stroke={C.main} strokeWidth={9} strokeLinecap="round" /><path d="M-72 -96 H72" stroke={C.main} strokeWidth={7} strokeLinecap="round" /><circle cy={-104} r={9} fill={C.second} stroke={C.main} strokeWidth={2} />{pan(-68)}{pan(68)}</g>
}
/** A chart of money expected in and out. */
export function Forecast() {
  return (
    <g>
      <Floor w={118} d={92} />
      <rect x={-62} y={-88} width={124} height={92} rx={8} fill={C.bg} stroke={C.main} strokeWidth={2.4} />
      {[34, 48, 28, 56].map((h, i) => <rect key={i} x={-48 + i * 26} y={-8 - h} width={17} height={h} rx={3} fill={i % 2 ? C.second : C.light} />)}
      <path d="M-50 -52 L-14 -64 L14 -50 L48 -76" fill="none" stroke={C.main} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8 6" />
    </g>
  )
}
/** A paper with a clear mark on it: a cross, a tick, a clock or a bell. */
export function Marked({ sign }: { sign: 'cross' | 'clock' | 'bell' | 'back' | 'gap' }) {
  return (
    <g>
      <Floor w={96} d={76} /><At x={0} y={-36} s={1.4}><Paper w={56} h={74} /></At>
      <g transform="translate(36 -78)" stroke={C.bg} fill="none" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
        <circle r={24} fill={C.main} strokeWidth={3} />
        <path d={{ cross: 'M-8 -8 L8 8 M8 -8 L-8 8', clock: 'M0 -12 V0 L9 5', bell: 'M-9 6 H9 C5 1 7 -11 0 -11 C-7 -11 -5 1 -9 6 M0 11 V12', back: 'M11 5 H-8 M-2 -4 L-10 5 L-2 13', gap: 'M0 -11 V2 M0 10 V11' }[sign]} />
      </g>
    </g>
  )
}
/** A padlock on a book: the month is locked. */
export function Lock() {
  return <g><At x={0} y={8} s={1.2}><Ledger /></At><g transform="translate(38 -14)"><path d="M-13 -8 V-20 a13 13 0 0 1 26 0 V-8" fill="none" stroke={C.main} strokeWidth={7} /><rect x={-22} y={-10} width={44} height={36} rx={7} fill={C.second} stroke={C.main} strokeWidth={2.5} /><circle cy={6} r={5} fill={C.bg} /></g></g>
}

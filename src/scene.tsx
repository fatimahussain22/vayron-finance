// Draws every part and arrow that is visible, where the camera looks.
import { useSyncExternalStore } from 'react'
import { Coin } from './art'
import { connections } from './data'
import { info, topicOf } from './info'
import { SMALL, route, tw, type EdgeDef, type NodeDef } from './kit'
import { edges, nodes } from './map'
import { store, subscribe } from './stage'
import { C, K, type Kind } from './theme'

const measured = new Map<string, SVGPathElement>()
function pathOf(d: string) {
  let path = measured.get(d)
  if (!path) {
    path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', d)
    measured.set(d, path)
  }
  return path
}
const Token = ({ kind, x, y }: { kind: Kind; x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={20} fill={K[kind].line} opacity={0.22} />
    {kind === 'info' ? <circle r={9} fill={K.info.dark} stroke={C.bg} strokeWidth={2.5} /> : <Coin s={1.15} fill={K[kind].line} />}
  </g>
)

function Edge({ id, def, p, close, picked, onPick }: { id: string; def: EdgeDef; p: number; close: boolean; picked: boolean; onPick?: (id: string) => void }) {
  const d = route(def.points), path = pathOf(d), len = path.getTotalLength()
  const color = K[def.kind].line, done = p >= 0.999, cam = store.cam
  const tip = path.getPointAtLength(len * p)
  const run = store.run[id], at = run === undefined ? null : path.getPointAtLength(len * run)
  const l = def.label
  const lw = l ? Math.max(...l.lines.map(t => tw(t, SMALL, true))) + 28 : 0, lh = l ? l.lines.length * 28 + 12 : 0
  const seen = l && done && close && l.x - lw / 2 >= cam.x && l.x + lw / 2 <= cam.x + cam.w && l.y - lh / 2 >= cam.y && l.y + lh / 2 <= cam.y + cam.h
  return (
    <g
      data-edge={id} className={onPick ? `epick${picked ? ' picked' : ''}` : ''} pointerEvents={onPick ? undefined : 'none'}
      {...(onPick && { role: 'button', tabIndex: 0, 'aria-label': `About the arrow from ${connections[id].from} to ${connections[id].to}`, onClick: ev => { ev.stopPropagation(); onPick(id) }, onKeyDown: ev => { if (ev.key === 'Enter') { ev.stopPropagation(); onPick(id) } } })}
    >
      {onPick && <path className="ehit" d={d} fill="none" strokeWidth={26} pointerEvents="stroke" />}
      <path className="line" d={d} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} markerEnd={done ? `url(#arrow-${def.kind})` : undefined} />
      {!done && <Token kind={def.kind} x={tip.x} y={tip.y} />}
      {at && run < 1 && <Token kind={def.kind} x={at.x} y={at.y} />}
      {seen && (
        <g data-edge-label={id}>
          <rect x={l.x - lw / 2} y={l.y - lh / 2} width={lw} height={lh} rx={14} fill={C.bg} stroke={C.border} strokeWidth={1.5} />
          {l.lines.map((t, i) => <text key={t} x={l.x} y={l.y + 8.5 + (i - (l.lines.length - 1) / 2) * 28} textAnchor="middle" fontSize={SMALL} fontWeight={600} fill={C.main}>{t}</text>)}
        </g>
      )}
    </g>
  )
}

export default function Scene({ onPick, picked, arrows }: { onPick: (id: string) => void; picked: string | null; arrows: boolean }) {
  useSyncExternalStore(subscribe, () => store.version)
  const { p } = store
  // The debit and credit panel covers the right of the view, so nothing there counts as seen.
  const cam = { ...store.cam, w: store.cam.w * (1 - store.dock) }
  // Arrow labels are small, so they show only when they are at least 16 pixels tall on screen.
  const close = (store.stageW / store.cam.w) * SMALL >= 16
  const shown = (id: string) => (p[id] ?? 0) > 0
  const within = (l: number, t: number, r: number, b: number) => l >= cam.x - 4 && t >= cam.y - 4 && r <= cam.x + cam.w + 4 && b <= cam.y + cam.h + 4
  // Arrows of the other layer are far outside the view, so they are not drawn.
  const touches = (e: EdgeDef) => {
    const xs = e.points.map(q => q[0]), ys = e.points.map(q => q[1])
    return Math.max(...xs) > cam.x && Math.min(...xs) < cam.x + cam.w && Math.max(...ys) > cam.y && Math.min(...ys) < cam.y + cam.h
  }
  const drawNode = (id: string, n: NodeDef) => {
    const v = p[id] ?? 0, topic = topicOf(id), entry = topic && info[topic], [bx0, by0, bx1, by1] = n.box
    const L = n.x + bx0, T = n.y + by0, R = n.x + bx1, B = n.y + by1
    if (R < cam.x || L > cam.x + cam.w || B < cam.y || T > cam.y + cam.h) return null
    // A part only partly in view shows faintly, without its words, so no word is cut at the edge.
    const ghost = !n.back && !within(L, T, R, B)
    if (ghost && n.tag) return null
    const titleOff = n.back && !within(L, T, Math.min(R, L + 330), T + 60)
    const pick = () => onPick(id)
    return (
      <g
        key={id} data-id={id} data-container={n.container ? '1' : undefined}
        className={`${entry ? 'pick' : ''}${picked === id ? ' picked' : ''}${ghost ? ' ghost' : ''}${titleOff ? ' title-off' : ''}`}
        transform={`translate(${n.x} ${n.y + (1 - v) * 26})`} opacity={v}
        onClick={entry ? e => { e.stopPropagation(); pick() } : undefined}
        onKeyDown={entry ? e => { if (e.key === 'Enter') { e.stopPropagation(); pick() } } : undefined}
        pointerEvents={entry ? undefined : 'none'} tabIndex={entry ? 0 : undefined}
        role={entry ? 'button' : undefined} aria-label={entry ? `About: ${entry.name}` : undefined}
      >
        {entry && <rect className="hit" x={bx0 - 4} y={by0 - 4} width={bx1 - bx0 + 8} height={by1 - by0 + 8} rx={18} />}
        {n.draw()}
      </g>
    )
  }
  const list = Object.entries(nodes).filter(([id]) => shown(id))
  return (
    <svg className="scene" viewBox={`${cam.x} ${cam.y} ${store.cam.w} ${cam.h}`} preserveAspectRatio="xMidYMid meet" aria-label="Picture of how the money flows" style={{ opacity: store.fade }}>
      <defs>
        {(Object.keys(K) as Kind[]).map(k => (
          <marker key={k} id={`arrow-${k}`} viewBox="0 0 14 14" refX={11} refY={7} markerWidth={21} markerHeight={21} markerUnits="userSpaceOnUse" orient="auto">
            <path d="M1 1.5 L13 7 L1 12.5 Z" fill={K[k].line} />
          </marker>
        ))}
      </defs>
      {list.filter(([, n]) => n.back).map(([id, n]) => drawNode(id, n))}
      {Object.entries(edges).map(([id, def]) => (shown(id) && touches(def) ? <Edge key={id} id={id} def={def} p={p[id]} close={close} picked={picked === id} onPick={arrows && id in connections ? onPick : undefined} /> : null))}
      {list.filter(([, n]) => !n.back).map(([id, n]) => drawNode(id, n))}
    </svg>
  )
}

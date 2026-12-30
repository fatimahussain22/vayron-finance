// Small pieces that the module pages share.
import { useContext, useState, type ReactNode } from 'react'
import { Admin, Attendance, Control, Inflow, Ledger, Outflow, Payroll, Sales, Treasury, Two } from './art'
import { asset } from './asset'
import { headByName, money, txns, type Line } from './data'
import type { Place } from './links'
import { go, href, UiContext } from './nav'
import { findWords } from './words'

export const art: Record<Place, ReactNode> = {
  admin: <Admin />, attendance: <Attendance />, payroll: <Payroll />, sales: <Sales />, inflow: <Inflow />, outflow: <Outflow />, control: <Control />, treasury: <Treasury />,
  accounting: <g transform="translate(0 6) scale(1.5)"><Ledger /></g>,
  leaders: <g transform="translate(0 18) scale(1.45)"><Two /></g>,
}
export const Art = ({ id }: { id: Place }) => <svg viewBox="-104 -132 208 194" className="page-art" aria-hidden="true">{art[id]}</svg>
export const Assumed = () => <span className="tag assumed">Assumed</span>
export const Sample = () => <span className="tag">Sample figures</span>

/** The logo, or the name in letters when the picture is not in the public folder. */
export function Logo({ className }: { className: string }) {
  const [missing, setMissing] = useState(false)
  return missing ? <span className={`${className} logo-text`}>Vayron</span> : <img src={asset('vayron-logo.png')} alt="Vayron" className={className} onError={() => setMissing(true)} />
}

/** A text whose finance words can be clicked. Text ending in [Assumed] gets a label, so an assumption is never shown as a fact. */
export function Words({ text, skip }: { text: string; skip?: string }) {
  const ui = useContext(UiContext), assumed = text.endsWith(' [Assumed]'), plain = assumed ? text.slice(0, -10) : text
  return (
    <>
      {ui ? findWords(plain, skip).map((x, i) => (typeof x === 'string' ? x : <button type="button" key={i} className="fw" data-word={x.word.id} title="What does this mean?" onClick={ev => { ev.stopPropagation(); ui.word(x.word) }}>{x.text}</button>)) : plain}
      {assumed && <> <Assumed /></>}
    </>
  )
}
export const A = ({ to, className = 'link', children }: { to: string; className?: string; children: ReactNode }) => <a href={href(to)} className={className}>{children}</a>

export function Card({ title, id, wide, children }: { title: string; id: string; wide?: boolean; children: ReactNode }) {
  return <section className={`card${wide ? ' wide' : ''}`} id={`part-${id}`}><h3>{title}</h3>{children}</section>
}
export const Bullets = ({ list }: { list: string[] }) => <ul>{list.map(t => <li key={t}><Words text={t} /></li>)}</ul>
export const HeadChips = ({ names, current }: { names: string[]; current?: string }) => (
  <div className="chips">{names.map(x => <a key={x} data-head={x} className={`chip pickable${current === x ? ' current' : ''}`} href={href(`heads/${headByName[x].name}`)}>{x}</a>)}</div>
)

function BankCell({ no }: { no: number }) {
  const t = txns[no - 1], d = t.after - t.before
  return d ? <span className={`bank ${t.group ? 'group' : d > 0 ? 'in' : 'out'}`}>{d > 0 ? 'Cash in' : 'Cash out'}<b>{money(t.after)}</b></span> : <span className="bank">Bank not changed<b>{money(t.after)}</b></span>
}
/** A list of transactions. Clicking one shows both sides. */
export function TxnList({ ids }: { ids: number[] }) {
  const ui = useContext(UiContext)!
  const lines = (name: string, x: Line[]) => <span className="lines" data-side={name}>{x.map(l => <span className="line" key={l.head}><span>{l.head}</span><b>{money(l.amount)}</b></span>)}</span>
  return (
    <div className="txns">
      <div className="txn head-row"><span>What happened</span><span><Words text="Debit" /></span><span><Words text="Credit" /></span><span>Bank balance</span></div>
      {ids.map((no, i) => (
        <button type="button" className="txn" key={no} data-txn={no} onClick={() => ui.txn(ids, i)} aria-label={`Show both sides: ${txns[no - 1].title}`}>
          <span className="txn-title"><span className="num">{no}</span>{txns[no - 1].title}</span>
          {lines('Debit', txns[no - 1].debit)}{lines('Credit', txns[no - 1].credit)}<BankCell no={no} />
        </button>
      ))}
    </div>
  )
}
export const toHead = (head: string) => go(`heads/${head}`)

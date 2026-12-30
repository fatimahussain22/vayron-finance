// Both sides of a transaction: the debit and the credit, the bank balance, and the other company's books.
import { useState, type ReactNode } from 'react'
import { Sample, Words } from './bits'
import { money, total, txns, type Line, type Txn } from './data'

type Book = 'vayron' | 'group' | 'bank'
/** How far each piece of the panel has appeared, from 0 to 1. Used in the chapters, where the panel follows the voice. */
type Progress = { debit: number; credit: number; lines: number; bank: number }
const after = (p: number, from: number) => Math.min(1, Math.max(0, (p - from) / (1 - from)))

function Side({ kind, lines, open, p }: { kind: 'debit' | 'credit'; lines: Line[]; open: (head: string) => void; p?: Progress }) {
  const fill = p && { animation: 'none', backgroundSize: `${p.lines * 100}% 100%` }, words = p && { opacity: after(p.lines, 0.4) }
  return (
    <div className={`side ${kind}`}>
      <h4><Words text={kind.toUpperCase()} /></h4>
      <p className="sub" style={p && { opacity: p[kind] }}>{kind === 'debit' ? 'Where the money went' : 'Where it came from'}</p>
      {lines.map(l => (
        <div className="entry" key={l.head} style={fill}>
          <span style={words}>{l.own ? <>{l.head}<span className="tag own">Only in Crescent Care's books</span></> : <button type="button" className="link" onClick={() => open(l.head)}>{l.head}</button>}</span>
          <b style={words}>{money(l.amount)}</b>
        </div>
      ))}
    </div>
  )
}
const Compare = ({ title, ours, bank, amount, text }: { title: string; ours: 'DEBIT' | 'CREDIT'; bank: 'DEBIT' | 'CREDIT'; amount: number; text: string }) => (
  <div className="compare">
    <h4>{title}</h4>
    <div className="two">
      <div className="side"><p className="sub">Vayron's books</p><div className="entry"><span>Bank (PKR)</span><b>{ours} {money(amount)}</b></div></div>
      <div className="side"><p className="sub">Bank statement</p><div className="entry"><span>Vayron's account</span><b>{bank} {money(amount)}</b></div></div>
    </div>
    <p><Words text={text} /></p>
  </div>
)

/** Both sides of one transaction. The pop-up and the chapters both show this, so it looks the same everywhere. */
export function BothSides({ t, toHead, onTab, close, about, p }: { t: Txn; toHead: (head: string) => void; onTab?: () => void; close?: () => void; about?: () => void; p?: Progress }) {
  const [book, setBook] = useState<Book>('vayron')
  const other = book === 'group' && t.group
  const shown = other ? t.group! : t, moved = t.after - t.before
  const tabs: [Book, string][] = t.group ? [['vayron', "Vayron's books"], ['group', "Crescent Care's books"]] : t.no === 16 ? [['vayron', 'Both sides'], ['bank', 'Compare with the bank statement']] : []
  const equal = p && { opacity: after(p.lines, 0.8) }, bank = p && { opacity: p.bank }
  return (
    <>
      <div className="info-head">
        <h3><span className="num">{t.no}</span>{t.title}</h3>
        <Sample />
        {about && <button type="button" className="icon-btn ask" onClick={about} aria-label="What is this panel?" title="What is this panel?">?</button>}
        {close && <button type="button" className="icon-btn" onClick={close} aria-label="Close" title="Close">✕</button>}
      </div>
      {tabs.length > 0 && <div className="tabs" role="group" aria-label="Whose books">{tabs.map(([k, label]) => <button type="button" key={k} data-book={k} aria-pressed={book === k} onClick={() => { onTab?.(); setBook(k) }}>{label}</button>)}</div>}
      {book === 'bank' ? (
        <div className="compares">
          <Compare title="A deposit: the customer pays" ours="DEBIT" bank="CREDIT" amount={198000} text="For Vayron, the money went into its bank account, so it is a debit. For the bank, it is money it now owes to Vayron, so the bank writes a credit." />
          <Compare title="A bank charge" ours="CREDIT" bank="DEBIT" amount={500} text="Here it is the other way round. The bank now owes Vayron less, so it writes a debit. Vayron's bank balance goes down, so it writes a credit." />
        </div>
      ) : (
        <div className="both-grid" key={book}>
          <div className="ledger">
            <div className="two"><Side kind="debit" lines={shown.debit} open={toHead} p={p} /><Side kind="credit" lines={shown.credit} open={toHead} p={p} /></div>
            <div className="totals" style={equal}><span>Total debit <b>{money(total(shown.debit))}</b></span><span className="equal">✓ Equal</span><span>Total credit <b>{money(total(shown.credit))}</b></span></div>
          </div>
          <div className="balance">
            <h4>{other ? "Crescent Care's bank" : "Vayron's bank balance"}</h4>
            {other ? <p>No sample amount for this balance.</p> : moved ? (
              <div className="amounts">
                <p>Before<b>{money(t.before)}</b></p>
                <p style={bank} className={`move ${t.group ? 'group' : moved > 0 ? 'in' : 'out'}`}>{moved > 0 ? 'Cash in' : 'Cash out'}<b>{moved > 0 ? '+' : '−'} {money(Math.abs(moved))}</b></p>
                <p style={bank} className="after">After<b>{money(t.after)}</b></p>
              </div>
            ) : <div className="amounts"><p className="same" style={bank}>Bank not changed</p><p className="after">Balance<b>{money(t.after)}</b></p></div>}
          </div>
        </div>
      )}
      {book !== 'bank' && (!p || other) && <p className="told">{!p && <span><Words text={shown.text} /></span>}{other && <span className="tag">Assumed: Crescent Care uses the same heads</span>}</p>}
    </>
  )
}

export function TxnPanel({ ids, at, go, close, toHead, about, children }: { about?: () => void; children?: ReactNode; ids: number[]; at: number; go: (at: number) => void; close: () => void; toHead: (head: string) => void }) {
  const t = txns[ids[at] - 1]
  return (
    <div className="shade" onClick={close}>
      <div className="both" role="dialog" aria-modal="true" aria-label={t.title} onClick={ev => ev.stopPropagation()}>
        <BothSides key={t.no} t={t} close={close} about={about} toHead={head => { close(); toHead(head) }} />
        {ids.length > 1 && (
          <div className="both-nav">
            <button type="button" className="btn wide" disabled={at === 0} onClick={() => go(at - 1)}>‹ Previous</button>
            <span>{at + 1} of {ids.length}</span>
            <button type="button" className="btn wide" disabled={at === ids.length - 1} onClick={() => go(at + 1)}>Next ›</button>
          </div>
        )}
      </div>
      {children}
    </div>
  )
}


// The detail pages: one module, one part, All heads and Finance words. Their texts are in data.ts, parts.ts, links.ts and words.ts.
import { useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { A, Art, Assumed, Bullets, Card, HeadChips, Sample, TxnList, Words, toHead } from './bits'
import { alsoUsedBy, caps, cashWord, expenseParts, groupMeaning, groups, headByName, heads, moduleName, moduleOrder, modules, money, reports, toCheck, trialBalance, txns, txnsWith, type Head, type ModuleId } from './data'
import { journeysOf, links, type Link } from './links'
import { href, UiContext } from './nav'
import { partOf, parts, type Go, type Part } from './parts'
import { BothSides } from './sides'
import { words as allWords } from './words'

export const placeName = (p: Link['from']) => (p === 'leaders' ? 'CEO and CFO' : moduleName[p])

// ---- pieces used by a module and by its parts

const payslip: [string, number][] = [['Salary for 30 days', 90000], ['Less 2 unpaid absences', 6000], ['Salary earned', 84000], ['Less EOBI', 407], ['Less income tax (assumed)', 1000], ['Net pay', 82593]]
const Payslip = () => (
  <div className="flow">{payslip.map(([a, b]) => <span className={`sum${a.startsWith('Less') ? '' : ' strong'}`} key={a}>{a}<b>{a.startsWith('Less') ? '− ' : ''}{money(b)}</b></span>)}</div>
)
const CapsTable = () => (
  <>
    <div className="scroll"><table><thead><tr><th>Payment in rupees</th><th>Checker</th><th>Signatory</th></tr></thead><tbody>{caps.map(r => <tr key={r[0]}>{r.map(c => <td key={c}>{c}</td>)}</tr>)}</tbody></table></div>
    <p className="sub"><span className="tag">Assumed limits</span> Payroll is always signed by the CFO and CEO together.</p>
  </>
)
const TrialBalance = () => (
  <>
    <p className="sub"><Sample /> In rupees, at the end of the month.</p>
    <table className="tb"><thead><tr><th>Head</th><th><Words text="Debit" /></th><th><Words text="Credit" /></th></tr></thead>
      <tbody>{trialBalance.map(r => <tr key={r.head}><td><A to={`heads/${r.head}`}>{r.head}</A></td><td>{r.debit ? money(r.debit) : ''}</td><td>{r.credit ? money(r.credit) : ''}</td></tr>)}</tbody>
      <tfoot><tr><td>Total</td><td>{money(trialBalance.reduce((s, r) => s + r.debit, 0))}</td><td>{money(trialBalance.reduce((s, r) => s + r.credit, 0))}</td></tr></tfoot>
    </table>
    <p><span className="equal">✓ Equal</span></p>
  </>
)

// ---- one module

/** What a module needs or passes on. Each line opens the other module, or the connection on the map. */
const Joins = ({ list, id }: { list: Link[]; id: ModuleId }) => (
  <ul className="joins-list">{list.map(l => {
    const other = l.from === id ? l.to : l.from
    return (
      <li key={l.id}>
        <a className="join" data-link={l.id} href={href(other === 'leaders' ? 'map/leaders' : `module/${other}`)}><b>{l.from === id ? 'To' : 'From'} {placeName(other)}</b><span className="sub">{l.what}</span></a>
        <A to={`link/${l.id}/${id}`} className="link see">See example</A>
      </li>
    )
  })}</ul>
)

export function ModulePage({ id }: { id: ModuleId }) {
  const ui = useContext(UiContext)!
  const m = modules[id], at = moduleOrder.indexOf(id), mine = heads.filter(x => x.module === id)
  const others = [...new Set(m.txns.flatMap(no => [...txns[no - 1].debit, ...txns[no - 1].credit].map(l => l.head)))].filter(x => headByName[x].module !== id)
  const near = (d: number) => moduleOrder[(at + d + moduleOrder.length) % moduleOrder.length]
  const step = (d: number, label: string) => <A to={`module/${near(d)}`} className="btn wide">{d < 0 && '‹ '}{label}: {moduleName[near(d)]}{d > 0 && ' ›'}</A>
  const noMoney = id === 'admin' || id === 'attendance'
  const sections = [['parts', 'Parts'], ['needs', 'Needs'], ['passes', 'Passes on'], ['money', 'Follow the money'], ['who', 'Who uses it'], ['steps', 'Steps'], ['statuses', 'Statuses'], ['rules', 'Rules'], ['wrong', 'What can go wrong'], ['heads', 'Heads'], ['sample', 'Sample']]
  const journeys = journeysOf(id)
  return (
    <div className="page-body">
      <div className="mod-top">
        <Art id={id} />
        <div className="mod-title"><h2>{moduleName[id]}</h2><p><Words text={m.does} /></p></div>
        <div className="mod-nav"><A to={`map/${id}`} className="btn wide open">See it on the map</A>{step(-1, 'Previous')}{step(1, 'Next')}</div>
      </div>
      <nav className="jump" aria-label="Parts of this page">{sections.map(([k, t]) => <button type="button" key={k} onClick={() => document.getElementById(`part-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t}</button>)}</nav>
      <div className="cards2">
        <Card title="Its parts" id="parts" wide>
          <p className="sub">Click a part to see what it is.</p>
          <div className="tiles">{parts[id].map(p => <a className="tile" key={p.id} data-part={p.id} href={href(`part/${id}/${p.id}`)}><b>{p.name}</b><span>{p.what}</span></a>)}</div>
        </Card>
        <Card title="Needs" id="needs">
          {links.some(l => l.to === id) ? <Joins id={id} list={links.filter(l => l.to === id)} /> : <p>Nothing from the other modules. {moduleName[id]} comes first.</p>}
        </Card>
        <Card title="Passes on" id="passes"><Joins id={id} list={links.filter(l => l.from === id)} /></Card>
        <Card title="Follow the money through it" id="money" wide>
          {journeys.length ? <div className="tiles">{journeys.map(j => <a className="tile" key={j.id} data-journey={j.id} href={href(`journey/${j.id}`)}><b>{j.title}</b><span>{j.short}</span></a>)}</div> : <p>No money passes through {moduleName[id]}. It only gives records to the other modules.</p>}
        </Card>
        <Card title="Who uses it" id="who"><Bullets list={m.who} /></Card>
        <Card title="Its statuses" id="statuses">
          {m.statuses.map(s => (
            <div className="status" key={s.title}><b>{s.title}{s.assumed && <> <Assumed /></>}</b>
              <div className="flow">{s.list.map((x, i) => <span key={x} className="flow-item">{i > 0 && <i aria-hidden="true">→</i>}<span className="chip">{x}</span></span>)}</div>
              {s.side && <div className="flow"><span className="sub">It can also be:</span><span className="chip side">{s.side}</span></div>}
            </div>
          ))}
        </Card>
        <Card title="Its steps, in order" id="steps" wide>
          <div className="step-sets">{m.steps.map(s => <div key={s.title}><h4>{s.title}</h4><ol>{s.list.map(t => <li key={t}><Words text={t} /></li>)}</ol></div>)}</div>
          {id === 'payroll' && <div className="example"><h4>Example <Sample /></h4><Payslip /></div>}
        </Card>
        <Card title="Its rules" id="rules"><Bullets list={m.rules} /></Card>
        <Card title="What can go wrong" id="wrong"><Bullets list={m.wrong} /></Card>
        {id === 'control' && <Card title="Who signs a payment" id="caps" wide><CapsTable /></Card>}
        {id === 'accounting' && <Card title="Its reports" id="reports" wide><ReportList /></Card>}
        <Card title="The heads it uses" id="heads" wide>
          {noMoney ? <p>No heads, because {moduleName[id]} never handles money.</p> : (
            <>
              <h4>Its main heads ({mine.length})</h4><HeadChips names={mine.map(x => x.name)} />
              {others.length > 0 && <><h4>Also used in the sample transactions below</h4><HeadChips names={others} /></>}
            </>
          )}
        </Card>
        <Card title="Sample transactions" id="sample" wide>
          {m.txns.length ? <><p className="sub"><Sample /> In rupees. Click one to see both sides. {m.txnNote}</p><TxnList ids={m.txns} /></> : <p>None, because {moduleName[id]} never handles money.</p>}
          {id === 'control' && <button type="button" className="btn wide" onClick={() => ui.txn([16], 0)}>Compare Vayron's books with the bank statement</button>}
        </Card>
        {id === 'accounting' && <Card title="The trial balance" id="tb" wide><TrialBalance /></Card>}
      </div>
      <div className="mod-nav end">{step(-1, 'Previous')}{step(1, 'Next')}</div>
    </div>
  )
}
const ReportList = () => <><p className="sub"><Assumed /> Each one is made monthly, quarterly and yearly.</p><div className="chips reports">{reports.map(r => <span className="chip" key={r}>{r}</span>)}</div></>

// ---- one part of a module

const Steps = ({ list }: { list: Go[] }) => <ul className="joins-list">{list.map(([text, to]) => <li key={text}>{to ? <a className="join" data-go={to} href={href(to.includes('/') ? `part/${to}` : `module/${to}`)}><b>{text}</b><span className="sub">{moduleName[to.split('/')[0] as ModuleId]}</span></a> : text === 'CEO and CFO' ? <a className="join" href={href('map/leaders')}><b>{text}</b><span className="sub">On the map</span></a> : <span className="join plain">{text}</span>}</li>)}</ul>

/** The empty form: field names only, so no amount is ever invented. */
const EmptyForm = ({ fields, known = {} }: { fields: string[]; known?: Record<string, string> }) => (
  <>
    <div className="form">{fields.map(f => <div className="field" key={f}><span>{f}</span><i>{known[f] ?? ''}</i></div>)}</div>
    <p className="none">{Object.keys(known).length ? <Sample /> : 'No sample amount'}</p>
  </>
)

function LedgerSample() {
  const used = heads.filter(h => txnsWith(h.name).length), [name, setName] = useState('Petty cash')
  let balance = 0
  const rows = txnsWith(name).map(no => {
    const t = txns[no - 1], sum = (k: 'debit' | 'credit') => t[k].filter(l => l.head === name).reduce((s, l) => s + l.amount, 0), d = sum('debit'), c = sum('credit')
    balance += d - c
    return { no, title: t.title, d, c, balance }
  })
  return (
    <>
      <label className="pick-head">Choose a head <select value={name} onChange={ev => setName(ev.target.value)}>{used.map(h => <option key={h.name}>{h.name}</option>)}</select></label>
      <p className="sub"><Sample /> In rupees, in the order they happened.</p>
      <table className="tb stack" data-ledger={name}>
        <thead><tr><th>What happened</th><th><Words text="Debit" /></th><th><Words text="Credit" /></th><th>Balance</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.no}><td><span className="num">{r.no}</span> {r.title}</td><td data-side="Debit">{r.d ? money(r.d) : ''}</td><td data-side="Credit">{r.c ? money(r.c) : ''}</td><td data-side="Balance">{money(Math.abs(r.balance))}{r.balance ? ` ${r.balance > 0 ? 'debit' : 'credit'}` : ''}</td></tr>)}</tbody>
      </table>
      <p className="sub">{name === 'Bank (PKR)' ? 'One head does not balance by itself. For the bank, the difference is the money left.' : 'One head does not balance by itself. All the heads together do: that is the trial balance.'}</p>
    </>
  )
}
function SalesReport() {
  const fee = txns[2].credit[0].amount, owed = txns[2].debit[0].amount - txns[3].credit[0].amount
  return (
    <>
      <p className="sub"><Sample /> In rupees, for the sample month.</p>
      <table className="tb"><thead><tr><th>Customer</th><th>Sold</th><th>Still unpaid</th></tr></thead><tbody><tr><td>A local customer: a project</td><td>{money(fee)}</td><td>{money(owed)}</td></tr></tbody></table>
      <p className="sub">The invoice was {money(txns[2].debit[0].amount)}, because sales tax was added. Sales tax is not a sale.</p>
    </>
  )
}
function ProfitReport() {
  const of = (g: Head['group']) => trialBalance.filter(r => headByName[r.head].group === g)
  const income = of('Income').reduce((s, r) => s + r.credit, 0), costs = of('Expenses'), spent = costs.reduce((s, r) => s + r.debit, 0)
  return (
    <>
      <ReportList />
      <h4>Example: profit and loss <Sample /></h4>
      <table className="tb"><thead><tr><th>Head</th><th>In rupees</th></tr></thead>
        <tbody>{of('Income').map(r => <tr key={r.head}><td>{r.head}</td><td>{money(r.credit)}</td></tr>)}{costs.map(r => <tr key={r.head}><td>Less {r.head}</td><td>− {money(r.debit)}</td></tr>)}</tbody>
        <tfoot><tr><td>Profit before income tax</td><td>{money(income - spent)}</td></tr></tfoot>
      </table>
    </>
  )
}
const HeadsCount = () => (
  <>
    <table className="tb"><thead><tr><th>Group</th><th>Heads</th></tr></thead><tbody>{groups.map(g => <tr key={g}><td>{g}: {groupMeaning[g].toLowerCase().replace('vayron', 'Vayron')}</td><td>{heads.filter(h => h.group === g).length}</td></tr>)}</tbody><tfoot><tr><td>Total</td><td>{heads.length}</td></tr></tfoot></table>
    <p><A to="heads" className="btn wide open">Open all heads</A></p>
  </>
)
const LedgerExample = ({ no }: { no: number }) => <div className="inline-both"><BothSides t={txns[no - 1]} toHead={toHead} /></div>

/** Parts with their own sample, made from the same sample month. */
const custom: Record<string, () => ReactNode> = {
  'admin/employees': () => <EmptyForm fields={partOf('admin', 'employees')!.fields} known={{ Company: 'Vayron', Salary: '90,000', 'Status: active or inactive': 'Active' }} />,
  'admin/caps': CapsTable, 'control/caps-in-use': CapsTable,
  'payroll/payslips': () => <><Payslip /><p className="none"><Sample /></p></>, 'payroll/pay-runs': () => <><Payslip /><p className="none"><Sample /></p></>,
  'sales/sales-report': SalesReport, 'accounting/heads': HeadsCount, 'accounting/ledger': LedgerSample, 'accounting/trial-balance': TrialBalance, 'accounting/reports': ProfitReport,
  'accounting/journals': () => <LedgerExample no={5} />, 'control/bank-matching': () => <LedgerExample no={16} />,
}

const sampleTitle: Record<string, string> = { 'accounting/journals': 'How one journal looks', 'accounting/ledger': 'How a ledger looks', 'control/bank-matching': 'What was found in the sample month' }

export function PartPage({ id, part }: { id: ModuleId; part: Part }) {
  const list = parts[id], at = list.indexOf(part), Own: (() => ReactNode) | undefined = custom[`${id}/${part.id}`]
  const word = allWords.find(w => w.to === `part/${id}/${part.id}`)?.id
  const near = (d: number) => list[at + d]
  return (
    <div className="page-body part-page">
      <nav className="crumbs" aria-label="Where you are"><A to="">All modules</A> <span aria-hidden="true">›</span> <A to={`module/${id}`}>{moduleName[id]}</A> <span aria-hidden="true">›</span> <b>{part.name}</b></nav>
      <div className="part-top">
        <Art id={id} />
        <div><h2>{part.name}</h2><p className="big"><Words text={part.what} skip={word} /></p></div>
      </div>
      <div className="cards2">
        <Card title="Why it is needed" id="why"><p><Words text={part.why} skip={word} /></p></Card>
        <Card title="A simple example" id="example"><p><Words text={part.example} skip={word} /></p></Card>
        <Card title="What comes before it" id="before"><Steps list={part.before} /></Card>
        <Card title="What comes after it" id="after"><Steps list={part.after} /></Card>
        <Card title={sampleTitle[`${id}/${part.id}`] ?? (Own !== undefined ? 'How it looks' : 'The empty form')} id="own" wide>
          {Own ? <Own /> : <EmptyFormOrTxns part={part} />}
        </Card>
        <Card title="The details it stores" id="fields"><ul className="fields">{part.fields.map(f => <li key={f}><Words text={f} skip={word} /></li>)}</ul></Card>
        <Card title="Who uses it" id="who"><Bullets list={part.who} /></Card>
        <Card title="The heads it uses" id="heads" wide>{part.heads.length ? <HeadChips names={part.heads} /> : part.id === 'journals' || part.id === 'ledger' || part.id === 'trial-balance' || part.id === 'reports' ? <p>All {heads.length} heads. <A to="heads">Open all heads</A></p> : <p>No heads. Nothing enters the books here.</p>}</Card>
        <Card title="Sample transactions" id="sample" wide>
          {part.txns.length ? <><p className="sub"><Sample /> In rupees. Click one to see both sides.</p><TxnList ids={part.txns} /></> : <p className="none">No sample amount in a transaction of its own.</p>}
        </Card>
      </div>
      <div className="mod-nav end">
        {near(-1) && <A to={`part/${id}/${near(-1).id}`} className="btn wide">‹ {near(-1).name}</A>}
        <A to={`module/${id}`} className="btn wide">Back to {moduleName[id]}</A>
        {near(1) && <A to={`part/${id}/${near(1).id}`} className="btn wide">{near(1).name} ›</A>}
      </div>
    </div>
  )
}
const EmptyFormOrTxns = ({ part }: { part: Part }) => part.txns.length ? (
  <><div className="form">{part.fields.map(f => <div className="field" key={f}><span>{f}</span><i /></div>)}</div><p className="sub">The amounts of the sample month are in the sample transactions below.</p></>
) : <EmptyForm fields={part.fields} />

// ---- all heads

export function HeadsPage({ head, filter }: { head?: string; filter?: ModuleId }) {
  const ui = useContext(UiContext)!
  const [words, setWords] = useState('')
  const [mod, setMod] = useState<ModuleId | null>(filter ?? null)
  const found = useMemo(() => {
    const q = words.trim().toLowerCase()
    return heads.filter(x => (!mod || x.module === mod) && (!q || `${x.name} ${x.meaning}`.toLowerCase().includes(q)))
  }, [words, mod])
  // On a phone the meaning is under the list, so bring it into view.
  useEffect(() => { if (head && matchMedia('(max-width: 760px)').matches) document.querySelector('.head-detail')?.scrollIntoView({ block: 'start' }) }, [head])
  const noMoney = mod === 'admin' || mod === 'attendance'
  const h = head ? headByName[head] : null
  const used = h ? txnsWith(h.name) : [], also = h ? alsoUsedBy(h) : []
  const chips = (list: Head[]) => <HeadChips names={list.map(x => x.name)} current={head} />
  return (
    <div className="page-body heads-page">
      <div className="page-head"><h2>All heads</h2><p>A head is a label for a type of money. Showing <b data-count>{found.length}</b> of {heads.length}. <span className="tag assumed">Meanings: {toCheck.toLowerCase()}</span></p>
        <input type="search" value={words} onChange={ev => setWords(ev.target.value)} placeholder="Search heads" aria-label="Search heads" />
      </div>
      <div className="filters" role="group" aria-label="Filter by main module">
        <button type="button" className={`chip pickable${mod ? '' : ' current'}`} onClick={() => setMod(null)}>All {heads.length}</button>
        {moduleOrder.map(id => <button type="button" key={id} data-filter={id} className={`chip pickable${mod === id ? ' current' : ''}`} onClick={() => setMod(id)}>{moduleName[id]} {heads.filter(x => x.module === id).length}</button>)}
      </div>
      <div className="heads-grid">
        <div className="head-groups">
          {groups.map(g => {
            const list = found.filter(x => x.group === g)
            if (!list.length) return null
            return (
              <section className="card" key={g}>
                <h3><Words text={g} /> <span className="sub">{list.length} · {groupMeaning[g]}</span></h3>
                {g !== 'Expenses' ? chips(list) : expenseParts.map(p => { const part = list.filter(x => x.part === p); return part.length ? <div key={p}><h4>{p}</h4>{chips(part)}</div> : null })}
              </section>
            )
          })}
          {!found.length && <section className="card"><p>{noMoney ? `${moduleName[mod!]} has no heads, because it never handles money.` : 'No head matches your search.'}</p></section>}
        </div>
        <aside className="card head-detail" aria-live="polite">
          {h ? (
            <>
              <h3>{h.name}</h3>
              <p><Words text={h.meaning} /></p>
              {h.note && <p className="sub"><Words text={h.note} /></p>}
              <p><span className="tag assumed">{toCheck}</span></p>
              <dl>
                <dt>Group</dt><dd>{h.group}{h.part ? `: ${h.part.toLowerCase()}` : ''}</dd>
                <dt>Main module</dt><dd><A to={`module/${h.module}`}>{moduleName[h.module]}</A></dd>
                {also.length > 0 && <><dt>Also used by</dt><dd>{also.map((id, i) => <span key={id}>{i > 0 && ', '}<A to={`module/${id}`}>{moduleName[id]}</A></span>)}</dd></>}
                <dt>Does cash move?</dt><dd>{cashWord[h.cash]}</dd>
              </dl>
              <h4>Sample transactions</h4>
              {used.length ? used.map((no, i) => <button type="button" className="topic" key={no} data-txn={no} onClick={() => ui.txn(used, i)}><span className="num">{no}</span><span className="topic-title">{txns[no - 1].title}</span></button>) : <p className="none">No sample amount</p>}
            </>
          ) : <p>Click a head to see what it means.</p>}
        </aside>
      </div>
    </div>
  )
}

// ---- finance words

export function WordsPage({ word }: { word?: string }) {
  const [find, setFind] = useState('')
  const q = find.trim().toLowerCase()
  const list = [...allWords].sort((a, b) => a.name.localeCompare(b.name)).filter(w => !q || `${w.name} ${w.meaning} ${w.also?.join(' ')}`.toLowerCase().includes(q))
  useEffect(() => { if (word) document.getElementById(`word-${word}`)?.scrollIntoView({ block: 'center' }) }, [word])
  return (
    <div className="page-body words-page">
      <div className="page-head"><h2>Finance words</h2><p>What each word means, in easy words. Showing <b data-count>{list.length}</b> of {allWords.length}. <span className="tag assumed">{toCheck}</span></p>
        <input type="search" value={find} onChange={ev => setFind(ev.target.value)} placeholder="Search words" aria-label="Search finance words" />
      </div>
      <div className="word-list">
        {list.map(w => (
          <section className={`card${word === w.id ? ' current' : ''}`} key={w.id} id={`word-${w.id}`}>
            <h3>{w.name}</h3><p>{w.meaning}</p>
            {w.to && <p><A to={w.to}>{wordDoor(w.to)}</A></p>}
          </section>
        ))}
        {!list.length && <section className="card"><p>No word matches your search.</p></section>}
      </div>
    </div>
  )
}
/** The text of the link under a word. */
export function wordDoor(to: string) {
  const [kind, a, b] = to.split('/')
  return kind === 'heads' ? `See the head "${a}"` : kind === 'part' ? `See ${partOf(a as ModuleId, b)!.name} in ${moduleName[a as ModuleId]}` : `Open ${moduleName[a as ModuleId]}`
}

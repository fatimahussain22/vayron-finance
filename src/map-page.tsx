// The main screen: the nine modules as one connected map, and "Follow the money" on the same map.
// The places are in router.ts, the connections and journeys in links.ts. The lines are drawn by themselves.
import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react'
import { A, art, Sample, toHead, Words } from './bits'
import { modules, money, txns, type ModuleId } from './data'
import { cashIn, cashOut, journeyById, journeys, journeysOf, linkById, links, linksOf, type Journey, type Link, type Place, type Share } from './links'
import { route as path } from './kit'
import { go, href, type Route } from './nav'
import { placeName } from './pages'
import { along, badges, drawLines, phone, wide } from './router'
import { K } from './theme'

const second: Record<Place, string> = { admin: 'Records for all', attendance: 'Days worked', payroll: 'Salaries', sales: 'Selling', inflow: 'Collecting', outflow: 'Buying', control: 'Checking', treasury: 'The bank', accounting: 'The books', leaders: 'Read reports' }
const small = matchMedia('(max-width: 760px)')
const usePhone = () => useSyncExternalStore(f => { small.addEventListener('change', f); return () => small.removeEventListener('change', f) }, () => small.matches)
const still = matchMedia('(prefers-reduced-motion: reduce)')

const IN = total(cashIn), OUT = total(cashOut)
function total(list: { amount: number }[]) { return list.reduce((s, x) => s + x.amount, 0) }
const bankAfter = (no: number) => (no ? txns[no - 1].after : 0)

/** The record that travels along a line. It goes back and forth until the next step. */
function Token({ points, r, kind }: { points: [number, number][]; r: number; kind: keyof typeof K }) {
  const [t, setT] = useState(still.matches ? 0.5 : 0)
  useEffect(() => {
    if (still.matches) { setT(0.5); return }
    let id = 0
    const start = performance.now()
    const frame = (now: number) => { const p = ((now - start) / 1900) % 1.35; setT(Math.min(1, p)); id = requestAnimationFrame(frame) }
    id = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(id)
  }, [points])
  const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, [x, y] = along(points, e)
  return <g transform={`translate(${x} ${y})`} data-token><circle r={r} fill={K[kind].line} stroke="#fff" strokeWidth={3} /><path d={`M${-r * 0.38} ${-r * 0.3}h${r * 0.76}M${-r * 0.38} 0h${r * 0.76}M${-r * 0.38} ${r * 0.3}h${r * 0.46}`} stroke="#fff" strokeWidth={2} strokeLinecap="round" /></g>
}

function MapDrawing({ shown, place, link, step, onPlace }: { shown: Link[]; place?: Place; link?: string; step?: { journey: Journey; at: number }; onPlace: (p: Place) => void }) {
  const isPhone = usePhone(), L = isPhone ? phone : wide
  const lines = useMemo(() => drawLines(L, shown), [L, shown])
  const spots = useMemo(() => badges(lines, isPhone ? 26 : 34), [lines, isPhone])
  const now = step?.journey.steps[step.at].at, done = step ? step.journey.steps.slice(0, step.at).map(s => s.at) : []
  const near = new Set<Place>(place ? [place, ...shown.flatMap(l => [l.from, l.to])] : [])
  const focus = new Set<Place>(link ? [linkById[link].from, linkById[link].to] : now ? (linkById[now] ? [linkById[now].from, linkById[now].to] : [now as Place]) : place ? [place] : [])
  const used = step ? new Set(step.journey.steps.flatMap(s => (linkById[s.at] ? [linkById[s.at].from, linkById[s.at].to] : [s.at as Place]))) : null
  const [nw, nh] = L.node, a = isPhone ? 0.3 : 0.46
  return (
    <svg viewBox={`0 0 ${L.w} ${L.h}`} className="mod-map" role="group" aria-label="The nine modules and their connections">
      <defs>{(['in', 'out', 'info', 'group'] as const).map(k => <marker key={k} id={`tip-${k}`} viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth={isPhone ? 13 : 17} markerHeight={isPhone ? 13 : 17} markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={K[k].line} /></marker>)}</defs>
      {shown.map(l => {
        const pts = lines[l.id]
        if (!pts) return null
        const strong = step ? now === l.id : !link || link === l.id, was = done.includes(l.id)
        return (
          <g key={l.id} data-line={l.id} className={step ? '' : 'line-pick'} opacity={strong ? 1 : was ? 0.55 : step ? 0.25 : 0.3} {...(step ? {} : { onClick: () => go(`link/${l.id}/${place ?? l.from}`) })}>
            <path d={path(pts, isPhone ? 8 : 14)} fill="none" stroke={K[l.kind].line} strokeWidth={(isPhone ? 3 : 4.5) * (strong && (step || link) ? 1.5 : 1)} strokeLinecap="butt" strokeDasharray={l.kind === 'info' ? (isPhone ? '7 4' : '11 6') : undefined} markerEnd={`url(#tip-${l.kind})`} />
            {!step && <path d={path(pts)} fill="none" stroke="transparent" strokeWidth={isPhone ? 18 : 26} />}
          </g>
        )
      })}
      {(Object.keys(L.at) as Place[]).map(p => {
        const [x, y] = L.at[p], on = focus.has(p), faded = step ? !used!.has(p) : place ? !near.has(p) : false
        return (
          <g key={p} transform={`translate(${x} ${y})`} className={`node${on ? ' on' : ''}`} data-node={p} data-faded={faded || undefined} opacity={faded ? 0.38 : 1} role="link" tabIndex={0} aria-label={`${placeName(p)}: ${second[p]}`}
            onClick={() => onPlace(p)} onKeyDown={ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onPlace(p) } }}>
            <rect width={nw} height={nh} rx={isPhone ? 13 : 20} className={`box${p === 'leaders' ? ' people' : ''}`} />
            <g transform={`translate(${nw / 2} ${isPhone ? 45 : 70}) scale(${a})`}>{art[p]}</g>
            <text x={nw / 2} y={isPhone ? 80 : 122} className="node-name">{placeName(p)}</text>
            <text x={nw / 2} y={isPhone ? 99 : 147} className="node-second">{second[p]}</text>
          </g>
        )
      })}
      {!step && place && shown.map((l, i) => spots[l.id] && (
        <g key={l.id} transform={`translate(${spots[l.id].join(' ')})`} className="badge" data-badge={l.id} opacity={!link || link === l.id ? 1 : 0.45} onClick={() => go(`link/${l.id}/${place}`)}>
          <circle r={isPhone ? 11.5 : 16} fill={K[l.kind].dark} stroke="#fff" strokeWidth={2} /><text y={isPhone ? 5.8 : 7.6}>{i + 1}</text>
        </g>
      ))}
      {step && now && lines[now] && <Token key={step.at} points={lines[now]} r={isPhone ? 11 : 16} kind={linkById[now].kind} />}
    </svg>
  )
}

// ---- the panel beside the map

const Key = ({ kind, children }: { kind: 'in' | 'out' | 'info'; children: ReactNode }) => (
  <li><svg width="54" height="16" aria-hidden="true"><path d="M2 8 H40" stroke={K[kind].line} strokeWidth="4" strokeDasharray={kind === 'info' ? '9 5' : undefined} /><path d="M39 1 L53 8 L39 15 Z" fill={K[kind].line} /></svg><span>{children}</span></li>
)
const Close = ({ to = '' }: { to?: string }) => <a className="icon-btn" href={href(to)} aria-label="Close" title="Close">✕</a>

function Start() {
  return (
    <>
      <h2>How the modules connect</h2>
      <p>Nine modules work together. Click one to see everything it gets and gives.</p>
      <A to="journeys" className="btn wide open big-btn">Follow the money</A>
      <A to="heads" className="btn wide big-btn">All heads</A>
      <h3>What the lines mean</h3>
      <ul className="keys"><Key kind="in">Money coming in</Key><Key kind="out">Money going out</Key><Key kind="info">A record, not money</Key></ul>
      <p className="sub">Only the main lines show now. Click a module to see the rest.</p>
    </>
  )
}
function PlacePanel({ place, shown }: { place: Place; shown: Link[] }) {
  const list = (title: string, mine: Link[]) => mine.length > 0 && (
    <><h3>{title}</h3><ul className="conn">{mine.map(l => { const other = l.from === place ? l.to : l.from; return <li key={l.id}><a href={href(`link/${l.id}/${place}`)} data-conn={l.id}><span className="n" style={{ background: K[l.kind].dark }}>{shown.indexOf(l) + 1}</span><span><b>{placeName(other)}</b>{l.what}</span></a></li> })}</ul></>
  )
  const js = place === 'leaders' ? [] : journeysOf(place)
  return (
    <>
      <div className="info-head"><h2>{placeName(place)}</h2><Close /></div>
      <p><Words text={place === 'leaders' ? 'They read the reports and run the company. They also sign payments, by amount.' : modules[place].does} /></p>
      {place !== 'leaders' && <A to={`module/${place}`} className="btn wide open big-btn">Open {placeName(place)}</A>}
      {list('Gets from', shown.filter(l => l.to === place))}
      {list('Gives to', shown.filter(l => l.from === place))}
      {js.length > 0 && <><h3>Follow the money through it</h3><div className="chips">{js.map(j => <a key={j.id} className="chip pickable" href={href(`journey/${j.id}`)}>{j.title}</a>)}</div></>}
    </>
  )
}
function LinkPanel({ link, place }: { link: Link; place: Place }) {
  const other = link.from === place ? link.to : link.from
  return (
    <>
      <div className="info-head"><h2>{placeName(link.from)} <span className="to">→</span> {placeName(link.to)}</h2><Close to={`map/${place}`} /></div>
      <h3>What passes</h3><p><Words text={link.what} /></p>
      <h3>Example <Sample /></h3><p><Words text={link.example} /></p>
      {[other, place].filter(p => p !== 'leaders').map((p, i) => <A key={p} to={`module/${p}`} className={`btn wide big-btn${i ? '' : ' open'}`}>Open {placeName(p)}</A>)}
      <A to={`map/${place}`} className="btn wide big-btn">‹ All connections of {placeName(place)}</A>
    </>
  )
}
function Shares({ list }: { list: Share[] }) {
  return <ul className="shares">{list.map(x => <li key={x.name}><a href={href(x.to)} data-share={x.name}><span><b>{x.name}</b><span className="sub">{x.note}</span></span><b className="amount">{money(x.amount)}</b></a></li>)}</ul>
}
function CashPanel({ cash }: { cash: 'in' | 'out' | 'bank' }) {
  const title = { in: 'Where the money came from', out: 'Where the money went', bank: 'What is in the bank' }[cash]
  return (
    <>
      <div className="info-head"><h2>{title}</h2><Close /></div>
      <p><Sample /> In rupees, for the sample month.</p>
      {cash === 'bank' ? (
        <>
          <ul className="shares"><li><a href={href('cash/in')}><b>Cash in</b><b className="amount">{money(IN)}</b></a></li><li><a href={href('cash/out')}><b>Less cash out</b><b className="amount">− {money(OUT)}</b></a></li></ul>
          <p className="share-total"><span>Left in the bank</span><b>{money(IN - OUT)}</b></p>
          <p className="sub">The bank started the sample month at zero.</p>
          <A to="part/treasury/bank-accounts" className="btn wide big-btn open">Open Bank accounts</A>
        </>
      ) : (
        <>
          <Shares list={cash === 'in' ? cashIn : cashOut} />
          <p className="share-total"><span>Total</span><b>{money(cash === 'in' ? IN : OUT)}</b></p>
          <p className="sub">{cash === 'in' ? 'Money in is not always income. Only the customer paid for work.' : 'Money out is not always an expense. The petty cash box and the loan are not.'}</p>
        </>
      )}
    </>
  )
}
function JourneyList() {
  return (
    <>
      <div className="info-head"><h2>Follow the money</h2><Close /></div>
      <p>Choose a journey. Each one moves through the map, step by step.</p>
      <ul className="shares journeys">{journeys.map(j => <li key={j.id}><a href={href(`journey/${j.id}`)} data-journey={j.id}><span><b>{j.title}</b><span className="sub">{j.short}</span></span><span className="sub">{j.steps.length} steps</span></a></li>)}</ul>
    </>
  )
}
function JourneyPanel({ journey, at }: { journey: Journey; at: number }) {
  const step = journey.steps[at], t = step.txn ? txns[step.txn - 1] : null, last = at === journey.steps.length - 1
  const where = linkById[step.at] ? `${placeName(linkById[step.at].from)} → ${placeName(linkById[step.at].to)}` : `Inside ${placeName(step.at as Place)}`
  const moved = t && journey.steps[at - 1]?.txn !== step.txn ? t.after - t.before : 0
  const side = (k: 'debit' | 'credit') => <div className="mini-side"><h4><Words text={k === 'debit' ? 'DEBIT' : 'CREDIT'} /></h4>{t![k].map(l => <p key={l.head}><button type="button" className="link" onClick={() => toHead(l.head)}>{l.head}</button><b>{money(l.amount)}</b></p>)}</div>
  return (
    <div className="journey" data-journey={journey.id} data-step={at + 1}>
      <div className="info-head"><div><p className="sub">{journey.title}: step {at + 1} of {journey.steps.length}</p><h2>{step.title}</h2></div><Close to="journeys" /></div>
      <p className="where-now">{where}</p>
      <p><Words text={step.text} /></p>
      <div className="facts"><p><span>Record</span><b>{step.record}</b></p><p><span>Status</span><b className="chip">{step.status}</b></p></div>
      {t ? <div className="mini" data-txn={t.no}><div className="mini-two">{side('debit')}{side('credit')}</div><p className="mini-equal">✓ Both sides are {money(total(t.debit))}</p></div> : <p className="nothing">No debit or credit at this step.</p>}
      <p className="bank-now"><span>Vayron's bank</span><span>{moved !== 0 && <i className={moved > 0 ? 'in' : 'out'}>{moved > 0 ? '+' : '−'} {money(Math.abs(moved))}</i>}<b data-bank>{money(bankAfter(step.bank))}</b></span></p>
      <div className="journey-nav">
        {at ? <A to={`journey/${journey.id}/${at}`} className="btn wide">‹ Back</A> : <A to="journeys" className="btn wide">‹ Journeys</A>}
        {last ? <A to="journeys" className="btn wide open">Another journey</A> : <A to={`journey/${journey.id}/${at + 2}`} className="btn wide open">Next ›</A>}
      </div>
    </div>
  )
}

// ---- the page

const mainLinks = links.filter(l => l.main)
export function MapPage({ route }: { route: Extract<Route, { page: 'map' | 'journeys' | 'journey' }> }) {
  const place = route.page === 'map' ? route.place : undefined, link = route.page === 'map' ? route.link : undefined, cash = route.page === 'map' ? route.cash : undefined
  const journey = route.page === 'journey' ? journeyById[route.id] : null
  // The numbers follow the list in the panel: first what it gets, then what it gives.
  const shown = useMemo(() => {
    if (journey) return [...new Set(journey.steps.map(s => s.at))].filter(x => linkById[x]).map(x => linkById[x])
    if (place) { const all = linksOf(place); return [...all.filter(l => l.to === place), ...all.filter(l => l.from === place)] }
    return mainLinks
  }, [journey, place])
  const step = route.page === 'journey' ? route.step : 0
  useEffect(() => {
    // Left and Right move through a journey, as in slides.
    if (!journey) return
    const key = (ev: KeyboardEvent) => {
      if (ev.key === 'ArrowRight' && step < journey.steps.length - 1) go(`journey/${journey.id}/${step + 2}`)
      else if (ev.key === 'ArrowLeft' && step) go(`journey/${journey.id}/${step}`)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [journey, step])
  // On a phone the panel covers the lower half, so bring the chosen module into the free half.
  const ends = link ? linkById[link] : journey ? linkById[journey.steps[step].at] : undefined
  const focus = ends ? (phone.at[ends.from][1] < phone.at[ends.to][1] ? ends.from : ends.to) : journey ? journey.steps[step].at : place
  useEffect(() => {
    if (!small.matches) return
    document.querySelector('.panel-side')?.scrollTo(0, 0)
    if (!focus) { document.querySelector('.page')?.scrollTo(0, 0); return }
    const node = document.querySelector(`[data-node="${focus}"]`), box = document.querySelector('.page')
    if (node && box) box.scrollTop += node.getBoundingClientRect().top - box.getBoundingClientRect().top - 40
  }, [focus, route])
  const sheet = !!(place || link || cash || route.page !== 'map')
  const tile = (key: 'in' | 'out' | 'bank', label: string, n: number) => <a className={`total t-${key}${cash === key ? ' current' : ''}`} href={href(`cash/${key}`)} data-cash={key}><span>{label}</span><b>{money(n)}</b></a>
  return (
    <div className={`map-page${sheet ? ' has-sheet' : ''}`}>
      <div className="map-left">
        <div className="totals-row" role="group" aria-label="The sample month">
          {tile('in', 'Cash in', IN)}{tile('out', 'Cash out', OUT)}{tile('bank', 'Left in the bank', IN - OUT)}
          <Sample />
        </div>
        <MapDrawing shown={shown} place={place} link={link} step={journey ? { journey, at: step } : undefined} onPlace={p => go(place === p && !link ? (p === 'leaders' ? '' : `module/${p as ModuleId}`) : `map/${p}`)} />
      </div>
      <aside className={`panel-side${sheet ? ' sheet' : ''}`} aria-live="polite">
        {journey ? <JourneyPanel journey={journey} at={step} /> : route.page === 'journeys' ? <JourneyList /> : link ? <LinkPanel link={linkById[link]} place={place!} /> : place ? <PlacePanel place={place} shown={shown} /> : cash ? <CashPanel cash={cash} /> : <Start />}
      </aside>
    </div>
  )
}

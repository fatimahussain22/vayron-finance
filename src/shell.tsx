// The frame around everything: the top bar, the page for the address, and the two pop-ups (both sides of a transaction, and a finance word).
// The tour is behind a small link. It is loaded only when it is opened, and it is not in the offline file.
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { A, Logo, toHead } from './bits'
import { MapPage } from './map-page'
import { href, read, UiContext, useHash, type Route, type Ui } from './nav'
import { HeadsPage, ModulePage, PartPage, WordsPage, wordDoor } from './pages'
import { partOf } from './parts'
import { TxnPanel } from './sides'
import type { FinanceWord } from './words'

const Tour = import.meta.env.VITE_OFFLINE ? null : lazy(() => import('./App'))
const old = new URLSearchParams(location.search)
if (Tour && !location.hash && ['at', 'record', 'tour'].some(k => old.has(k))) location.replace(`${location.pathname}${location.search}#/tour`)

function Page({ route }: { route: Route }) {
  if (route.page === 'map' || route.page === 'journeys' || route.page === 'journey') return <MapPage route={route} />
  if (route.page === 'module') return <ModulePage key={route.id} id={route.id} />
  if (route.page === 'part') return <PartPage key={`${route.id}/${route.part}`} id={route.id} part={partOf(route.id, route.part)!} />
  if (route.page === 'heads') return <HeadsPage key={route.filter} head={route.head} filter={route.filter} />
  if (route.page === 'words') return <WordsPage word={route.word} />
  return <div className="page-body lost"><h2>This page does not exist</h2><p><A to="" className="btn wide open">Open the modules</A></p></div>
}

function WordBox({ word, close }: { word: FinanceWord; close: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current?.querySelector('button')?.focus() }, [])
  return (
    <div className="shade word-shade" onClick={close}>
      <div className="word-box" ref={box} role="dialog" aria-modal="true" aria-label={word.name} data-word-box={word.id} onClick={ev => ev.stopPropagation()}>
        <div className="info-head"><h3>{word.name}</h3><button type="button" className="icon-btn" onClick={close} aria-label="Close" title="Close">✕</button></div>
        <p>{word.meaning}</p>
        <div className="row">{word.to && <A to={word.to} className="btn wide open">{wordDoor(word.to)}</A>}<A to={`words/${word.id}`} className="btn wide">All finance words</A></div>
      </div>
    </div>
  )
}

const places = new Map<string, number>() // how far each page was scrolled, for Back
let clicked = false
export default function Shell() {
  const hash = useHash(), route = useMemo(() => read(hash), [hash]), onTour = route.page === 'tour'
  const [toured, setToured] = useState(onTour)
  const [txn, setTxn] = useState<{ ids: number[]; at: number } | null>(null)
  const [word, setWord] = useState<FinanceWord | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  if (onTour && !toured) setToured(true)
  const ui: Ui = useMemo(() => ({ txn: (ids, at = 0) => setTxn({ ids, at }), word: setWord }), [])
  const go = useCallback((at: number) => setTxn(t => t && { ...t, at }), [])

  useEffect(() => {
    const mark = () => { clicked = true; setTimeout(() => { clicked = false }, 400) }
    window.addEventListener('click', mark, true)
    return () => window.removeEventListener('click', mark, true)
  }, [])
  // A new page starts at its top. Back returns to the same place. Another head, or another step on the map, does not move the page.
  const key = route.page === 'module' ? route.id : route.page === 'part' ? `${route.id}/${route.part}` : route.page === 'journeys' || route.page === 'journey' ? 'map' : route.page
  const placed = (route.page === 'words' && route.word) || (key === 'map' && hash.length > 2 && innerWidth <= 760) // these pages find their own place
  useEffect(() => { if (!placed) scroller.current?.scrollTo(0, clicked ? 0 : places.get(key) ?? 0) }, [key])
  useEffect(() => { setTxn(null); setWord(null) }, [hash])
  useEffect(() => {
    if (onTour) return
    const esc = (ev: KeyboardEvent) => { if (ev.key === 'Escape') { if (word) setWord(null); else setTxn(null) } }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [word, onTour])

  const tab = (to: string, label: string, short: string, on: boolean) => <a href={href(to)} className={on ? 'here' : ''} aria-current={on ? 'page' : undefined} aria-label={label}><span className="long">{label}</span><span className="short">{short}</span></a>
  return (
    <>
      {Tour && toured && <div className="tour-layer" inert={!onTour}><Suspense fallback={<p className="loading">Opening the tour…</p>}><Tour active={onTour} /></Suspense></div>}
      {!onTour && (
        <UiContext.Provider value={ui}>
          <div className="site">
            <header className="site-top">
              <a className="site-name" href={href('')}><Logo className="site-logo" /><span>How Our Money Flows</span></a>
              <nav aria-label="Main">
                {tab('', 'Modules', 'Modules', route.page === 'map' || route.page === 'module' || route.page === 'part')}
                {tab('journeys', 'Follow the money', 'Money', route.page === 'journeys' || route.page === 'journey')}
                {tab('heads', 'All heads', 'Heads', route.page === 'heads')}
                {tab('words', 'Finance words', 'Words', route.page === 'words')}
              </nav>
              {Tour && <A to="tour" className="link tour-link"><span className="long">Watch the tour</span><span className="short">Tour</span></A>}
              <span className="design">Proposed design</span>
            </header>
            <div className="page" ref={scroller} onScroll={ev => places.set(key, ev.currentTarget.scrollTop)}><Page route={route} /></div>
            {txn && <TxnPanel ids={txn.ids} at={txn.at} go={go} close={() => setTxn(null)} toHead={toHead} />}
            {word && <WordBox word={word} close={() => setWord(null)} />}
          </div>
        </UiContext.Provider>
      )}
    </>
  )
}

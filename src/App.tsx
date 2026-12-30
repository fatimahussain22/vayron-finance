import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Bank, Customers, Employees } from './art'
import { Logo } from './bits'
import { ChapterPanel } from './chapter-panel'
import { clock } from './clock'
import { chapterTxns, connections, moduleName, type ModuleId } from './data'
import { info, topicOf, topics } from './info'
import { go } from './nav'
import { player, speeds, usePlayer } from './player'
import Scene from './scene'
import { chapters } from './explore'
import { presentationTitle } from './script'
import { TxnPanel } from './sides'
import { panBy, setStage, zoomBy } from './stage'

/** The detail pages are outside the tour: opening one leaves the tour waiting. */
type Open = { page: (path: string) => void; txn: (ids: number[], at?: number) => void }

// ?record makes the video: the recorder moves time frame by frame, and no buttons are shown.
const recording = new URLSearchParams(location.search).has('record')
let recordStarted = false
if (recording) {
  clock.manual = true
  Object.assign(window, { __step: (ms: number) => clock.step(ms), __ended: () => player.view.ended })
}

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const icon = {
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" />,
  pause: <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />,
  prev: <path d="M6 5h2.5v14H6zM19 5.5v13L9.5 12z" fill="currentColor" />,
  next: <path d="M15.5 5H18v14h-2.5zM5 5.5v13l9.5-6.5z" fill="currentColor" />,
  list: <path d="M4 6h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zm-4 5h2v2H4zm4 0h12v2H8z" fill="currentColor" />,
  sound: <path d="M4 9.5h4L13 5v14l-5-4.5H4zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" {...line} />,
  muted: <path d="M4 9.5h4L13 5v14l-5-4.5H4zM16.5 9.5l5 5m0-5l-5 5" {...line} />,
  cc: <path d="M3.5 6.5h17v11h-17zM10.5 10.2a2.4 2.4 0 1 0 0 3.6M16.5 10.2a2.4 2.4 0 1 0 0 3.6" {...line} />,
  full: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" {...line} />,
  exitFull: <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" {...line} />,
  home: <path d="M4 11l8-7 8 7M6.5 9.5V20h11V9.5" {...line} />,
  grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" {...line} />,
  plus: <path d="M12 5v14M5 12h14" {...line} strokeWidth={2.8} />,
  minus: <path d="M5 12h14" {...line} strokeWidth={2.8} />,
  close: <path d="M6 6l12 12M18 6L6 18" {...line} strokeWidth={2.6} />,
}
const Icon = ({ children, size = 26 }: { children: ReactNode; size?: number }) => <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{children}</svg>
function Button({ label, onClick, children, pressed, wide, className = '' }: { label: string; onClick: () => void; children: ReactNode; pressed?: boolean; wide?: boolean; className?: string }) {
  return <button type="button" className={`btn${wide ? ' wide' : ''} ${className}`} onClick={onClick} aria-label={label} title={label} aria-pressed={pressed}>{children}</button>
}

function useFullscreen() {
  const [full, setFull] = useState(false)
  useEffect(() => {
    const update = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])
  const toggle = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else document.documentElement.requestFullscreen().catch(() => {})
  }
  return [full, toggle] as const
}

const Topic = ({ id, onPlay, open }: { id: string; onPlay: (no: number) => void; open: Open }) => {
  const t = topics.find(x => x.id === id)!, sample = chapterTxns[id]
  return (
    <>
    <button type="button" className="topic" onClick={() => onPlay(t.no)}>
      <span className="num">{t.id}</span>
      <span className="topic-title">{t.title}</span>
    </button>
    {sample && <button type="button" className="link txn-link" onClick={() => open.txn(sample)}>See {sample.length === 1 ? 'its transaction' : `its ${sample.length} transactions`}</button>}
    </>
  )
}

export default function App({ active }: { active: boolean }) {
  const view = usePlayer()
  const stage = useRef<HTMLDivElement>(null)
  const [menu, setMenu] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const [slim, setSlim] = useState(false) // for a wide picture, such as the trial balance
  const [left, setLeft] = useState(false) // the words open on the side away from the clicked picture
  const [full, toggleFull] = useFullscreen()
  const drag = useRef({ on: false, moved: false, x: 0, y: 0 })
  const { screen, list } = view
  const [txn, setTxn] = useState<{ ids: number[]; at: number } | null>(null)
  const over = useRef({ away: false, txn: false, panel: false })
  over.current = { away: !active, txn: !!txn, panel: picked === 'panel' }
  const hold = () => { if (player.view.screen === 'play' && !player.view.paused && !player.view.ended) player.pause() }
  const open: Open = {
    page: path => { hold(); setMenu(false); setPicked(null); setTxn(null); go(path) },
    txn: (ids, at = 0) => { hold(); setPicked(null); setTxn({ ids, at }) },
  }
  const leave = (next: () => void) => () => { setTxn(null); next() }
  useEffect(() => { if (!active) hold() }, [active])
  const isTour = player.isTour, onMap = player.onMap

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const update = () => setStage(el.clientWidth, el.clientHeight)
    const observer = new ResizeObserver(update)
    observer.observe(el)
    update()
    const wheel = (e: WheelEvent) => {
      if (!player.onMap || (e.target as Element).closest('.info, .menu')) return
      e.preventDefault()
      const r = el.getBoundingClientRect()
      if (player.view.layer === 2) zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => { observer.disconnect(); el.removeEventListener('wheel', wheel) }
  }, [])

  // For checking a moment on screen: ?at=2.3 is chapter 2 after sentence 3; ?at=layer1 and ?at=layer2 open Explore.
  useEffect(() => {
    if (recording) {
      if (!recordStarted) player.playTour()
      recordStarted = true
      return
    }
    Object.assign(window, { __txn: (no: number) => setTxn({ ids: [no], at: 0 }), __preview: (no: number, sentence: number) => player.preview(no, sentence) }) // for tools/check.mjs
    const at = new URLSearchParams(location.search).get('at')
    if (at === 'layer1') return player.openExplore()
    if (at === 'layer2') return player.explore(2)
    const [c, s] = (at ?? '').split('.').map(Number)
    if (c) player.preview(c, s || 1)
  }, [])

  useEffect(() => { setMenu(false); setPicked(null) }, [screen, list, view.layer])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (over.current.away || e.ctrlKey || e.metaKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === 'escape') {
        if (over.current.panel) setPicked(null)
        else if (over.current.txn) setTxn(null)
        else { setMenu(false); setPicked(null) }
        return
      }
      if (over.current.txn) return // the tour's keys rest while a transaction is open
      if (key === 'f') toggleFull()
      else if (player.onMap && (key === '+' || key === '=')) player.zoom(1)
      else if (player.onMap && key === '-') player.zoom(-1)
      else if (player.view.screen !== 'play') return
      else if (key === ' ' || key === 'k') player.toggle()
      else if (key === 'arrowright') player.next()
      else if (key === 'arrowleft') player.prev()
      else if (key === 'm') player.toggleMute()
      else if (key === 'c') player.toggleCaptions()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // The words of a picture stop when they close, and close when the tour plays on.
  useEffect(() => { player.stopAbout() }, [picked])
  useEffect(() => { if (!view.paused && !view.ended) setPicked(null) }, [view.paused, view.ended])

  const pick = (id: string) => {
    if (id !== 'panel' && drag.current.moved) return
    if (player.view.screen === 'play' && !player.view.paused && !player.view.ended) player.pause()
    setMenu(false)
    const part = stage.current?.querySelector(`[data-id="${id}"] .hit`)?.getBoundingClientRect(), all = stage.current?.getBoundingClientRect()
    setSlim(!!part && !!all && part.width > 500 && all.right - part.right < 470)
    setLeft(id === 'panel' || (!!part && !!all && part.left + part.width / 2 > all.left + all.width * 0.55))
    setPicked(id)
  }
  const playing = screen === 'play' && !view.paused && !view.ended
  const chapter = chapters[list[view.seg]]
  const where = screen !== 'play' ? '' : view.ended && isTour ? 'The full map' : isTour ? `Chapter ${view.seg + 1} of ${list.length} · ${chapter.title}` : chapter.title
  const showCaptions = screen === 'play' && view.captions && !(view.ended && isTour)
  const topic = picked ? topicOf(picked) : undefined, entry = topic ? info[topic] : null, link = picked ? connections[picked] : null

  const words = entry && topic && (
    <div className={`info${left ? ' left' : ''}${slim ? ' slim' : ''}`} role="dialog" aria-label={entry.name} onClick={e => e.stopPropagation()}>
      <div className="info-head">
        <h3>{entry.name}</h3>
        <button type="button" className="icon-btn" onClick={() => setPicked(null)} aria-label="Close" title="Close"><Icon size={22}>{icon.close}</Icon></button>
      </div>
      <p>{entry.text}</p>
      <div className="row">
      <button type="button" className="btn wide info-play" onClick={() => (view.about ? player.stopAbout() : player.playAbout(topic))}><Icon>{view.about ? icon.pause : icon.sound}</Icon><span>{view.about ? 'Stop voice' : 'Play voice'}</span></button>
      {topic in moduleName && <button type="button" className="btn wide open" onClick={() => open.page(`module/${topic}`)}>Open full page</button>}
      {topic === 'vayron' && <button type="button" className="btn wide open" onClick={() => player.explore(2)}>Open Vayron</button>}
      </div>
      {onMap && entry.opens && <div className="opens"><h4>Opens</h4>{entry.opens.map(id => <Topic key={id} id={id} open={open} onPlay={no => player.playChapter(no)} />)}</div>}
    </div>
  )

  return (
    <div className={`app${showCaptions ? '' : ' no-captions'}${screen === 'start' || recording ? ' no-controls' : ''}`}>
      <header className="top">
        <div className="brand">
          {screen !== 'start' && !recording && <Button label="Back to the start screen" onClick={leave(() => player.home())} className="small"><Icon size={22}>{icon.home}</Icon></Button>}
          {screen === 'start' || recording ? <h1>{presentationTitle}</h1> : (
            <nav className="path" aria-label="Where you are">
              <button type="button" className={view.layer === 1 ? 'here' : ''} onClick={leave(() => player.explore(1))}>Crescent Care</button>
              {view.layer !== 1 && <><span aria-hidden="true">›</span><button type="button" className={view.layer === 3 ? '' : 'here'} onClick={leave(() => player.explore(2))}>Vayron</button></>}
              {view.layer === 3 && chapter.module && <><span aria-hidden="true">›</span><button type="button" className="here" title={`Open the ${moduleName[chapter.module]} page`} onClick={() => open.page(`module/${chapter.module}`)}>{moduleName[chapter.module]}</button></>}
            </nav>
          )}
        </div>
        <div className="where" aria-live="polite">{where}</div>
        {!recording && <button type="button" className="btn small to-modules" onClick={() => open.page('')} aria-label="Back to the modules">‹ Modules</button>}
        <span className="design">Proposed design</span>
      </header>

      <main
        className={`stage${onMap ? ' map' : ''}`} ref={stage} onClick={() => { if (!drag.current.moved) { setPicked(null); setMenu(false) } }}
        onPointerDown={e => { drag.current = { on: onMap && view.layer === 2 && !(e.target as Element).closest('.info, .menu'), moved: false, x: e.clientX, y: e.clientY } }}
        onPointerMove={e => {
          const d = drag.current
          if (!d.on || !e.buttons) return
          if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return
          d.moved = true
          panBy(e.clientX - d.x, e.clientY - d.y)
          d.x = e.clientX; d.y = e.clientY
        }}
      >
        <Scene onPick={pick} picked={picked} arrows={onMap && view.layer === 2} />

        {screen === 'play' && view.layer === 3 && <ChapterPanel chapter={chapter.id ?? String(chapter.no)} toHead={head => open.page(`heads/${head}`)} hold={hold} about={() => pick('panel')} />}

        {screen === 'start' && (
          <div className="cover">
            <svg viewBox="-330 -125 660 190" className="cover-art" aria-hidden="true">
              <g transform="translate(-220 0)"><Customers /></g>
              <g transform="translate(0 0)"><Bank /></g>
              <g transform="translate(220 0)"><Employees /></g>
              <path d="M-122 -10 H-96" stroke="#2a8a57" strokeWidth={6} strokeLinecap="round" /><path d="M-100 -20 L-82 -10 L-100 0 Z" fill="#2a8a57" />
              <path d="M92 -10 H118" stroke="#dc7a1e" strokeWidth={6} strokeLinecap="round" /><path d="M114 -20 L132 -10 L114 0 Z" fill="#dc7a1e" />
            </svg>
            <Logo className="cover-logo" />
            <h2>How Our Money Flows</h2>
            <p className="lead">How money comes in, moves through and goes out. A proposed design, not a working system.</p>
            <div className="choices">
              <button type="button" className="choice primary" onClick={() => player.playTour()}>
                <Icon size={34}>{icon.play}</Icon><span className="choice-title">Play full tour</span><span className="choice-text">The main story from start to end, with voice.</span>
              </button>
              <button type="button" className="choice" onClick={() => player.openExplore()}>
                <Icon size={34}>{icon.grid}</Icon><span className="choice-title">Explore</span><span className="choice-text">Open Vayron and click any picture.</span>
              </button>
            </div>
            <div className="more">
              <Button label="All modules" wide onClick={() => open.page('')}>All modules</Button>
              <Button label="All heads" wide onClick={() => open.page('heads')}>All heads</Button>
            </div>
          </div>
        )}

        {menu && screen !== 'start' && (
          <div className="menu" role="dialog" aria-label="Chapters" onClick={e => e.stopPropagation()}>
            {screen === 'play' && isTour ? (
              <>
                <h3>Chapters</h3>
                {list.map((c, i) => (
                  <button type="button" key={c} className={`topic${!view.ended && i === view.seg ? ' current' : ''}`} onClick={() => { setMenu(false); player.seek(i) }}>
                    <span className="num">{i + 1}</span><span className="topic-title">{chapters[c].title}</span>
                  </button>
                ))}
              </>
            ) : (
              <>
                <h3>All chapters</h3>
                {topics.map(t => <Topic key={t.id} id={t.id} open={open} onPlay={no => { setMenu(false); player.playChapter(no) }} />)}
              </>
            )}
          </div>
        )}

        {!txn && words}

        {link && (
          <div className="info" role="dialog" aria-label={`${link.from} to ${link.to}`} onClick={e => e.stopPropagation()}>
            <div className="info-head">
              <h3>{link.from} → {link.to}</h3>
              <button type="button" className="icon-btn" onClick={() => setPicked(null)} aria-label="Close" title="Close"><Icon size={22}>{icon.close}</Icon></button>
            </div>
            <p><b>What passes:</b> {link.what}</p>
            <p><b>Why:</b> {link.why}</p>
            <div className="row">{[link.from, link.to].flatMap(n => (Object.keys(moduleName) as ModuleId[]).filter(id => moduleName[id] === n)).map(id => <button type="button" key={id} className="btn wide" onClick={() => open.page(`module/${id}`)}>Open {moduleName[id]}</button>)}</div>
          </div>
        )}
      </main>

      {showCaptions && <div className="captions" aria-live="polite"><p>{view.caption}</p></div>}

      {screen !== 'start' && !recording && (
        <footer className="controls">
          {screen === 'play' && (
            <div className="group">
              <Button label="Previous chapter (Left arrow)" onClick={() => player.prev()}><Icon>{icon.prev}</Icon></Button>
              <Button label={playing ? 'Pause (Space)' : 'Play (Space)'} onClick={() => player.toggle()} wide className="play"><Icon>{playing ? icon.pause : icon.play}</Icon><span>{playing ? 'Pause' : 'Play'}</span></Button>
              <Button label="Next chapter (Right arrow)" onClick={() => player.next()}><Icon>{icon.next}</Icon></Button>
            </div>
          )}
          {onMap ? <div className="hint-chip">{view.layer === 1 ? 'Click Vayron to open it' : 'Click any picture or arrow'}</div> : (
            <div className="progress" aria-label="Chapters">
              {list.map((c, i) => {
                const fill = view.ended || i < view.seg ? 1 : i > view.seg ? 0 : (view.index + 1) / chapters[c].sentences.length
                return (
                  <button key={c} type="button" className="seg" onClick={() => player.seek(i)} title={chapters[c].title} aria-label={`Go to ${chapters[c].title}`}>
                    <span className="bar"><span style={{ width: `${Math.max(0, fill) * 100}%` }} /></span><span className="seg-label">{isTour ? i + 1 : chapters[c].title}</span>
                  </button>
                )
              })}
            </div>
          )}
          <div className="group">
            {onMap && view.layer === 2 && <><Button label="All modules" wide onClick={() => open.page('')}>All modules</Button><Button label="All heads" wide onClick={() => open.page('heads')}>All heads</Button></>}
            {onMap && <><Button label="Zoom out (-)" onClick={() => player.zoom(-1)}><Icon>{icon.minus}</Icon></Button><Button label="Zoom in (+)" onClick={() => player.zoom(1)}><Icon>{icon.plus}</Icon></Button></>}
            <Button label="Chapter list" onClick={() => { setPicked(null); setMenu(m => !m) }} pressed={menu} wide><Icon>{icon.list}</Icon><span>Chapters</span></Button>
            <Button label="Speed" onClick={() => player.setSpeed(speeds[(speeds.indexOf(view.speed) + 1) % speeds.length])} wide><span className="speed">{view.speed}×</span></Button>
            <Button label={view.muted ? 'Unmute (M)' : 'Mute (M)'} onClick={() => player.toggleMute()} pressed={view.muted}><Icon>{view.muted ? icon.muted : icon.sound}</Icon></Button>
            <Button label={view.captions ? 'Hide captions (C)' : 'Show captions (C)'} onClick={() => player.toggleCaptions()} pressed={view.captions}><Icon>{icon.cc}</Icon></Button>
            <Button label={full ? 'Exit full screen (F)' : 'Full screen (F)'} onClick={toggleFull}><Icon>{full ? icon.exitFull : icon.full}</Icon></Button>
          </div>
        </footer>
      )}

      {txn && <TxnPanel ids={txn.ids} at={txn.at} go={at => setTxn({ ...txn, at })} close={() => { setTxn(null); setPicked(null) }} toHead={head => open.page(`heads/${head}`)} about={() => pick('panel')}>{topic === 'panel' && words}</TxnPanel>}
    </div>
  )
}

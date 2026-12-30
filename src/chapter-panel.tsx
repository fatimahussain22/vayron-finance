// The panel beside the pictures of a tour chapter.
import { useSyncExternalStore } from 'react'
import { chapterTxns, txns } from './data'
import { BothSides } from './sides'
import { DOCK, store, subscribe } from './stage'

/** The same panel beside the pictures of a chapter, filling in with the voice. It shows the newest transaction that has appeared. */
export function ChapterPanel({ chapter, toHead, hold, about }: { about: () => void; chapter: string; toHead: (head: string) => void; hold: () => void }) {
  useSyncExternalStore(subscribe, () => store.version)
  const at = (id: string) => store.p[id] ?? 0
  const no = [...(chapterTxns[chapter] ?? [])].reverse().find(n => at(`txn-${n}`) > 0)
  if (!no) return null
  const id = `txn-${no}`
  // Only the first transaction explains debit and credit one at a time.
  const p = { debit: no === 1 ? at('txn-1-debit') : 1, credit: no === 1 ? at('txn-1-credit') : 1, lines: at(`${id}-lines`), bank: at(`${id}-bank`) }
  return (
    <aside className="both dock" data-txn={no} aria-label={txns[no - 1].title} style={{ width: `calc(${DOCK * 100}% - 20px)`, opacity: at(id) * store.fade }} onClick={ev => ev.stopPropagation()}>
      <BothSides key={no} t={txns[no - 1]} p={p} about={about} onTab={hold} toHead={toHead} />
    </aside>
  )
}

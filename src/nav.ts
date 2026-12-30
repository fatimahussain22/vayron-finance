// Every page has its own address after the #, such as #/module/sales. So links, Back and Forward work, also in the offline file.
import { createContext, useSyncExternalStore } from 'react'
import { headByName, moduleName, type ModuleId } from './data.ts'
import { journeyById, linkById, type Place } from './links.ts'
import { partOf } from './parts.ts'
import { wordById, type FinanceWord } from './words.ts'

export type Route =
  | { page: 'map'; place?: Place; link?: string; cash?: 'in' | 'out' | 'bank' }
  | { page: 'journeys' } | { page: 'journey'; id: string; step: number }
  | { page: 'module'; id: ModuleId } | { page: 'part'; id: ModuleId; part: string }
  | { page: 'heads'; head?: string; filter?: ModuleId } | { page: 'words'; word?: string }
  | { page: 'tour' } | { page: 'lost' }

export const href = (path: string) => `#/${path.split('/').map(encodeURIComponent).join('/')}`
export const go = (path: string) => { location.hash = href(path) }

const isPlace = (x: string): x is Place => x in moduleName || x === 'leaders'
export function read(hash: string): Route {
  let a: string[]
  try { a = hash.replace(/^#?\/?/, '').split('/').map(decodeURIComponent) } catch { return { page: 'lost' } }
  const [kind, x = '', y = ''] = a
  if (!kind) return { page: 'map' }
  if (kind === 'map' && isPlace(x)) return { page: 'map', place: x }
  if (kind === 'link' && linkById[x] && (!y || isPlace(y))) return { page: 'map', link: x, place: (y as Place) || linkById[x].from }
  if (kind === 'cash' && (x === 'in' || x === 'out' || x === 'bank')) return { page: 'map', cash: x }
  if (kind === 'journeys') return { page: 'journeys' }
  if (kind === 'journey' && journeyById[x]) { const n = Number(y || 1); if (n >= 1 && n <= journeyById[x].steps.length) return { page: 'journey', id: x, step: n - 1 } }
  if (kind === 'module' && x in moduleName) return { page: 'module', id: x as ModuleId }
  if (kind === 'part' && x in moduleName && partOf(x as ModuleId, y)) return { page: 'part', id: x as ModuleId, part: y }
  if (kind === 'heads' && (!x || headByName[x])) return { page: 'heads', head: x || undefined }
  if (kind === 'heads-of' && x in moduleName) return { page: 'heads', filter: x as ModuleId }
  if (kind === 'words' && (!x || wordById[x])) return { page: 'words', word: x || undefined }
  if (kind === 'tour' && !import.meta.env.VITE_OFFLINE) return { page: 'tour' }
  return { page: 'lost' }
}
const listen = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }
export const useHash = () => useSyncExternalStore(listen, () => location.hash)

/** What a page can open on top of itself. It is null inside the tour, so the tour's words stay plain. */
export type Ui = { txn: (ids: number[], at?: number) => void; word: (w: FinanceWord) => void }
export const UiContext = createContext<Ui | null>(null)

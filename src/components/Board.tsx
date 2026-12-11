import { useMemo, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import type { Category, SortOrder, Special, SpecialStats } from '../lib/types'
import { isLiveTonight, priceNumber } from '../lib/days'
import SpecialCard from './SpecialCard'

interface BoardProps {
  specials: Special[]
  stats: Record<string, SpecialStats>
  user: User | null
  myConfirmedIds: Set<string>
  myGrabbedIds: Set<string>
  boardCleared: boolean
  /** Every kind of special each place has, by place name. */
  placeCategories: Record<string, Category[]>
  onAdd: () => void
  onConfirm: (special: Special) => void
  onGrab: (special: Special) => void
  onEdit: (special: Special) => void
  onDelete: (special: Special) => void
}

export default function Board({
  specials,
  stats,
  user,
  myConfirmedIds,
  myGrabbedIds,
  boardCleared,
  placeCategories,
  onAdd,
  onConfirm,
  onGrab,
  onEdit,
  onDelete,
}: BoardProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'all' | Category>('all')
  const [tonightOnly, setTonightOnly] = useState(false)
  const [sort, setSort] = useState<SortOrder>('newest')

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = specials.filter((s) => {
      if (category !== 'all' && s.category !== category) return false
      if (tonightOnly && !isLiveTonight(s.days)) return false
      if (s.ends_on && s.ends_on < new Date().toISOString().slice(0, 10)) return false
      if (
        q &&
        !`${s.place} ${s.title} ${s.details}`.toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
    const byStats = (id: string) => stats[id]
    switch (sort) {
      case 'price':
        list = [...list].sort((a, b) => {
          const pa = priceNumber(a.price)
          const pb = priceNumber(b.price)
          const na = Number.isNaN(pa) ? Infinity : pa
          const nb = Number.isNaN(pb) ? Infinity : pb
          return na - nb
        })
        break
      case 'confirmed':
        list = [...list].sort(
          (a, b) => (byStats(b.id)?.confirmations_count ?? 0) - (byStats(a.id)?.confirmations_count ?? 0),
        )
        break
      case 'grabbed':
        list = [...list].sort(
          (a, b) => (byStats(b.id)?.grabs_count ?? 0) - (byStats(a.id)?.grabs_count ?? 0),
        )
        break
      case 'newest':
      default:
        list = [...list].sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
        break
    }
    return list
  }, [specials, stats, search, category, tonightOnly, sort])

  const tonightCount = useMemo(
    () => specials.filter((s) => isLiveTonight(s.days)).length,
    [specials],
  )

  return (
    <div>
      {boardCleared && (
        <div className="banner">
          <h2>🎉 Board cleared!</h2>
          <p>You&apos;ve grabbed every special on the board. Nice work, Mayor.</p>
        </div>
      )}

      <div className="controls">
        <input
          className="search"
          type="search"
          placeholder="Search places, deals…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search specials"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as 'all' | Category)}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          <option value="food">Food</option>
          <option value="drink">Drink</option>
          <option value="dessert">Dessert</option>
          <option value="other">Other</option>
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOrder)}
          aria-label="Sort specials"
        >
          <option value="newest">Newest first</option>
          <option value="price">Price: low to high</option>
          <option value="confirmed">Most confirmed</option>
          <option value="grabbed">Most grabbed</option>
        </select>
        <label className="checkline">
          <input
            type="checkbox"
            checked={tonightOnly}
            onChange={(e) => setTonightOnly(e.target.checked)}
          />
          Tonight only ({tonightCount})
        </label>
        <button className="btn" type="button" onClick={onAdd}>
          + Add New Special
        </button>
      </div>

      {!user && (
        <div className="notice">
          You&apos;re browsing as a guest — sign in to list a special, confirm
          one is still live, or log a visit.
        </div>
      )}

      {visible.length === 0 ? (
        <div className="empty">
          <h2 className="chalk" style={{ margin: '0 0 0.5rem' }}>
            Nothing on the board matches
          </h2>
          <p style={{ margin: 0 }}>
            Try clearing a filter — or add the first special yourself.
          </p>
        </div>
      ) : (
        <div className="grid">
          {visible.map((s) => (
            <SpecialCard
              key={s.id}
              special={s}
              stats={stats[s.id]}
              tonight={isLiveTonight(s.days)}
              user={user}
              myConfirmed={myConfirmedIds.has(s.id)}
              grabbedByMe={myGrabbedIds.has(s.id)}
              placeCategories={placeCategories[s.place] ?? [s.category]}
              onConfirm={onConfirm}
              onGrab={onGrab}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

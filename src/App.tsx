import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { isConfigured, supabase } from './lib/supabase'
import type {
  Category,
  Confirmation,
  Special,
  SpecialInput,
  SpecialStats,
  Visit,
  VisitInput,
} from './lib/types'
import AuthPanel from './components/AuthPanel'
import Board from './components/Board'
import Diary from './components/Diary'
import GrabModal from './components/GrabModal'
import InstallCard from './components/InstallCard'
import ReviewQueue from './components/ReviewQueue'
import SpecialCard from './components/SpecialCard'
import SpecialForm from './components/SpecialForm'
import TitleBadge from './components/TitleBadge'
import TitlesPanel from './components/TitlesPanel'
import { isAdminUser } from './lib/admin'
import { findBlockedWord } from './lib/profanity'
import { CATEGORIES } from './lib/types'
import { GRABBING_LADDER, LISTING_LADDER, titleProgress } from './lib/titles'

type Tab = 'board' | 'log' | 'titles'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [specials, setSpecials] = useState<Special[]>([])
  const [stats, setStats] = useState<Record<string, SpecialStats>>({})
  const [myConfirmations, setMyConfirmations] = useState<Confirmation[]>([])
  const [myVisits, setMyVisits] = useState<Visit[]>([])
  const [tab, setTab] = useState<Tab>('board')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [installDismissed, setInstallDismissed] = useState(
    () => localStorage.getItem('feast-fizz-install-dismissed') === '1',
  )

  // Modals: 'auth' | 'add' | 'edit' | 'grab' | null
  const [authOpen, setAuthOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Special | null>(null)
  const [grabbing, setGrabbing] = useState<Special | null>(null)

  const user: User | null = session?.user ?? null

  /** Only the admin sees pending/rejected listings from other people. */
  const isAdmin = isAdminUser(user)

  /** The public board: approved listings only. */
  const approvedSpecials = useMemo(
    () => specials.filter((s) => s.status === 'approved'),
    [specials],
  )
  const pendingSpecials = useMemo(
    () => specials.filter((s) => s.status === 'pending'),
    [specials],
  )
  const rejectedSpecials = useMemo(
    () => specials.filter((s) => s.status === 'rejected'),
    [specials],
  )
  /** My own listings that are not live yet (shown back to me, nobody else). */
  const myUnreviewed = useMemo(
    () =>
      user
        ? specials.filter((s) => s.created_by === user.id && s.status !== 'approved')
        : [],
    [specials, user],
  )

  /**
   * Every kind of special each place has, by place name — so a card shows a
   * food icon, a drink icon, or both when the place has both kinds.
   */
  const placeCategories = useMemo(() => {
    const map: Record<string, Category[]> = {}
    for (const s of specials) {
      const list = map[s.place] ?? (map[s.place] = [])
      if (!list.includes(s.category)) list.push(s.category)
    }
    for (const list of Object.values(map)) {
      list.sort((a, b) => CATEGORIES.indexOf(a) - CATEGORIES.indexOf(b))
    }
    return map
  }, [specials])

  const loadAll = useCallback(async (currentUser: User | null) => {
    const { data: specialsData, error: specialsError } = await supabase
      .from('specials')
      .select('*')
      .order('created_at', { ascending: false })
    if (specialsError) throw specialsError
    setSpecials((specialsData ?? []) as Special[])

    const { data: statsData, error: statsError } = await supabase
      .from('special_stats')
      .select('*')
    if (statsError) throw statsError
    const byId: Record<string, SpecialStats> = {}
    for (const row of (statsData ?? []) as SpecialStats[]) byId[row.special_id] = row
    setStats(byId)

    if (currentUser) {
      const { data: confData, error: confError } = await supabase
        .from('confirmations')
        .select('*')
        .eq('user_id', currentUser.id)
      if (confError) throw confError
      setMyConfirmations((confData ?? []) as Confirmation[])

      const { data: visitData, error: visitError } = await supabase
        .from('visits')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('visited_on', { ascending: false })
        .order('created_at', { ascending: false })
      if (visitError) throw visitError
      setMyVisits((visitData ?? []) as Visit[])
    } else {
      setMyConfirmations([])
      setMyVisits([])
    }
  }, [])

  useEffect(() => {
    if (!isConfigured) {
      setLoading(false)
      return
    }
    let cancelled = false
    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return
      setSession(data.session)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
    })
    return () => {
      cancelled = true
      listener.subscription.unsubscribe()
    }
  }, [])

  // Reload data whenever the signed-in user changes.
  useEffect(() => {
    if (!isConfigured) return
    setLoading(true)
    setError(null)
    loadAll(user)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Could not load the board.')
      })
      .finally(() => setLoading(false))
  }, [loadAll, user?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const myConfirmedIds = useMemo(
    () => new Set(myConfirmations.map((c) => c.special_id)),
    [myConfirmations],
  )
  const myGrabbedIds = useMemo(
    () => new Set(myVisits.map((v) => v.special_id)),
    [myVisits],
  )

  const boardCleared = useMemo(
    () =>
      Boolean(user) &&
      approvedSpecials.length > 0 &&
      approvedSpecials.every((s) => myGrabbedIds.has(s.id)),
    [user, approvedSpecials, myGrabbedIds],
  )

  const listedCount = useMemo(
    () =>
      user
        ? specials.filter((s) => s.created_by === user.id && s.status === 'approved')
            .length
        : 0,
    [user, specials],
  )
  const spotsVisited = useMemo(
    () => new Set(myVisits.map((v) => v.special_id)).size,
    [myVisits],
  )

  // Current title on each track — shown as a badge next to the username.
  const listingProgress = useMemo(
    () => titleProgress(LISTING_LADDER, listedCount),
    [listedCount],
  )
  const grabbingProgress = useMemo(
    () => titleProgress(GRABBING_LADDER, myVisits.length),
    [myVisits.length],
  )

  function requireAuth(): boolean {
    if (user) return true
    setAuthOpen(true)
    return false
  }

  async function handleAdd(input: SpecialInput) {
    if (!user) return
    const blocked = findBlockedWord(`${input.place} ${input.title} ${input.details}`)
    if (blocked) {
      throw new Error(
        `That listing looks like it contains a word we don't allow ("${blocked}") — please clean it up and try again.`,
      )
    }
    // Admin listings go live right away; everyone else waits for review.
    const { error } = await supabase.from('specials').insert({
      ...input,
      created_by: user.id,
      status: isAdmin ? 'approved' : 'pending',
    })
    if (error) throw error
    setFormOpen(false)
    if (!isAdmin) {
      setNotice(
        'Thanks — your special is waiting for review and will show up on the board once it’s approved.',
      )
    }
    await loadAll(user)
  }

  async function handleEdit(input: SpecialInput) {
    if (!user || !editing) return
    const blocked = findBlockedWord(`${input.place} ${input.title} ${input.details}`)
    if (blocked) {
      throw new Error(
        `That listing looks like it contains a word we don't allow ("${blocked}") — please clean it up and try again.`,
      )
    }
    // Editing a rejected listing sends it back for review.
    const { error } = await supabase
      .from('specials')
      .update({
        ...input,
        updated_at: new Date().toISOString(),
        ...(editing.status === 'rejected' ? { status: 'pending' } : {}),
      })
      .eq('id', editing.id)
    if (error) throw error
    const wasRejected = editing.status === 'rejected'
    setEditing(null)
    setFormOpen(false)
    if (wasRejected) {
      setNotice('Sent back for review — it will show up once it’s approved.')
    }
    await loadAll(user)
  }

  /** Admin only: approve a waiting listing (goes live) or reject it. */
  async function handleReview(special: Special, status: 'approved' | 'rejected') {
    if (!user || !isAdmin) return
    const { error } = await supabase
      .from('specials')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', special.id)
    if (error) {
      setError(error.message)
      return
    }
    await loadAll(user)
  }

  async function handleDelete(special: Special) {
    if (!user) return
    const { error } = await supabase.from('specials').delete().eq('id', special.id)
    if (error) {
      setError(error.message)
      return
    }
    await loadAll(user)
  }

  async function handleConfirm(special: Special) {
    if (!requireAuth() || !user) return
    if (myConfirmedIds.has(special.id)) {
      const { error } = await supabase
        .from('confirmations')
        .delete()
        .eq('special_id', special.id)
        .eq('user_id', user.id)
      if (error) {
        setError(error.message)
        return
      }
    } else {
      const { error } = await supabase
        .from('confirmations')
        .insert({ special_id: special.id, user_id: user.id })
      if (error) {
        setError(error.message)
        return
      }
    }
    await loadAll(user)
  }

  async function handleGrab(input: VisitInput) {
    if (!user) return
    const { error } = await supabase.from('visits').insert({
      ...input,
      user_id: user.id,
    })
    if (error) throw error
    setGrabbing(null)
    await loadAll(user)
  }

  async function handleDeleteVisit(visit: Visit) {
    if (!user) return
    const { error } = await supabase.from('visits').delete().eq('id', visit.id)
    if (error) {
      setError(error.message)
      return
    }
    await loadAll(user)
  }

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="app">
      <header className="hero">
        <img
          className="hero-logo"
          src="/logo-emblem.png"
          alt="Feast &amp; Fizz emblem"
          width={132}
          height={132}
        />
        <h1>
          Feast <span className="amp">&amp;</span> Fizz
        </h1>
        <p>Tonight&apos;s board — local food &amp; drink specials, on a budget.</p>
        <p className="today">{today}</p>
      </header>

      {!installDismissed && (
        <InstallCard
          onDismiss={() => {
            localStorage.setItem('feast-fizz-install-dismissed', '1')
            setInstallDismissed(true)
          }}
        />
      )}

      <div className="topbar">
        <div className="whoami">
          {user ? (
            <>
              <span className="user-chip">
                Signed in as <strong>{user.email}</strong>
              </span>
              <TitleBadge
                icon={listingProgress.currentStep.icon}
                title={listingProgress.current}
              />
              <TitleBadge
                icon={grabbingProgress.currentStep.icon}
                title={grabbingProgress.current}
              />
              <AuthPanel user={user} />
            </>
          ) : (
            <button className="btn secondary" type="button" onClick={() => setAuthOpen(true)}>
              Sign in / Create account
            </button>
          )}
        </div>
        <div className="user-chip">
          {user ? (
            <>
              {listedCount} listed · {myVisits.length} grabbed
            </>
          ) : (
            'Browsing as a guest'
          )}
        </div>
      </div>

      {!isConfigured && (
        <div className="notice">
          <strong>Setup needed:</strong> this copy isn&apos;t connected to a
          database yet. Add <code>VITE_SUPABASE_URL</code> and{' '}
          <code>VITE_SUPABASE_ANON_KEY</code> to your environment (see README)
          and redeploy.
        </div>
      )}

      {error && (
        <div className="notice error">
          {error}{' '}
          <button className="btn ghost" type="button" onClick={() => setError(null)}>
            Dismiss
          </button>
        </div>
      )}

      {notice && (
        <div className="notice">
          {notice}{' '}
          <button className="btn ghost" type="button" onClick={() => setNotice(null)}>
            Dismiss
          </button>
        </div>
      )}

      <nav className="tabs" aria-label="Sections">
        <button
          className={`tab${tab === 'board' ? ' active' : ''}`}
          type="button"
          onClick={() => setTab('board')}
        >
          Tonight&apos;s Board
        </button>
        <button
          className={`tab${tab === 'log' ? ' active' : ''}`}
          type="button"
          onClick={() => setTab('log')}
        >
          My Log{user && myVisits.length > 0 ? ` (${myVisits.length})` : ''}
        </button>
        <button
          className={`tab${tab === 'titles' ? ' active' : ''}`}
          type="button"
          onClick={() => setTab('titles')}
        >
          Titles &amp; Ranks
        </button>
      </nav>

      {loading ? (
        <div className="empty">Chalking up the board…</div>
      ) : tab === 'board' ? (
        <>
          {isAdmin && (
            <ReviewQueue
              pending={pendingSpecials}
              rejected={rejectedSpecials}
              onApprove={(s) => handleReview(s, 'approved')}
              onReject={(s) => handleReview(s, 'rejected')}
              onDelete={handleDelete}
            />
          )}
          {!isAdmin && myUnreviewed.length > 0 && (
            <section className="review-queue" aria-label="Your submissions">
              <h2>Your submissions waiting for review</h2>
              <p style={{ margin: '0 0 0.5rem', color: 'var(--chalk-dim)' }}>
                Only you can see these — they go live on the board once
                approved.
              </p>
              <div className="grid">
                {myUnreviewed.map((s) => (
                  <SpecialCard
                    key={s.id}
                    special={s}
                    stats={stats[s.id]}
                    tonight={false}
                    user={user}
                    myConfirmed={false}
                    grabbedByMe={false}
                    placeCategories={placeCategories[s.place] ?? [s.category]}
                    onConfirm={handleConfirm}
                    onGrab={(sp) => {
                      if (!requireAuth()) return
                      setGrabbing(sp)
                    }}
                    onEdit={(sp) => {
                      setEditing(sp)
                      setFormOpen(true)
                    }}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}
          <Board
            specials={approvedSpecials}
            stats={stats}
            user={user}
            myConfirmedIds={myConfirmedIds}
            myGrabbedIds={myGrabbedIds}
            boardCleared={boardCleared}
            placeCategories={placeCategories}
            onAdd={() => {
              if (!requireAuth()) return
              setEditing(null)
              setFormOpen(true)
            }}
            onConfirm={handleConfirm}
            onGrab={(s) => {
              if (!requireAuth()) return
              setGrabbing(s)
            }}
            onEdit={(s) => {
              setEditing(s)
              setFormOpen(true)
            }}
            onDelete={handleDelete}
          />
        </>
      ) : tab === 'log' ? (
        user ? (
          <Diary
            visits={myVisits}
            onDelete={handleDeleteVisit}
            grabBadge={{
              icon: grabbingProgress.currentStep.icon,
              title: grabbingProgress.current,
            }}
          />
        ) : (
          <div className="empty">
            <h2 className="chalk" style={{ margin: '0 0 0.5rem' }}>
              Sign in to keep your log
            </h2>
            <p style={{ margin: '0 0 1rem' }}>
              Your diary of grabbed specials lives on your account.
            </p>
            <button className="btn" type="button" onClick={() => setAuthOpen(true)}>
              Sign in / Create account
            </button>
          </div>
        )
      ) : (
        <TitlesPanel
          listedCount={listedCount}
          grabbedCount={myVisits.length}
          spotsVisited={spotsVisited}
          totalSpecials={approvedSpecials.length}
        />
      )}

      <footer className="footer">
        Feast &amp; Fizz · Prices come from listings and venue sites — tap
        “Still live?” before you drive over.
        {installDismissed && (
          <>
            {' '}
            <button
              className="btn ghost"
              type="button"
              onClick={() => {
                localStorage.removeItem('feast-fizz-install-dismissed')
                setInstallDismissed(false)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              Install the app
            </button>
          </>
        )}
      </footer>

      {authOpen && (
        <div className="modal-backdrop" onClick={() => setAuthOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Sign in"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Sign in to Feast &amp; Fizz</h2>
            <AuthPanel user={null} />
            <div className="modal-actions">
              <button className="btn ghost" type="button" onClick={() => setAuthOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {formOpen && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setFormOpen(false)
            setEditing(null)
          }}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={editing ? 'Edit special' : 'Add a special'}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{editing ? 'Edit this special' : 'Add a new special'}</h2>
            <SpecialForm
              initial={editing}
              onSave={editing ? handleEdit : handleAdd}
              onCancel={() => {
                setFormOpen(false)
                setEditing(null)
              }}
            />
          </div>
        </div>
      )}

      {grabbing && (
        <GrabModal special={grabbing} onSave={handleGrab} onClose={() => setGrabbing(null)} />
      )}
    </div>
  )
}

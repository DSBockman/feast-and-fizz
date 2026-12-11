import type { User } from '@supabase/supabase-js'
import type { Category, Special, SpecialStats } from '../lib/types'
import { formatDate } from '../lib/days'
import CategoryIcon from './CategoryIcon'

interface SpecialCardProps {
  special: Special
  stats?: SpecialStats
  tonight: boolean
  user: User | null
  myConfirmed: boolean
  grabbedByMe: boolean
  /** Every kind of special this place has — one icon per kind. */
  placeCategories?: Category[]
  onConfirm: (special: Special) => void
  onGrab: (special: Special) => void
  onEdit: (special: Special) => void
  onDelete: (special: Special) => void
}

export default function SpecialCard({
  special,
  stats,
  tonight,
  user,
  myConfirmed,
  grabbedByMe,
  placeCategories,
  onConfirm,
  onGrab,
  onEdit,
  onDelete,
}: SpecialCardProps) {
  const confirmations = stats?.confirmations_count ?? 0
  const lastConfirmed = stats?.last_confirmed_at
  const grabs = stats?.grabs_count ?? 0
  const isMine = Boolean(user && special.created_by === user.id)
  const categories = placeCategories ?? [special.category]
  const directionsUrl = special.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${special.place}, ${special.address}`,
      )}`
    : null

  return (
    <article className={`card${tonight ? ' tonight' : ''}`}>
      <div className="place">
        <span className="place-icons" aria-hidden="true">
          {categories.map((c) => (
            <CategoryIcon key={c} category={c} />
          ))}
        </span>
        <span>{special.place}</span>
      </div>
      <h3>{special.title}</h3>
      <div className="price">{special.price}</div>
      <div className="badge-row">
        <span className={`badge cat-${special.category}`}>{special.category}</span>
        <span className="badge">{special.days}</span>
        <span className="badge">{special.hours}</span>
        {tonight && <span className="badge tonight-badge">Tonight</span>}
        {special.status === 'pending' && (
          <span className="badge pending-badge">Awaiting review</span>
        )}
        {special.status === 'rejected' && (
          <span className="badge rejected-badge">Not approved</span>
        )}
        {special.ends_on && <span className="badge">Ends {formatDate(special.ends_on)}</span>}
      </div>
      {special.address && directionsUrl && (
        <div className="address-line">
          {special.address}{' '}
          <a href={directionsUrl} target="_blank" rel="noreferrer">
            Directions →
          </a>
        </div>
      )}
      <p className="details">{special.details}</p>
      {special.status === 'pending' && (
        <div className="confirm-line">
          Waiting for review — it will show on the board once approved.
        </div>
      )}
      {special.status === 'rejected' && (
        <div className="confirm-line">
          Not approved — edit it to send it back for review, or remove it.
        </div>
      )}
      <div className="confirm-line">
        {confirmations > 0 ? (
          <>
            ✓ Confirmed live {confirmations}×
            {lastConfirmed ? ` · last ${formatDate(lastConfirmed.slice(0, 10))}` : ''}
            {grabs > 0 ? ` · grabbed ${grabs}×` : ''}
          </>
        ) : (
          <>No confirmations yet — be the first to check it.</>
        )}
      </div>
      <div className="card-actions">
        {special.status === 'approved' && (
          <>
            <button
              className="btn small secondary"
              type="button"
              onClick={() => onConfirm(special)}
              title={user ? 'Confirm this deal is still live' : 'Sign in to confirm'}
            >
              {myConfirmed ? '✓ You confirmed' : 'Still live?'}
            </button>
            <button className="btn small" type="button" onClick={() => onGrab(special)}>
              {grabbedByMe ? 'Grabbed ✓ — log again' : 'I grabbed this'}
            </button>
          </>
        )}
        {isMine && (
          <>
            <span className="spacer" />
            <button className="btn small ghost" type="button" onClick={() => onEdit(special)}>
              Edit
            </button>
            <button
              className="btn small danger"
              type="button"
              onClick={() => {
                if (window.confirm(`Remove "${special.title}" from the board?`)) {
                  onDelete(special)
                }
              }}
            >
              Remove
            </button>
          </>
        )}
      </div>
    </article>
  )
}

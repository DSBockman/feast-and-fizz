import type { Special } from '../lib/types'

interface ReviewQueueProps {
  pending: Special[]
  rejected: Special[]
  onApprove: (special: Special) => void
  onReject: (special: Special) => void
  onDelete: (special: Special) => void
}

/**
 * The admin-only review queue: new listings wait here until the admin
 * approves them (they go live) or rejects them (they stay hidden).
 */
export default function ReviewQueue({
  pending,
  rejected,
  onApprove,
  onReject,
  onDelete,
}: ReviewQueueProps) {
  if (pending.length === 0 && rejected.length === 0) {
    return (
      <section className="review-queue" aria-label="Review queue">
        <h2>Review queue</h2>
        <p style={{ margin: 0, color: 'var(--chalk-dim)' }}>
          Nothing waiting — every listing on the board is approved.
        </p>
      </section>
    )
  }

  return (
    <section className="review-queue" aria-label="Review queue">
      <h2>
        Review queue{pending.length > 0 ? ` (${pending.length} waiting)` : ''}
      </h2>
      <p style={{ margin: '0 0 0.5rem', color: 'var(--chalk-dim)' }}>
        New listings wait here until you approve them. Nothing here shows on
        the public board.
      </p>

      {pending.map((s) => (
        <article key={s.id} className="review-item">
          <div>
            <strong>{s.place}</strong> — {s.title}
          </div>
          <div>
            {s.price} · {s.category} · {s.days} · {s.hours}
          </div>
          {s.address && <div>{s.address}</div>}
          <p className="details">{s.details}</p>
          <div className="review-actions">
            <button className="btn small" type="button" onClick={() => onApprove(s)}>
              Approve — put it live
            </button>
            <button
              className="btn small danger"
              type="button"
              onClick={() => onReject(s)}
            >
              Reject
            </button>
            <button className="btn small ghost" type="button" onClick={() => onDelete(s)}>
              Delete
            </button>
          </div>
        </article>
      ))}

      {rejected.length > 0 && (
        <>
          <h3 style={{ margin: '1rem 0 0.25rem' }}>
            Rejected ({rejected.length})
          </h3>
          {rejected.map((s) => (
            <article key={s.id} className="review-item">
              <div>
                <strong>{s.place}</strong> — {s.title}
              </div>
              <p className="details">{s.details}</p>
              <div className="review-actions">
                <button
                  className="btn small ghost"
                  type="button"
                  onClick={() => onDelete(s)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </>
      )}
    </section>
  )
}

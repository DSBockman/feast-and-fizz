import type { Visit } from '../lib/types'
import type { TitleIconName } from '../lib/titles'
import { formatDate } from '../lib/days'
import TitleBadge from './TitleBadge'

interface DiaryProps {
  visits: Visit[]
  onDelete: (visit: Visit) => void
  /** The user's current grabbing title, shown as a badge next to their log. */
  grabBadge: { icon: TitleIconName; title: string } | null
}

export default function Diary({ visits, onDelete, grabBadge }: DiaryProps) {
  return (
    <div>
      {grabBadge && (
        <p className="diary-who">
          Your log — <TitleBadge icon={grabBadge.icon} title={grabBadge.title} size={15} />
        </p>
      )}
      {visits.length === 0 ? (
        <div className="empty">
          <h2 className="chalk" style={{ margin: '0 0 0.5rem' }}>
            Your log is empty
          </h2>
          <p style={{ margin: 0 }}>
            Grab a special from the board and it will show up here — your own
            Letterboxd-style diary of deals.
          </p>
        </div>
      ) : (
        visits.map((v) => (
          <div key={v.id} className="diary-entry">
            <div className="head">
              <h3>
                {v.title}{' '}
                <span style={{ color: 'var(--chalk-faint)', fontSize: '0.9rem' }}>
                  · {v.place}
                </span>
              </h3>
              <span className="date">{formatDate(v.visited_on)}</span>
            </div>
            {v.rating && (
              <div className="stars-line" aria-label={`${v.rating} out of 5 stars`}>
                {'★'.repeat(v.rating)}
                {'☆'.repeat(5 - v.rating)}
              </div>
            )}
            {v.note && <p className="note">{v.note}</p>}
            <div style={{ marginTop: '0.5rem' }}>
              <button
                className="btn small danger"
                type="button"
                onClick={() => {
                  if (window.confirm('Delete this diary entry?')) onDelete(v)
                }}
              >
                Delete entry
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

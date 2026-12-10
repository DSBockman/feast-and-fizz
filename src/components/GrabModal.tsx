import { useState } from 'react'
import type { Special, VisitInput } from '../lib/types'
import { todayIso } from '../lib/days'

interface GrabModalProps {
  special: Special
  onSave: (input: VisitInput) => Promise<void>
  onClose: () => void
}

export default function GrabModal({ special, onSave, onClose }: GrabModalProps) {
  const [date, setDate] = useState(todayIso())
  const [rating, setRating] = useState<number>(5)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await onSave({
        special_id: special.id,
        visited_on: date,
        rating,
        note: note.trim(),
        place: special.place,
        title: special.title,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the visit.')
      setBusy(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Log a visit"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Grabbed it at {special.place}</h2>
        <p style={{ marginTop: 0, color: 'var(--chalk-dim)' }}>{special.title}</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <div>
            <label htmlFor="grab-date">Date</label>
            <input
              id="grab-date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label>Rating</label>
            <div className="stars" role="radiogroup" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`star${rating >= n ? ' on' : ''}`}
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  aria-checked={rating === n}
                  role="radio"
                  onClick={() => setRating(n)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="grab-note">Note (optional)</label>
            <textarea
              id="grab-note"
              rows={2}
              maxLength={400}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="How was it? Worth going back?"
            />
          </div>
          {error && <div className="notice error">{error}</div>}
          <div className="modal-actions">
            <button className="btn ghost" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="btn" type="submit" disabled={busy}>
              {busy ? 'Saving…' : 'Log it'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { CATEGORIES, type Category, type Special, type SpecialInput } from '../lib/types'

interface SpecialFormProps {
  /** When set, the form edits this special instead of adding a new one. */
  initial?: Special | null
  onSave: (input: SpecialInput) => Promise<void>
  onCancel: () => void
}

const EMPTY: SpecialInput = {
  place: '',
  title: '',
  price: '',
  category: 'food',
  days: '',
  hours: '',
  details: '',
  address: '',
  ends_on: null,
}

export default function SpecialForm({ initial, onSave, onCancel }: SpecialFormProps) {
  const [form, setForm] = useState<SpecialInput>(
    initial
      ? {
          place: initial.place,
          title: initial.title,
          price: initial.price,
          category: initial.category,
          days: initial.days,
          hours: initial.hours,
          details: initial.details,
          address: initial.address ?? '',
          ends_on: initial.ends_on,
        }
      : EMPTY,
  )
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function set<K extends keyof SpecialInput>(key: K, value: SpecialInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await onSave({ ...form, ends_on: form.ends_on || null })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the special.')
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid">
      <div>
        <label htmlFor="sf-place">Place *</label>
        <input
          id="sf-place"
          required
          maxLength={120}
          value={form.place}
          onChange={(e) => set('place', e.target.value)}
          placeholder="e.g. Tacos El Gordo"
        />
      </div>
      <div>
        <label htmlFor="sf-title">Deal title *</label>
        <input
          id="sf-title"
          required
          maxLength={160}
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="e.g. $1 Tacos"
        />
      </div>
      <div className="form-row">
        <div>
          <label htmlFor="sf-price">Price *</label>
          <input
            id="sf-price"
            required
            maxLength={40}
            value={form.price}
            onChange={(e) => set('price', e.target.value)}
            placeholder="e.g. $1 or $3–$6"
          />
        </div>
        <div>
          <label htmlFor="sf-category">Category *</label>
          <select
            id="sf-category"
            value={form.category}
            onChange={(e) => set('category', e.target.value as Category)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c[0].toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-row">
        <div>
          <label htmlFor="sf-days">Days *</label>
          <input
            id="sf-days"
            required
            maxLength={40}
            value={form.days}
            onChange={(e) => set('days', e.target.value)}
            placeholder="e.g. Mon, Thu or Tue–Fri"
          />
          <div className="hint">Use 3-letter days, commas, and ranges like Tue–Fri.</div>
        </div>
        <div>
          <label htmlFor="sf-hours">Hours *</label>
          <input
            id="sf-hours"
            required
            maxLength={60}
            value={form.hours}
            onChange={(e) => set('hours', e.target.value)}
            placeholder="e.g. 3–6pm (Thu to close)"
          />
        </div>
      </div>
      <div>
        <label htmlFor="sf-address">Address (optional)</label>
        <input
          id="sf-address"
          maxLength={160}
          value={form.address}
          onChange={(e) => set('address', e.target.value)}
          placeholder="e.g. 107 Park Central Sq, Springfield, MO"
        />
        <div className="hint">Shown on the card with a directions link.</div>
      </div>
      <div>
        <label htmlFor="sf-ends">End date (optional)</label>
        <input
          id="sf-ends"
          type="date"
          value={form.ends_on ?? ''}
          onChange={(e) => set('ends_on', e.target.value || null)}
        />
        <div className="hint">Leave blank for a recurring special.</div>
      </div>
      <div>
        <label htmlFor="sf-details">Fine print / details *</label>
        <textarea
          id="sf-details"
          required
          rows={3}
          maxLength={400}
          value={form.details}
          onChange={(e) => set('details', e.target.value)}
          placeholder="What the deal is, where exactly, anything to know before going…"
        />
      </div>
      {error && <div className="notice error">{error}</div>}
      <div className="modal-actions">
        <button className="btn ghost" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn" type="submit" disabled={busy}>
          {busy ? 'Saving…' : initial ? 'Save changes' : 'Pin it to the board'}
        </button>
      </div>
    </form>
  )
}

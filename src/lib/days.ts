/**
 * Helpers for the free-text `days` field on a special, e.g. "Mon, Thu",
 * "Tue–Fri, Sun", "Mon–Sat", "Every day".
 *
 * JS getDay(): Sunday = 0, Monday = 1, ... Saturday = 6.
 */

const DAY_NUMBERS: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  tues: 2,
  wed: 3,
  thu: 4,
  thur: 4,
  thurs: 4,
  fri: 5,
  sat: 6,
}

function dayNumber(token: string): number | null {
  const key = token.trim().toLowerCase().slice(0, 5)
  for (const [name, num] of Object.entries(DAY_NUMBERS)) {
    if (key.startsWith(name)) return num
  }
  return null
}

/** Parse a days string into the set of weekday numbers (0 = Sunday). */
export function parseDays(days: string): Set<number> {
  const out = new Set<number>()
  const text = days.trim().toLowerCase()
  if (!text) return out
  if (
    text.includes('every day') ||
    text.includes('daily') ||
    text.includes('all week') ||
    text === 'mon–sun' ||
    text === 'mon-sun'
  ) {
    return new Set([0, 1, 2, 3, 4, 5, 6])
  }

  for (const part of text.split(',')) {
    const token = part.trim()
    if (!token) continue
    // Ranges use an en dash or a hyphen: "Tue–Fri" / "Mon-Sat".
    const range = token.split(/[–—-]/).map((t) => t.trim())
    if (range.length === 2) {
      const start = dayNumber(range[0])
      const end = dayNumber(range[1])
      if (start !== null && end !== null) {
        let d = start
        for (let i = 0; i < 7; i++) {
          out.add(d)
          if (d === end) break
          d = (d + 1) % 7
        }
      }
      continue
    }
    const single = dayNumber(token)
    if (single !== null) out.add(single)
  }
  return out
}

/** Is this special on tonight, given the viewer's local day? */
export function isLiveTonight(days: string, now = new Date()): boolean {
  return parseDays(days).has(now.getDay())
}

/** First number in a price string ("$3–$6" -> 3, "$1" -> 1). NaN when none. */
export function priceNumber(price: string): number {
  const match = price.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/)
  return match ? parseFloat(match[1]) : Number.NaN
}

/** "2026-12-10" -> "Dec 10, 2026" (local, no timezone shift). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function todayIso(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

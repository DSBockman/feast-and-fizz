export type Category = 'food' | 'drink' | 'dessert' | 'other'

export const CATEGORIES: Category[] = ['food', 'drink', 'dessert', 'other']

/** Review state for a listing. New app submissions start as 'pending'. */
export type SpecialStatus = 'pending' | 'approved' | 'rejected'

export interface Special {
  id: string
  place: string
  title: string
  price: string
  category: Category
  /** Free text like "Mon, Thu" or "Tue–Fri, Sun". */
  days: string
  hours: string
  details: string
  /** Street address shown on the card with a directions link. */
  address: string | null
  ends_on: string | null
  created_by: string | null
  /** 'pending' = waiting for admin review, 'approved' = on the public board. */
  status: SpecialStatus
  created_at: string
  updated_at: string
}

export interface SpecialInput {
  place: string
  title: string
  price: string
  category: Category
  days: string
  hours: string
  details: string
  /** Empty string = no address. */
  address: string
  ends_on: string | null
}

/** Aggregated, public counts for one special (from the special_stats view). */
export interface SpecialStats {
  special_id: string
  confirmations_count: number
  last_confirmed_at: string | null
  grabs_count: number
}

export interface Confirmation {
  id: string
  special_id: string
  user_id: string
  created_at: string
}

export interface Visit {
  id: string
  special_id: string
  user_id: string
  visited_on: string // YYYY-MM-DD
  rating: number | null // 1–5
  note: string
  /** Snapshot of the special's name, so diary entries survive if a listing is deleted. */
  place: string
  title: string
  created_at: string
}

export interface VisitInput {
  special_id: string
  visited_on: string
  rating: number | null
  note: string
  place: string
  title: string
}

export type SortOrder = 'newest' | 'price' | 'confirmed' | 'grabbed'

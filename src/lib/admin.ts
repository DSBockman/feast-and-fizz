import type { User } from '@supabase/supabase-js'

/**
 * The one account that reviews new listings. New specials submitted through
 * the app wait in the review queue until this account approves them.
 *
 * Must match the email in supabase/migrations/003_add_moderation.sql
 * (public.is_admin). Change it in BOTH places if the admin ever changes.
 */
export const ADMIN_EMAIL = 'davidsbockman@gmail.com'

export function isAdminUser(user: User | null | undefined): boolean {
  return user?.email === ADMIN_EMAIL
}

import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** True once the owner has pasted real Supabase credentials into .env. */
export const isConfigured = Boolean(url && anonKey)

/**
 * The client is always created so imports never crash, but with placeholder
 * values when the app isn't configured yet. The App shows a setup banner in
 * that state and skips every data call.
 */
export const supabase: SupabaseClient = createClient(
  url || 'https://placeholder.supabase.co',
  anonKey || 'placeholder-anon-key',
)

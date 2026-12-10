import { useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AuthPanelProps {
  user: User | null
}

/**
 * Sign in / sign up with email + password, or one tap with Google.
 * Google OAuth needs the Google provider enabled in the Supabase dashboard
 * (see README) — until then the button shows a clear error.
 */
export default function AuthPanel({ user }: AuthPanelProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // When signed in, App renders the username + title badges next to it;
  // this component only supplies the sign-out button in that state.
  if (user) {
    return (
      <button
        className="btn ghost"
        type="button"
        onClick={() => void supabase.auth.signOut()}
      >
        Sign out
      </button>
    )
  }

  async function handleEmailAuth(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    setMessage(null)
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        setMessage(
          'Account created! Check your email for a confirmation link, then sign in.',
        )
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setBusy(false)
    }
  }

  async function handleGoogle() {
    setBusy(true)
    setError(null)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) {
      setError(error.message)
      setBusy(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleEmailAuth} className="form-grid">
        <div>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          />
        </div>
        {error && <div className="notice error">{error}</div>}
        {message && <div className="notice">{message}</div>}
        <div className="modal-actions" style={{ marginTop: 0 }}>
          <button
            className="btn ghost"
            type="button"
            onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
          >
            {mode === 'signin' ? 'Need an account? Sign up' : 'Have an account? Sign in'}
          </button>
          <button className="btn" type="submit" disabled={busy}>
            {busy ? 'Working…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </div>
      </form>
      <div style={{ textAlign: 'center', margin: '0.9rem 0 0.5rem', color: 'var(--chalk-faint)' }}>
        — or —
      </div>
      <button
        className="btn secondary"
        type="button"
        style={{ width: '100%' }}
        onClick={() => void handleGoogle()}
        disabled={busy}
      >
        Continue with Google
      </button>
    </div>
  )
}

import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function isIOS(): boolean {
  return /iphone|ipad|ipod/i.test(navigator.userAgent)
}

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

export default function InstallCard({ onDismiss }: { onDismiss: () => void }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  // iOS Safari never fires beforeinstallprompt, so the manual steps are the
  // only path there — show them expanded from the start.
  const [showSteps, setShowSteps] = useState(isIOS())
  const [installed, setInstalled] = useState(isStandalone())

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => setInstalled(true)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (installed) {
    return (
      <div className="install-card installed">
        You&apos;re in the installed app — Feast &amp; Fizz lives on your home
        screen now.
      </div>
    )
  }

  async function handleInstall() {
    if (deferred) {
      await deferred.prompt()
      const choice = await deferred.userChoice
      if (choice.outcome === 'accepted') setDeferred(null)
    } else {
      setShowSteps((s) => !s)
    }
  }

  const steps = isIOS()
    ? [
        'In Safari, tap Share (the square with an arrow).',
        'Tap “Add to Home Screen”.',
        'Tap “Add”.',
      ]
    : [
        'Open your browser menu (⋮ on Android, or the menu in Chrome/Edge).',
        'Tap “Install app” or “Add to Home screen”.',
        'Confirm.',
      ]

  return (
    <section className="install-card" aria-label="Install Feast and Fizz">
      <button
        className="install-dismiss"
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss install card"
      >
        ×
      </button>
      <img className="install-icon" src="/logo-emblem.png" alt="" width={56} height={56} />
      <div className="install-body">
        <h2>Put Feast &amp; Fizz on your home screen</h2>
        <p>
          Free, no app store — it gets its own icon and opens full-screen, like
          a real app.
        </p>
        <div className="install-actions">
          <button className="btn" type="button" onClick={handleInstall}>
            Install the app
          </button>
          <button
            className="btn secondary"
            type="button"
            onClick={() => setShowSteps((s) => !s)}
            aria-expanded={showSteps}
          >
            {showSteps ? 'Hide the steps' : 'Show me how'}
          </button>
        </div>
        {showSteps && (
          <ol className="install-steps">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

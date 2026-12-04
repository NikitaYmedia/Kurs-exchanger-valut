import { useEffect, useState } from 'react'
import {
  clearInstallPrompt,
  detectPlatform,
  getInstallPrompt,
  onInstallPromptChange,
  type Platform,
} from './install'
import './styles/install.css'

const perks = ['Free', 'No app store', 'No account', 'Works offline']

function InstallScreen() {
  const [platform] = useState<Platform>(detectPlatform)
  const [canPrompt, setCanPrompt] = useState(() => getInstallPrompt() !== null)
  const [installed, setInstalled] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const off = onInstallPromptChange(() => setCanPrompt(getInstallPrompt() !== null))
    const done = () => setInstalled(true)
    window.addEventListener('appinstalled', done)
    return () => {
      off()
      window.removeEventListener('appinstalled', done)
    }
  }, [])

  const handleInstall = async () => {
    const prompt = getInstallPrompt()
    if (!prompt) return
    await prompt.prompt()
    const { outcome } = await prompt.userChoice
    clearInstallPrompt()
    if (outcome === 'accepted') setInstalled(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + '/app/')
      setCopied(true)
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <main className={`install install--${platform}`}>
      <header className="install__hero">
        <span className="install__icon" aria-hidden="true">
          <span className="icon icon--logo" />
        </span>
        <h1 className="install__title">{installed ? 'Kurs is installed' : 'Install Kurs'}</h1>
        <p className="install__lead">
          {installed
            ? 'Open Kurs from your home screen to start converting.'
            : platform === 'desktop'
              ? 'Kurs is an app for your phone. Open this page on your phone and add it to the home screen.'
              : 'Kurs works as an app on your phone. Add it to your home screen — it takes 10 seconds.'}
        </p>
      </header>

      {!installed && platform === 'ios' && (
        <ol className="install__card install__steps">
          <li className="install__step">
            <span className="install__num">1</span>
            <span className="install__text">
              Tap <strong>Share</strong> in the Safari bar
            </span>
            <span className="install__step-icon" aria-hidden="true">
              <span className="icon icon--share" />
            </span>
          </li>
          <li className="install__step">
            <span className="install__num">2</span>
            <span className="install__text">
              Choose <strong>Add to Home Screen</strong>
            </span>
            <span className="install__step-icon" aria-hidden="true">
              <span className="icon icon--add-box" />
            </span>
          </li>
          <li className="install__step">
            <span className="install__num">3</span>
            <span className="install__text">
              Tap <strong>Add</strong>, then open Kurs from your home screen
            </span>
            <span className="install__step-icon" aria-hidden="true">
              <span className="icon icon--check" />
            </span>
          </li>
        </ol>
      )}

      {!installed && platform !== 'ios' && (
        <div className="install__card install__action">
          {canPrompt && (
            <button type="button" className="install__button" onClick={handleInstall}>
              <span className="icon icon--download" aria-hidden="true" />
              {platform === 'desktop' ? 'Install on this computer' : 'Install Kurs'}
            </button>
          )}

          {platform === 'android' && (
            <p className="install__hint">
              {canPrompt ? 'No button working? ' : ''}Open the browser menu <strong>⋮</strong> and choose{' '}
              <strong>Install app</strong> or <strong>Add to Home screen</strong>.
            </p>
          )}

          {platform === 'desktop' && (
            <div className="install__link-box">
              <span className="install__url">{window.location.host}/app/</span>
              <button type="button" className="install__copy" onClick={handleCopy}>
                <span className="icon icon--copy" aria-hidden="true" />
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          )}
        </div>
      )}

      {!installed && (
        <ul className="install__perks">
          {perks.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}

      <a href="/" className="install__back">
        Back to the Kurs website
      </a>

      {!installed && platform === 'ios' && (
        <p className="install__pointer" aria-hidden="true">
          <span>Share is here</span>
          <span className="icon icon--arrow-down" />
        </p>
      )}
    </main>
  )
}

export default InstallScreen

import { inject } from '@vercel/analytics'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import './styles/app.css'
import AppRoot from './AppRoot'
import { isPreview, isStandalone, listenForInstallPrompt } from './install'

listenForInstallPrompt()

// Anonymous visit statistics (Vercel Web Analytics).
// /app/ is shown in the dashboard as two pages:
//   /app/open    — the installed app was opened from the home screen
//   /app/install — someone saw the install instructions in a normal browser tab
// /app/?preview (development) is not counted.
inject({
  mode: import.meta.env.DEV ? 'development' : 'production',
  beforeSend: (event) => {
    if (event.type !== 'pageview') return event
    if (isPreview()) return null
    const url = new URL(event.url)
    url.pathname = isStandalone() ? '/app/open' : '/app/install'
    url.search = ''
    return { ...event, url: url.toString() }
  },
})

// Offline support for the installed app (only in the production build)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' }).catch(() => {})
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>,
)

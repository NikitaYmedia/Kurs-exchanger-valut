import { lazy, Suspense, useState } from 'react'
import InstallScreen from './InstallScreen'
import { isPreview, isStandalone } from './install'

// The app itself is loaded only when it runs from the home screen.
// In a normal browser tab only the install screen is downloaded.
const KursApp = lazy(() => import('./KursApp'))

function AppRoot() {
  const [canRun] = useState(() => isStandalone() || isPreview())

  if (!canRun) return <InstallScreen />

  return (
    <Suspense fallback={<div className="splash" aria-label="Loading Kurs" />}>
      <KursApp />
    </Suspense>
  )
}

export default AppRoot

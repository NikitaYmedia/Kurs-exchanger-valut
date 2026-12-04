// Is the app running from the home screen, and on which kind of device?

export type Platform = 'ios' | 'android' | 'desktop'

export function isStandalone(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean }
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    nav.standalone === true
  )
}

// /app/?preview opens the app in a normal tab — for development and checking the layout
export function isPreview(): boolean {
  return new URLSearchParams(window.location.search).has('preview')
}

export function detectPlatform(): Platform {
  const ua = navigator.userAgent
  const iPadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  if (/iphone|ipad|ipod/i.test(ua) || iPadOs) return 'ios'
  if (/android/i.test(ua)) return 'android'
  return 'desktop'
}

// Chrome / Edge / Android: the browser offers its own "Install" dialog.
// The event can come before React starts, so we catch it here right away.
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferredPrompt: InstallPromptEvent | null = null
const listeners = new Set<() => void>()

export function listenForInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event as InstallPromptEvent
    listeners.forEach((fn) => fn())
  })
}

export function getInstallPrompt() {
  return deferredPrompt
}

export function onInstallPromptChange(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function clearInstallPrompt() {
  deferredPrompt = null
  listeners.forEach((fn) => fn())
}

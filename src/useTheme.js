import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import pageTransition from './pageTransition'

const storageKey = 'portfolio-theme'
const device = matchMedia('(prefers-color-scheme: dark)')

function watchDevice(notify) {
  device.addEventListener('change', notify)
  return () => device.removeEventListener('change', notify)
}

function resolveTheme(mode) {
  if (mode !== 'system') return mode
  return device.matches ? 'dark' : 'light'
}

function readPreference() {
  try {
    const value = localStorage.getItem(storageKey)
    if (value === 'dark' || value === 'light') return value
  } catch { /* Private browsing or an offline document. */ }
  return 'system'
}

export default function useTheme() {
  const [mode, setMode] = useState(readPreference)
  const theme = useSyncExternalStore(watchDevice, () => resolveTheme(mode))

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.appearance = mode
    root.dataset.theme = root.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111214' : '#f8f7f4'
    const icon = document.querySelector('link[rel="icon"][data-dark]')
    if (icon.getAttribute('href') !== icon.dataset[theme]) icon.href = icon.dataset[theme]
  }, [mode, theme])

  useLayoutEffect(() => {
    function sync(event) {
      if (event.key === storageKey || event.key === null) setMode(readPreference())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function choose(value) {
    const save = () => {
      setMode(value)
      try { localStorage.setItem(storageKey, value) } catch { /* Keep it for this session. */ }
    }
    const root = document.documentElement
    if (resolveTheme(value) === root.dataset.theme || !document.startViewTransition ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) {
      save()
      return
    }
    // Give an explicit selection its own reveal, separate from page navigation.
    pageTransition(async () => {
      flushSync(save)
      // Avoid a blank cover in the reveal without blocking the page on a slow network.
      const frame = document.querySelector('.stage-frame.is-current')
      const cover = frame?.querySelector('.night-preview') || frame?.querySelector('img')
      if (cover?.decode && window.scrollY < innerHeight) {
        await Promise.race([cover.decode().catch(() => {}), new Promise(done => setTimeout(done, 350))])
      }
    }, true)
  }
  return { mode, choose, theme }
}

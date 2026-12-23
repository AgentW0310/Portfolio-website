let latest

// A fast Back or theme change can supersede a pending browser snapshot.
// Only the newest transition owns the page's reveal style.
export default function pageTransition(update, theme = false) {
  const root = document.documentElement
  root.classList.toggle('switching-theme', theme)
  const transition = document.startViewTransition(update)
  latest = transition
  transition.ready.catch(error => {
    if (error.name !== 'AbortError') console.warn('Unable to animate page change', error)
  })
  transition.finished.finally(() => {
    if (latest !== transition) return
    latest = null
    root.classList.remove('switching-theme')
  })
}

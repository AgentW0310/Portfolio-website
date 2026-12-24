import { useEffect, useState } from 'react'

// Native image lazy-loading can request several large plates in the opening
// viewport. Start their requests one screen ahead, keeping the layout in place.
export default function useNearViewport(ref, immediate = false) {
  const [near, setNear] = useState(immediate || !window.IntersectionObserver)
  useEffect(() => {
    if (near || immediate) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect()
        setNear(true)
      }
    }, { rootMargin: window.innerHeight + 'px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [near, immediate, ref])
  return near || immediate
}

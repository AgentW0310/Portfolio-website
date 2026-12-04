import { useCallback, useRef, useState } from 'react'

const clamp = (x, min, max) => Math.max(min, Math.min(max, x))
const getWidth = (element) => Math.max(1, element.clientWidth)
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Touch and trackpad keep the browser's native inertia and snapping.
// A mouse supplies its own drag only after a real horizontal movement.
export default function useNativeCarousel(lastIndex) {
  const node = useRef(null)
  const logicalIndex = useRef(0)
  const drag = useRef(null)
  const suppressClickUntil = useRef(0)
  const [index, setIndex] = useState(0)

  const ref = useCallback((element) => {
    node.current = element
    if (!element) {
      drag.current = null
      suppressClickUntil.current = 0
      return
    }
    if (logicalIndex.current) element.scrollLeft = logicalIndex.current * getWidth(element)
  }, [])

  const goTo = (target, animate = true) => {
    const next = clamp(target, 0, lastIndex)
    if (!node.current) {
      logicalIndex.current = next
      setIndex(next)
      return
    }
    const behavior = animate && !reduceMotion() ? 'smooth' : 'auto'
    node.current.scrollTo({ left: next * getWidth(node.current), behavior })
  }

  const onScroll = (event) => {
    const el = event.currentTarget
    const next = clamp(Math.round(el.scrollLeft / getWidth(el)), 0, lastIndex)
    if (logicalIndex.current !== next) {
      logicalIndex.current = next
      setIndex(next)
    }
  }

  const onPointerDown = (event) => {
    if (!event.isPrimary || event.pointerType !== 'mouse' || event.button !== 0) return
    suppressClickUntil.current = 0
    if (event.target.closest('button, .hero__actions a')) return
    const el = event.currentTarget
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: el.scrollLeft,
      lastX: event.clientX, lastT: event.timeStamp, speed: 0, active: false }
  }

  const onPointerMove = (event) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    const el = event.currentTarget
    const dx = event.clientX - d.x
    const dy = event.clientY - d.y
    if (!d.active) {
      if (Math.abs(dy) > 7 && Math.abs(dy) > Math.abs(dx)) {
        drag.current = null
        return
      }
      if (Math.abs(dx) < 6) return
      d.left = el.scrollLeft
      d.active = true
      el.dataset.dragging = 'true'
      el.setPointerCapture(event.pointerId)
    }
    event.preventDefault()
    el.scrollLeft = d.left - dx
    const dt = event.timeStamp - d.lastT
    if (dt > 0) d.speed = dt > 110 ? 0 : d.speed * .3 + ((d.lastX - event.clientX) / dt) * .7
    d.lastX = event.clientX
    d.lastT = event.timeStamp
  }

  const finish = (event, cancelled = false) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    drag.current = null
    if (!d.active) return
    const el = event.currentTarget
    const width = getWidth(el)
    const current = el.scrollLeft
    const v = cancelled || event.timeStamp - d.lastT > 120 ? 0 : d.speed
    const coast = clamp(v * 230, -width * .50, width * .50)
    const target = clamp(Math.round((current + coast) / width), 0, lastIndex)
    delete el.dataset.dragging
    if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId)
    suppressClickUntil.current = performance.now() + 400
    goTo(target)
  }

  return {
    index,
    goTo,
    viewportProps: {
      ref, onScroll, onPointerDown, onPointerMove,
      onPointerUp: finish,
      onPointerCancel: (event) => finish(event, true),
      onLostPointerCapture: (event) => finish(event, true),
      onPointerLeave: () => { if (drag.current && !drag.current.active) drag.current = null },
      onClickCapture: (event) => {
        if (event.detail > 0 && performance.now() < suppressClickUntil.current) event.preventDefault()
      },
    },
  }
}

import React, { useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ProjectImage from './ProjectImage'
import './Viewer.css'

const labels = {
  en: {
    close: 'Close gallery', previous: 'Previous image', next: 'Next image',
    zoom: 'Zoom in', reset: 'Fit image',
    help: 'Use arrow keys to browse. Press + or − to zoom, arrows to pan and 0 to reset.',
  },
  zh: {
    close: '关闭图集', previous: '上一张', next: '下一张',
    zoom: '放大细节', reset: '查看完整图片',
    help: '用方向键切换图片。按 + 或 − 缩放，放大后用方向键移动，按 0 复原。',
  },
  'zh-Hant': {
    close: '關閉圖集', previous: '上一張', next: '下一張',
    zoom: '放大細節', reset: '檢視完整圖片',
    help: '用方向鍵切換圖片。按 + 或 − 縮放，放大後用方向鍵移動，按 0 還原。',
  },
  ja: {
    close: 'ギャラリーを閉じる', previous: '前の画像', next: '次の画像',
    zoom: '拡大', reset: '全体を表示',
    help: '矢印キーで画像を切り替えます。+ と − で拡大・縮小、拡大時は矢印キーで移動、0 で元に戻ります。',
  },
}

function Icon({ name }) {
  const paths = {
    close: 'M5 5l14 14M19 5 5 19',
    next: 'M2 12h19m-8-8 8 8-8 8',
    previous: 'M22 12H3m8-8-8 8 8 8',
    zoom: 'M16 16l6 6M6 10h8M10 6v8',
    reset: 'M16 16l6 6M6 10h8',
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      {(name === 'zoom' || name === 'reset') && <circle cx="10" cy="10" r="7.8" />}
      <path d={paths[name]} />
    </svg>
  )
}

const fit = { x: 0, y: 0, scale: 1 }
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value))
const number = n => String(n).padStart(2, '0')

// The image is fitted with object-fit: contain. Pan only where it fills the frame.
function bounds(stage, view) {
  if (view.scale <= 1) return fit
  const image = stage.querySelector('img')
  const width = stage.clientWidth
  const height = stage.clientHeight
  const ratio = image.naturalWidth / image.naturalHeight || image.getAttribute('width') / image.getAttribute('height') || width / height
  const overX = Math.min(width, height * ratio) * view.scale - width
  const overY = Math.min(height, width / ratio) * view.scale - height
  return { x: clamp(view.x, Math.max(0, overX / 2)), y: clamp(view.y, Math.max(0, overY / 2)), scale: view.scale }
}

// Keep the detail under the fingers in place as their midpoint and span change.
function focalZoom(stage, start, next, view, value) {
  const scale = Math.min(4, Math.max(1, value))
  const x = next.x + (view.x - start.x) * scale / view.scale
  const y = next.y + (view.y - start.y) * scale / view.scale
  return bounds(stage, { x, y, scale })
}

function measure(points) {
  const [a, b = a] = points.values()
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, span: Math.hypot(a.x - b.x, a.y - b.y) }
}

function position(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  return { x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2 }
}

export default function Viewer({ items, initialIndex = 0, title, language, onClose }) {
  const dialog = useRef(null)
  const stage = useRef(null)
  const pointers = useRef(new Map())
  const gesture = useRef(null)
  const helpId = useId()
  const [index, setIndex] = useState(initialIndex)
  const [view, setView] = useState(fit)
  const [dragging, setDragging] = useState(false)
  const [direction, setDirection] = useState(0)
  const [pending, setPending] = useState(true)
  const ui = labels[language] || labels.en
  const count = items.length
  const item = items[index]
  const zoomed = view.scale > 1

  useLayoutEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    const openingWidth = window.innerWidth
    const openingY = window.scrollY
    root.style.overflow = 'hidden'
    element.showModal()
    function resize() {
      pointers.current.clear()
      setDragging(false)
      setView(current => bounds(stage.current, current))
    }
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      element.close()
      root.style.overflow = previousOverflow
      if (opener?.isConnected) opener.focus({ preventScroll: true })
      // The browser can move the locked document on rotation, even after rotating back.
      if (opener?.isConnected && window.innerWidth === openingWidth && window.scrollY !== openingY) {
        window.scrollTo({ top: openingY, behavior: 'instant' })
      }
    }
  }, [])

  function moveBy(delta) {
    if (!delta || count < 2) return
    pointers.current.clear()
    setDragging(false)
    setView(fit)
    setDirection(Math.sign(delta))
    setPending(true)
    setIndex(i => (i + delta + count) % count)
  }

  function zoomTo(scale, point = fit) {
    setView(focalZoom(stage.current, point, point, view, scale))
  }

  function keyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const { key } = event
    if (key === 'Tab') {
      const buttons = dialog.current.querySelectorAll('button')
      const first = buttons[0]
      const last = buttons[buttons.length - 1]
      if (event.shiftKey && (event.target === first || event.target === dialog.current)) last.focus()
      else if (!event.shiftKey && event.target === last) first.focus()
      else return
    } else if (key === '+' || key === '=') zoomTo(view.scale + 1)
    else if (key === '-') zoomTo(view.scale - 1)
    else if (key === '0') setView(fit)
    else if (key === 'Home') moveBy(-index)
    else if (key === 'End') moveBy(count - 1 - index)
    else if (zoomed && key.startsWith('Arrow')) {
      const x = view.x + (key === 'ArrowRight' ? -80 : key === 'ArrowLeft' ? 80 : 0)
      const y = view.y + (key === 'ArrowDown' ? -80 : key === 'ArrowUp' ? 80 : 0)
      setView(bounds(stage.current, { ...view, x, y }))
    } else if (key === 'ArrowRight' || key === 'PageDown') moveBy(1)
    else if (key === 'ArrowLeft' || key === 'PageUp') moveBy(-1)
    else return
    event.preventDefault()
  }

  function begin(event) {
    const points = pointers.current
    if (event.button !== 0 || points.size >= 2) return
    event.currentTarget.setPointerCapture(event.pointerId)
    points.set(event.pointerId, position(event))
    gesture.current = { start: measure(points), view, moved: points.size > 1 }
    setDragging(true)
  }

  function drag(event) {
    const points = pointers.current
    if (!points.has(event.pointerId)) return
    points.set(event.pointerId, position(event))
    const g = gesture.current
    const next = measure(points)
    const dx = next.x - g.start.x
    const dy = next.y - g.start.y
    if (!g.moved && Math.hypot(dx, dy) < 5) return
    g.moved = true
    if (points.size === 2) {
      setView(focalZoom(stage.current, g.start, next, g.view, g.view.scale * next.span / Math.max(1, g.start.span)))
    } else if (g.view.scale > 1) {
      setView(bounds(stage.current, { ...g.view, x: g.view.x + dx, y: g.view.y + dy }))
    } else if (count > 1) {
      setView({ ...fit, x: clamp(dx * 0.42, 100) })
    }
  }

  function end(event) {
    const points = pointers.current
    if (!points.delete(event.pointerId)) return
    if (points.size) {
      gesture.current = { start: measure(points), view, moved: true, pinched: true }
      return
    }
    setDragging(false)
    const g = gesture.current
    const at = position(event)
    const dx = at.x - g.start.x
    const dy = at.y - g.start.y
    if (event.type === 'pointerup' && !g.moved && Math.hypot(dx, dy) < 5) {
      zoomTo(zoomed ? 1 : 2.5, at)
    } else if (!zoomed) {
      setView(fit)
      if (event.type === 'pointerup' && !g.pinched && Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
        moveBy(dx < 0 ? 1 : -1)
      }
    }
  }

  function control(name, action) {
    return (
      <button type="button" className={'art-viewer__' + name} aria-label={ui[name]} title={ui[name]} onClick={action}>
        <Icon name={name} />
      </button>
    )
  }

  return createPortal(
    <dialog ref={dialog} className="art-viewer" aria-label={title} aria-describedby={helpId}
      onKeyDown={keyDown} onCancel={event => { event.preventDefault(); onClose() }}>
      <span id={helpId} className="art-viewer__hint">{ui.help}</span>
      <div className="art-viewer__top">
        <span className="art-viewer__title">{title}</span>
        {zoomed && <span className="art-viewer__scale">{view.scale.toFixed(1)}×</span>}
        {control(zoomed ? 'reset' : 'zoom', () => zoomTo(zoomed ? 1 : 2.5))}
        {control('close', onClose)}
      </div>
      <div ref={stage} className="art-viewer__stage" data-dragging={dragging} data-zoomed={zoomed}
        onPointerDown={begin} onPointerMove={drag} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
        <div key={index} className="art-viewer__frame" aria-busy={pending} style={{ '--entry': direction * 20 + 'px' }}>
          <ProjectImage src={item.src} alt={item.alt || title} draggable={false} fetchPriority="high"
            sizes={zoomed ? '250vw' : '100vw'} onLoad={() => setPending(false)} onError={() => setPending(false)}
            style={{ transform: 'translate3d(' + view.x + 'px,' + view.y + 'px,0) scale(' + view.scale + ')' }} />
        </div>
      </div>
      <div className="art-viewer__bar">
        {count > 1 && control('previous', () => moveBy(-1))}
        <div className="art-viewer__info" aria-live="polite" aria-atomic="true">
          {item.caption && <span className="art-viewer__caption">{item.caption}</span>}
          <span className="art-viewer__count">{number(index + 1)} <span>/</span> {number(count)}</span>
        </div>
        {count > 1 && control('next', () => moveBy(1))}
      </div>
    </dialog>, document.body,
  )
}

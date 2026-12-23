import React, { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Icon } from './Marks'
import { pad } from './content'
import ProjectImage from './ProjectImage'
import { labels } from './labels'
import nightCovers, { nightPreview } from './nightCovers'
import { trackpadSwipe } from './trackpad'

function DisplayTitle({ project }) {
  const words = project.id === 'after-gameplay' ? ['After', 'Gameplay'] : project.title.split(' ')
  return <h1 className="display" lang="en">
    {words.map((word, i) => <span key={word}><i>{word}</i>{i + 1 < words.length ? ' ' : null}</span>)}
  </h1>
}

function Cover({ project, dark, current, hidden, onReady }) {
  const photo = useRef(null)
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)
  const night = dark && nightCovers[project.id]
  const preview = !previewFailed && nightPreview(night)
  const source = failed ? preview : night
  useEffect(() => {
    if (hidden) {
      setLoaded(false)
      return
    }
    const image = photo.current
    if (!image) return
    return () => {
      // Detached images otherwise continue competing for bandwidth on rapid reversals.
      if (!image.isConnected && !image.complete) image.removeAttribute('src')
    }
  }, [source, hidden])
  // A prefetched neighbour can become current without firing another load event.
  useEffect(() => { if (current && loaded) onReady() }, [current, loaded, onReady])
  function ready(event) {
    event.currentTarget.dataset.ready = 'true'
    setLoaded(true)
  }
  const shared = { alt: '', draggable: false, fetchPriority: current ? 'high' : 'low', onLoad: ready }
  if (source) return <div className="night-exposure">
    {!hidden && <img {...shared} className="night-full" ref={photo} src={current || loaded ? source : undefined}
      onError={() => {
        if (failed) setPreviewFailed(true)
        else setFailed(true)
      }}/>}
    {preview && !failed && <img {...shared} className="night-preview" src={preview} decoding="async"
      onLoad={({ currentTarget: image }) => {
        image.dataset.ready = 'true'
        if (hidden) image.decode?.().catch(() => {})
      }}
      onError={() => setPreviewFailed(true)}/>}
  </div>
  if (hidden) return null
  return <ProjectImage {...shared} src={project.hero} onError={ready}
    sizes={project.id === 'dantes-game' ? '(max-width: 760px) 100vw, 61vw' : '(max-width: 760px) max(100vw, 78svh), max(80vw, 135svh)'} />
}

export default function Showcase({ t, current, change, dark, onReady }) {
  const { projects, ui } = t
  const active = projects[current]
  const section = useRef()
  const gesture = useRef()
  const suppress = useRef(0)
  const [wheel] = useState(trackpadSwipe)
  const [previous, setPrevious] = useState(null)
  const [peek, setPeek] = useState(0)
  const wrap = index => (index + projects.length) % projects.length
  const neighbour = peek ? wrap(current + peek) : null
  const outgoing = previous?.dark === dark && previous.index !== current ? previous : null
  // Keep the four other WebPs mounted and decoded across rapid swipes. Only the
  // current slide starts a PNG. Offline copies have no separate previews.
  const preload = dark && !navigator.connection?.saveData && !!nightPreview(nightCovers[active.id])

  // Navigation owns the slide. Images may finish in any order without changing it.
  function go(index, { swipe = 0, trackpad = 0 } = {}) {
    const next = wrap(index)
    if (next === current) return
    document.getElementById('home-cover-preload')?.remove()
    if (!trackpad) wheel.reset()
    setPrevious({ index: current, dark, swipe, trackpad })
    change(next)
  }

  useEffect(() => {
    function onKey(event) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented || event.target.matches?.('input') ||
          document.querySelector('dialog[open], .languages') ||
          section.current.getBoundingClientRect().bottom < innerHeight / 2) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        go(current + (event.key === 'ArrowLeft' ? -1 : 1))
      }
    }
    let release
    function settle() {
      clearTimeout(release)
      if (stage.hasAttribute('data-tracking')) {
        delete stage.dataset.tracking
        stage.style.removeProperty('--pull')
      }
    }
    function onWheel(e) {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.defaultPrevented || gesture.current || !e.deltaX ||
          Math.abs(e.deltaX) < 1.5 * Math.abs(e.deltaY) || document.querySelector('dialog[open], .languages')) return
      if (e.cancelable) e.preventDefault()
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1
      const step = wheel.move(e.deltaX * unit, e.timeStamp)
      if (step) {
        settle()
        flushSync(() => go(current + step, { trackpad: step }))
      } else if (wheel.distance) {
        // Move the image on the first input, before committing to a new work.
        stage.dataset.tracking = ''
        stage.style.setProperty('--pull', Math.max(-.1, Math.min(.1, -2.7 * wheel.distance / innerWidth)))
        clearTimeout(release)
        release = setTimeout(settle, 90)
      }
    }
    const stage = section.current
    stage.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      settle()
      stage.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [current, dark, projects.length, wheel])

  function start(e) {
    if (!e.isPrimary || e.button !== 0) return
    suppress.current = 0
    if (e.target.closest('button, .stage-bottom')) return
    gesture.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, id: e.pointerId, width: section.current.clientWidth }
  }
  function move(e) {
    const drag = gesture.current
    if (drag?.id !== e.pointerId) return
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    if (!drag.active && Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) {
      gesture.current = null
      return
    }
    if (Math.abs(dx) > 8 || drag.active) {
      if (!drag.active) {
        section.current.setPointerCapture(e.pointerId)
        section.current.dataset.dragging = 'true'
        drag.active = true
      }
      if (e.pointerType === 'touch') {
        const side = dx < 0 ? 1 : -1
        if (drag.side !== side) {
          drag.side = side
          // Only mount on a direction change. All other frames bypass React.
          flushSync(() => setPeek(side))
        }
        section.current.style.setProperty('--pan', Math.max(-drag.width, Math.min(drag.width, dx)) + 'px')
      } else {
        section.current.style.setProperty('--pull', .1 * Math.tanh(6 * dx / drag.width))
      }
    }
  }
  function end(e) {
    const drag = gesture.current
    if (drag?.id !== e.pointerId) return
    delete section.current.dataset.dragging
    section.current.style.removeProperty('--pull')
    section.current.style.removeProperty('--pan')
    gesture.current = null
    if (!drag.active) return
    suppress.current = Date.now() + 260
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    const flick = e.pointerType === 'touch' && e.timeStamp - drag.time < 130 && Math.abs(dx) >= 25
    if (drag.side) setPeek(0)
    if (e.type === 'pointerup' && Math.abs(dx) > Math.abs(dy) * 1.2 && (Math.abs(dx) > 38 || flick)) {
      const direction = dx < 0 ? 1 : -1
      go(current + direction, { swipe: drag.side === direction ? direction : 0 })
    } else if (drag.side) {
      setPrevious({ index: wrap(current + drag.side), dark, cancel: drag.side })
    }
  }
  return <section ref={section} className="stage" data-id={active.id} aria-label={ui.showcaseSlides}
    data-wheel={outgoing?.trackpad || undefined}
    onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
    onLostPointerCapture={e => { if (e.target === e.currentTarget) end(e) }}
    onClickCapture={e => {
      if (e.detail && Date.now() < suppress.current && e.target.closest('.stage-hit, .stage-cta')) {
        e.preventDefault()
        e.stopPropagation()
      }
    }}>
    <div className="stage-pictures" aria-hidden="true">
      {projects.map((p, i) => {
        const hidden = i !== current && i !== (peek ? neighbour : outgoing?.index)
        if (hidden && !preload) return null
        const state = hidden ? '' : i === current ? 'is-current' : peek ? 'is-peek' : 'is-out'
        const side = peek || outgoing?.cancel || -(outgoing?.swipe || 0)
        return <div className={'stage-frame ' + state} data-id={p.id} key={p.id + dark} hidden={hidden}
          data-swipe={outgoing?.swipe ? '' : undefined}
          style={i !== current && side ? { '--side': side * 100 + '%' } : undefined}>
          <Cover project={p} dark={dark} current={i === current} hidden={hidden} onReady={onReady} />
        </div>
      })}
    </div>
    <a className="stage-hit" tabIndex={-1} aria-hidden="true" href={active.href} draggable="false" />
    <div className="stage-info" aria-live="polite" aria-atomic="true">
      <div key={active.id} className="stage-caption">
        <div className="stage-meta caption"><b />{active.type}<span />{active.year}</div>
        <DisplayTitle project={active} />
      </div>
      <a className="text-link stage-cta" href={active.href} draggable="false">
        {ui.viewProject}<Icon size={18} />
      </a>
    </div>
    <div className="stage-bottom">
      <div className="stage-keys" role="group" aria-label={ui.showcaseSlides}>
        <button aria-label={ui.previousSlide} onClick={() => go(current - 1)}><Icon name="left" size={18}/></button>
        <span aria-hidden="true">{pad(current + 1)}</span>
        <label className="stage-track">
          <span aria-hidden="true" style={{width: 100 / projects.length + '%', transform: 'translateX(' + current * 100 + '%)'}} />
          <input type="range" min={1} max={projects.length} value={current + 1}
            aria-label={ui.showcaseSlides} aria-valuetext={pad(current + 1) + ' / ' + pad(projects.length) + ' · ' + active.title}
            onChange={event => go(event.target.valueAsNumber - 1)} />
        </label>
        <span aria-hidden="true">{pad(projects.length)}</span>
        <button aria-label={ui.nextSlide} onClick={() => go(current + 1)}><Icon name="right" size={18}/></button>
      </div>
      <a className="scroll-link caption" href="#/projects"><Icon name="down" size={17}/>{labels[t.lang].scroll}</a>
    </div>
  </section>
}

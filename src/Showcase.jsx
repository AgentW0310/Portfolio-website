import React, { useEffect, useRef, useState } from 'react'
import { Icon } from './Marks'
import { pad } from './content'
import ProjectImage from './ProjectImage'
import { labels } from './labels'
import nightCovers from './nightCovers'

function DisplayTitle({ project }) {
  const words = project.id === 'after-gameplay' ? ['After', 'Gameplay'] : project.title.split(' ')
  return <h1 className="display" lang="en">
    {words.map((word, i) => <span key={word}><i>{word}</i>{i + 1 < words.length ? ' ' : null}</span>)}
  </h1>
}

function Cover({ project, dark, current, next, onReady }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const night = dark && !failed && nightCovers[project.id]
  // A reverse swipe can reuse a frame that was already loaded.
  useEffect(() => { if (loaded) onReady?.() }, [loaded, onReady])
  function ready(event) {
    event.currentTarget.dataset.ready = 'true'
    setLoaded(true)
    // Prepare only the next exposure after the current one has arrived.
    if (!current || !night || !next || !next.startsWith('/') || window.scrollY >= innerHeight ||
        navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType)) return
    const upcoming = new Image()
    upcoming.fetchPriority = 'low'
    upcoming.src = next
  }
  const shared = { alt: '', draggable: false, fetchPriority: current ? 'high' : 'low', onLoad: ready }
  if (night) return <img {...shared} src={night} onError={() => setFailed(true)} />
  return <ProjectImage {...shared} src={project.hero} onError={ready}
    sizes={project.id === 'dantes-game' ? '(max-width: 760px) 100vw, 61vw' : '(max-width: 760px) max(100vw, 78svh), max(80vw, 135svh)'} />
}

export default function Showcase({ t, current, change, dark }) {
  const { projects, ui } = t
  const active = projects[current]
  const section = useRef()
  const gesture = useRef()
  const suppress = useRef(0)
  const wheel = useRef({ time: 0, distance: 0, direction: 0 })
  const [previous, setPrevious] = useState(null)
  const [target, setTarget] = useState(current)
  const waiting = target !== current

  function go(index) {
    setTarget((index + projects.length) % projects.length)
  }
  // Keep the last photograph, caption and link together while the new image loads.
  function showTarget() {
    setPrevious({ index: current, dark })
    change(target)
  }

  useEffect(() => {
    function onKey(event) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented || event.target.matches?.('input') ||
          document.querySelector('dialog[open], .languages') ||
          section.current.getBoundingClientRect().bottom < innerHeight / 2) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        go(target + (event.key === 'ArrowLeft' ? -1 : 1))
      }
    }
    // Absorb same-direction momentum, but allow a deliberate reverse swipe immediately.
    function onWheel(e) {
      if (e.ctrlKey || e.shiftKey || e.defaultPrevented || !e.deltaX ||
          Math.abs(e.deltaX) < 1.5 * Math.abs(e.deltaY) || document.querySelector('dialog[open], .languages')) return
      const w = wheel.current
      if (e.timeStamp - w.time > 170) { w.distance = 0; w.direction = 0 }
      w.time = e.timeStamp
      if (e.cancelable) e.preventDefault()
      if (Math.sign(e.deltaX) === w.direction) {
        w.distance = 0
        return
      }
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientWidth : 1
      w.distance += e.deltaX * unit
      if (Math.abs(w.distance) >= 44) {
        w.direction = Math.sign(w.distance)
        w.distance = 0
        go(target + w.direction)
      }
    }
    const stage = section.current
    stage.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      stage.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  })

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
      const pull = .1 * Math.tanh(6 * dx / drag.width)
      section.current.style.setProperty('--pull', pull)
    }
  }
  function end(e) {
    const drag = gesture.current
    if (drag?.id !== e.pointerId) return
    delete section.current.dataset.dragging
    section.current.style.removeProperty('--pull')
    gesture.current = null
    if (!drag.active) return
    suppress.current = Date.now() + 260
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    const flick = e.pointerType === 'touch' && e.timeStamp - drag.time < 130 && Math.abs(dx) >= 25
    if (e.type === 'pointerup' && Math.abs(dx) > Math.abs(dy) * 1.2 && (Math.abs(dx) > 38 || flick)) {
      go(target + (dx < 0 ? 1 : -1))
    }
  }
  return <section ref={section} className="stage" data-id={active.id} aria-label={ui.showcaseSlides}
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
        const incoming = waiting && i === target
        if (i !== current && !incoming && (waiting || previous?.index !== i || previous.dark !== dark)) return null
        const state = i === current ? 'is-current' : incoming ? 'is-loading' : 'is-out'
        return <div className={'stage-frame ' + state} data-id={p.id} key={p.id + dark}>
          <Cover project={p} dark={dark} current={i === current || incoming} onReady={incoming ? showTarget : undefined}
            next={nightCovers[projects[(i + 1) % projects.length].id]} />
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
        <button aria-label={ui.previousSlide} onClick={() => go(target - 1)}><Icon name="left" size={18}/></button>
        <span aria-hidden="true">{pad(target + 1)}</span>
        <label className="stage-track">
          <span aria-hidden="true" style={{width: 100 / projects.length + '%', transform: 'translateX(' + target * 100 + '%)'}} />
          <input type="range" min={1} max={projects.length} value={target + 1}
            aria-label={ui.showcaseSlides} aria-valuetext={pad(target + 1) + ' / ' + pad(projects.length) + ' · ' + projects[target].title}
            onChange={event => go(event.target.valueAsNumber - 1)} />
        </label>
        <span aria-hidden="true">{pad(projects.length)}</span>
        <button aria-label={ui.nextSlide} onClick={() => go(target + 1)}><Icon name="right" size={18}/></button>
      </div>
      <a className="scroll-link caption" href="#/projects"><Icon name="down" size={17}/>{labels[t.lang].scroll}</a>
    </div>
  </section>
}

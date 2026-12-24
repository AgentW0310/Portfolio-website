import React, { useEffect, useRef, useState } from 'react'
import { CopyButton, Icon } from './Marks'
import { pad } from './content'
import { labels } from './labels'
import { jumpCover, jumpHref, jumpImage, jumpPlates, jumpPreview, jumpSources, jumpText } from './jumpData'
import ProjectImage from './ProjectImage'
import useNearViewport from './useNearViewport'

function Honour({ award, note }) {
  const Tag = note ? 'a' : 'div'
  return <Tag className="jump-honour" href={note ? '#jump-notes' : undefined} title={note}>
    <svg viewBox="0 0 60 50" aria-hidden="true" fill="currentColor">
      {[false, true].map(mirror => <g key={String(mirror)} transform={mirror ? 'translate(60 0) scale(-1 1)' : undefined}>
        <path d="M29 46Q2 36 9 12" fill="none" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M9 15Q7 7 15 2Q15 10 9 15M8 23Q1 19 2 10Q8 15 8 23M10 31Q1 27 1 21Q9 24 10 31M15 38Q6 37 3 31Q11 31 15 38M25 44Q15 47 9 40Q18 39 25 44M8 25Q8 16 15 13Q14 20 8 25M11 33Q9 26 15 21Q15 29 11 33M17 39Q12 34 17 29Q20 35 17 39M25 44Q19 41 20 34Q25 37 25 44"/>
      </g>)}
      <path d="M24.8 14h3.4v17h-3.4zm7 0h3.4v17h-3.4z"/>
    </svg>
    <p><strong>{award.rank} <span>{award.category}</span></strong>
      <span>{award.exhibition}</span></p>
  </Tag>
}

function Title({ t, feature = false }) {
  const Heading = feature ? 'h3' : 'h1'
  const [name, type, award] = t.archive[0]
  return <div className="jump-type">
    <p className="jump-kicker caption">{t.lang === 'en' ? type : name + ' · ' + type}<span>TTF</span></p>
    <Heading className="display" lang="en">Jump &amp;<br/>Dance</Heading>
    <Honour award={award} note={feature ? undefined : jumpText[t.lang].notes.link}/>
  </div>
}

// The contact shadow is a separate transparent render from the same camera.
function Rabbit({ name }) {
  const hero = name === jumpCover
  const [previewReady, setPreviewReady] = useState(false)
  const [ready, setReady] = useState(false)
  const preview = hero && !ready && location.protocol !== 'file:' && !navigator.connection?.saveData
  return <div className={'jump-art ' + (hero ? 'jump-leap' : 'jump-flight')} data-lit={ready || previewReady || undefined} aria-hidden="true">
    {preview && <ProjectImage className="jump-preview" alt="" src={jumpPreview} fetchPriority="high"
      onLoad={() => setPreviewReady(true)}/>}
    <ProjectImage className="jump-shadow" alt="" src={jumpImage(name + '-shadow')} loading={hero ? 'eager' : 'lazy'}/>
    <ProjectImage className="jump-body" alt="" src={jumpImage(name)} loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : 'auto'} onLoad={async ({ currentTarget }) => {
        if (preview) await currentTarget.decode?.().catch(() => {})
        setReady(true)
      }}/>
  </div>
}

export function JumpFeature({ t }) {
  return <a className="jump-feature" data-reveal="" href={jumpHref}>
    <Rabbit name="flight"/>
    <div className="jump-feature-copy">
      <Title t={t} feature/>
      <span className="text-link">{t.ui.viewProject}<Icon/></span>
    </div>
  </a>
}

function ExhibitionNotes({ notes }) {
  function source(key) {
    return <a href={jumpSources[key]} target="_blank" rel="noopener noreferrer">{notes[key]}<Icon size={14}/></a>
  }
  return <aside className="jump-notes" id="jump-notes" tabIndex={-1} aria-label={notes.link}>
    <div>
      <h2>{notes.competition}</h2>
      <p>{notes.entry}</p>
      <div>{source('ttf')}{source('selection')}</div>
    </div>
    <div>
      <h2>{notes.programme}</h2>
      <p>{notes.context}</p>
      <div>{source('interview')}{source('exhibition')}</div>
    </div>
  </aside>
}

function Study({ className, src, alt = '', enabled = true }) {
  const frame = useRef(null)
  const near = useNearViewport(frame)
  return <span className={className} ref={frame}>
    {enabled && near && <ProjectImage src={src} alt={alt} loading="lazy" fetchPriority="low"
      onLoad={event => { event.currentTarget.dataset.loaded = '' }}/>}
  </span>
}

export default function JumpDance({ t, view }) {
  const copy = jumpText[t.lang]
  const [reading, setReading] = useState(false)
  useEffect(() => {
    if (reading) return
    // Check after navigation restores the new page's position. A scroll event
    // from the previous page can still arrive when this hero is at the top.
    const begin = () => { if (window.scrollY > 0) setReading(true) }
    const frame = requestAnimationFrame(begin)
    window.addEventListener('scroll', begin, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', begin)
    }
  }, [reading])
  const [name] = t.archive[0]
  const l = labels[t.lang]
  const items = jumpPlates.map((code, index) => ({
    src: jumpImage(code), alt: copy.plates[index], caption: copy.plates[index],
  }))
  function plate(number) {
    const item = items[number - 1]
    const wide = number === 1 || number === 6 || number === 9
    return <button type="button" data-reveal="" data-jump-plate={number}
      aria-label={l.enlarge + ' · ' + pad(number) + ' · ' + item.caption}
      onClick={() => view(name, items, number - 1)}>
      <Study className={'jump-print' + (wide ? ' jump-wide' : '')} src={item.src} alt={item.alt} enabled={reading}/>
      <span aria-hidden="true" className="jump-number caption">{pad(number)}<Icon name="expand" size={16}/></span>
    </button>
  }

  return <article className="jump-page">
    <header className="jump-hero">
      <Title t={t}/>
      <Rabbit name={jumpCover}/>
      <div className="jump-controls">
        <a className="jump-back" href="#/further-work"><Icon name="left" size={19}/>{t.archiveTitle}</a>
        <a className="jump-series" href="#jump-series" onFocus={() => setReading(true)} onPointerEnter={() => setReading(true)}>
          {copy.series} <span>({pad(items.length)})</span><Icon name="down" size={19}/>
        </a>
      </div>
    </header>

    <section className="jump-gallery" id="jump-series" tabIndex={-1} aria-label={copy.series}>
      <div className="jump-open">
        {plate(1)}
        <div className="jump-writing" data-reveal="">
          <h2 className="caption">{l.details}</h2>
          <p>{copy.statement}</p>
        </div>
      </div>
      <ExhibitionNotes notes={copy.notes}/>
      <div className="jump-pair jump-near">{plate(2)}{plate(3)}</div>
      <div className="jump-break">
        <Study className="jump-art jump-ears" src={jumpImage('ears')}/>
        <div className="jump-writing" data-reveal="">
          <h2 className="caption">{copy.angle}</h2>
          <p>{copy.second}</p>
        </div>
      </div>
      <div className="jump-pair jump-axes">{plate(4)}{plate(5)}</div>
      {plate(6)}
      <div className="jump-pair jump-far">{plate(7)}{plate(8)}</div>
      {plate(9)}
    </section>

    <div className="jump-return">
      <Study className="jump-art jump-fold" src={jumpImage('fold')}/>
      <a href="#/further-work" className="display"><Icon name="left"/>{t.archiveTitle}</a>
      {location.protocol !== 'file:' && <CopyButton icon="link" label={l.share} success={l.shared} value={location.href}/>}
    </div>
  </article>
}

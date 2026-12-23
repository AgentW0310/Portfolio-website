import React, { useEffect, useState, useRef } from 'react'
import { labels } from './labels'
import { pad } from './content'
import { Icon, CopyButton } from './Marks'
import { describeImage } from './descriptions'
import ProjectImage, { imageProps } from './ProjectImage'

function Photograph({ item, open, t, lead = false, wide = false }) {
  const lens = useRef(null)
  // Only request the large detail file when a visitor inspects the object.
  function inspect(e) {
    if (e.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const glass = lens.current
    const bounds = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - bounds.left
    const y = e.clientY - bounds.top
    const zoom = 2.35
    if (glass.hidden) glass.hidden = false
    const r = glass.offsetWidth / 2
    glass.style.backgroundImage = 'url("' + imageProps(item.src).src + '")'
    glass.style.backgroundSize = bounds.width * zoom + 'px ' + bounds.height * zoom + 'px'
    glass.style.backgroundPosition = (r - x * zoom) + 'px ' + (r - y * zoom) + 'px'
    glass.style.transform = 'translate(' + (x-r) + 'px,' + (y-r) + 'px)'
  }
  const hide = () => { if (lens.current) lens.current.hidden = true }
  return <button className="photograph" onClick={() => { hide(); open(item) }}
    onPointerMove={lead ? inspect : undefined} onPointerLeave={lead ? hide : undefined}
    aria-label={labels[t.lang].enlarge + ' · ' + item.alt}>
    <ProjectImage src={item.src} alt={item.alt} sizes={wide ? '92vw' : '(max-width:760px) 92vw, 48vw'}
      loading={lead ? 'eager' : 'lazy'} fetchPriority={lead ? 'high' : 'auto'}/>
    {lead && <span hidden className="loupe" aria-hidden="true" ref={lens}/>}
    <span className="enlarge"><Icon name="expand" size={17}/></span>
  </button>
}

function Film({ project, t }) {
  const [play, setPlay] = useState(false)
  return <section className="film">
    <div className="film-stage">
      {play ? <iframe src={'https://www.youtube-nocookie.com/embed/' + project.videoId + '?autoplay=1&rel=0'}
        title={t.ui.gameDocumentation} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>
      : <button onClick={() => setPlay(true)} aria-label={labels[t.lang].play}>
          <ProjectImage src={project.media[6]} alt="" loading="lazy" sizes="90vw"/>
          <span><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path fill="currentColor" d="M5 2 24 13 5 24z"/></svg></span>
        </button>}
    </div>
    <a className="text-link" href={'https://youtu.be/' + project.videoId} target="_blank" rel="noreferrer">{t.ui.gameDocumentation} · YouTube<Icon size={16}/></a>
  </section>
}

function Gestures({ project, items, t, open }) {
  const [index, setIndex] = useState(0)
  const { title, intro, steps } = project.experience
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.gesture'))
    function sync() {
      let active = 0
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].getBoundingClientRect().top > innerHeight * .38) break
        active = i
      }
      setIndex(active)
    }
    sync()
    window.addEventListener('scroll', sync, {passive:true})
    return () => window.removeEventListener('scroll', sync)
  }, [])
  return <>
    <div className="gestures">
      <div className="gesture-guide">
        <h2>{title}</h2>
        <p>{intro}</p>
        <nav aria-label={title}>
          {steps.map((step, i) => <a href={'#gesture-' + i} key={step.name} aria-current={i === index ? 'step' : undefined}>
            <span className="caption">{pad(i+1)}</span>{step.name}<small>{step.verb}</small>
          </a>)}
        </nav>
      </div>
      <div>
        {steps.map(({name, note, photos, verb}, i) => <section key={name} className="gesture" id={'gesture-'+i} tabIndex={-1}>
          <h3><span className="caption">{pad(i+1)} / 06</span>{name} <i>{verb}</i></h3>
          <p>{note}</p>
          <div className={'gesture-images count-'+photos.length}>
            {photos.map(({src}, j) => <Photograph key={src} item={items.find(item => item.src === src)} open={open} t={t} wide={j === 0}/>)}
          </div>
        </section>)}
      </div>
    </div>
    <section className="process">
      <h2>{project.narrative.heading}</h2>
      <div>{project.narrative.sections.map(({heading, body}) => <div key={heading} data-reveal=""><h3>{heading}</h3><p>{body}</p></div>)}</div>
    </section>
    <p className="credit">{project.photoCredit}</p>
  </>
}

// Both source photographs remain individually accessible in the viewer.
function Comparison({ pair, t, open }) {
  const [split, setSplit] = useState(57)
  const l = labels[t.lang]
  return <figure className="comparison wide" data-reveal="">
    <div className="compare-view" style={{ '--split': split + '%' }}>
      {pair.map(photo => <ProjectImage key={photo.src} src={photo.src} alt={photo.alt} sizes="78vw" loading="lazy"/>)}
      <span className="handle"><Icon name="left" size={14}/><Icon name="right" size={14}/></span>
      <input type="range" min="0" max="100" value={split} aria-label={l.compare}
        aria-valuetext={l.folded+' '+split+'% · '+l.extended+' '+(100-split)+'%'}
        onChange={e => setSplit(Number(e.target.value))}/>
    </div>
    <figcaption>
      <button onClick={() => open(pair[0])}><Icon name="expand" size={14}/>{l.folded}</button>
      <span>{l.compare}</span>
      <button onClick={() => open(pair[1])}>{l.extended}<Icon name="expand" size={14}/></button>
    </figcaption>
  </figure>
}

// Position full-width spreads by the zero-based index in each curated sequence.
const spreads = {
  'forbidden-fruit': [2], flow: [2], peeping: [2], 'dantes-game': [8, 13],
  ring: [0], cap: [2], dunhuang: [4],
}

function Sequence({ items, count, t, open, project }) {
  return <>
    {project.videoId && <Film project={project} t={t}/>}
    <section className="sequence">
      <header className="sequence-label caption"><h2>{labels[t.lang].photos}</h2><span>{pad(count)}</span></header>
      <div className="sequence-grid">
        {items.map((item, i) => {
          if (project.id === 'peeping' && i === 3) return null
          if (project.id === 'peeping' && i === 2) {
            return <Comparison key={item.src} pair={items.slice(2, 4)} open={open} t={t}/>
          }
          const wide = spreads[project.id]?.includes(i) || false
          const { width, height } = imageProps(item.src)
          const portrait = height > width * 1.2 && (project.id !== 'peeping' && project.id !== 'forbidden-fruit')
          return <React.Fragment key={item.src}>
            <figure data-reveal="" className={(wide ? 'wide ' : '')+(portrait ? 'portrait' : '')}>
              <Photograph item={item} open={open} wide={wide} t={t}/>
              <figcaption>{pad(count-items.length+i+1)}{item.caption && <span>{item.caption}</span>}</figcaption>
            </figure>
            {i === 1 && project.details && <div className="notes" data-reveal="">
              <h2 className="caption">{labels[t.lang].details}</h2>
              <div>{project.details.map((paragraph, j) => <p key={j}>{paragraph}</p>)}</div>
            </div>}
          </React.Fragment>
        })}
      </div>
    </section>
  </>
}

export default function Case({ project, t, view }) {
  const personal = !!project.statement
  const all = personal ? t.projects : t.commissions
  const n = all.indexOf(project)
  const next = all[(n + 1) % all.length]
  const prev = all[(n + all.length - 1) % all.length]
  const back = personal ? '#/projects' : '#/commercial'
  const l = labels[t.lang]
  const [variant, setVariant] = useState(0)
  const photos = project.experience
    ? project.experience.steps.flatMap(step => step.photos.map(item => ({ ...item, caption: step.name + ' · ' + step.verb })))
    : project.media.map((src, i) => ({
        src, alt: describeImage(src, t.lang) || project.title,
        caption: project.id === 'hunger' ? (i % 2 ? t.ui.tigersEye : t.ui.grayZircon) : undefined,
      }))
  const coverIndex = { 'forbidden-fruit': 1, flow: 2, 'dantes-game': 14, peeping: 6, cap: 1 }
  const cover = photos[coverIndex[project.id] ?? 0]
  const items = project.experience ? photos : [cover, ...photos.filter(p => p !== cover)]
  const versions = project.id === 'hunger'
  const lead = project.experience ? items.find(i => i.src === project.cover) : items[variant]
  const open = item => view(project.title, items, items.indexOf(item))
  return <article className="case inner">
    <div className="case-toolbar">
      <a href={back}><Icon name="left" size={18}/>{t.nav[personal ? 1 : 2]}</a>
      <div><span>{project.no} / {pad(all.length)}</span>
        {location.protocol !== 'file:' && <CopyButton value={location.href} label={l.share} success={l.shared} icon="link"/>}
      </div>
    </div>
    <header className="case-hero">
      <div className="case-info">
        <div className="caption">{project.type} <span>/</span> {project.year}</div>
        <h1 className="heading">{project.title}</h1>
        <h2>{project.subtitle}</h2>
        <p>{project.statement || project.body}</p>
        {versions && <div className="variants">
          {items.slice(0,2).map((item,i) => <button key={item.src} aria-pressed={variant === i} onClick={() => setVariant(i)}>
            <span/>{item.caption}
          </button>)}
        </div>}
        {items.length > 1
          ? <a className="text-link" href="#sequence">{project.experience?.title || (project.videoId ? t.ui.gameDocumentation : l.photos)}<Icon name="down" size={18}/></a>
          : <button className="text-link" onClick={() => open(lead)}>{l.enlarge}<Icon name="expand" size={18}/></button>}
      </div>
      <Photograph key={lead.src} item={lead} open={open} t={t} lead/>
    </header>
    <div id="sequence" tabIndex={-1}>
      {project.experience
        ? <Gestures items={items} open={open} project={project} t={t}/>
        : items.length > 1 && <Sequence items={items.slice(versions ? 2 : 1)} count={items.length} open={open} project={project} t={t}/>}
    </div>
    <nav className="next" aria-label={t.ui.projectNavigation}>
      <a href={prev.href} aria-label={t.ui.previousProject+' · '+prev.title} className="circle"><Icon name="left"/></a>
      <a href={next.href} className="next-link">
        <span><small className="caption">{t.ui.nextProject}</small>{next.title}</span>
        <ProjectImage src={next.hero || next.cover} alt="" loading="lazy" sizes="20vw"/><Icon name="right" size={40}/>
      </a>
    </nav>
  </article>
}

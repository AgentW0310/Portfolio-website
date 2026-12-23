import React, { useState } from 'react'
import { Icon } from './Marks'
import { labels } from './labels'
import { pad } from './content'
import ProjectImage from './ProjectImage'
import { describeImage } from './descriptions'

function Selected({ t, list, onList, deferGrid }) {
  const l = labels[t.lang]
  return <section className="index section" tabIndex={-1} id="projects">
    <div className="section-heading">
      <h2 className="heading">{t.nav[1]} <sup>({pad(t.projects.length)})</sup></h2>
      <div className="view-switch">
        {['grid', 'list'].map(name => <button key={name} title={l[name]} aria-label={l[name]}
          aria-pressed={list === (name === 'list')} onClick={() => onList(name === 'list')}>
          <Icon name={name} size={19}/></button>)}
      </div>
    </div>
    <div className={list ? 'index-list' : 'index-grid'}>
      {t.projects.map((p, i) => <a key={p.id} href={p.href} className="plate" data-reveal="">
        <div className="plate-image">
          {!deferGrid && <ProjectImage src={p.indexCover} alt="" loading="lazy"
            sizes={list ? '130px' : i === 4 ? '92vw' : '(min-width: 761px) 45vw, 91vw'}/>}
          <span className="hover-arrow"><Icon size={30}/></span>
        </div>
        <div className="plate-info">
          <span className="plate-no caption">{p.no}</span>
          <div><h3>{p.title}</h3><p>{p.type}</p></div>
          <span className="plate-year">{p.year}</span>
          <Icon size={22}/>
        </div>
      </a>)}
    </div>
  </section>
}

function Commercial({ t }) {
  const [hover, setHover] = useState(0)
  const current = t.commissions[hover]
  return <section id="commercial" className="commercial section" tabIndex={-1}>
    <header className="section-heading">
      <h2 className="heading">{t.nav[2]} <sup>({pad(t.commissions.length)})</sup></h2>
      <p>{t.commercialIntro}</p>
    </header>
    <div className="brand-index" data-reveal="">
      <div className="brand-photo" aria-hidden="true">
        {t.commissions.map(c => <ProjectImage src={c.cover} key={c.id} loading="lazy" alt=""
          className={current === c ? 'visible' : ''} sizes="44vw"/>)}
      </div>
      <div className="brand-links">
        {t.commissions.map((c, i) => <a key={c.id} href={c.href} className={hover === i ? 'active' : ''}
          onFocus={() => setHover(i)} onPointerEnter={() => setHover(i)}>
          <ProjectImage alt="" src={c.cover} loading="lazy" sizes="90px"/>
          <span className="caption">{c.no}</span><h3>{c.title}</h3>
          <span className="brand-year">{c.year}</span><Icon/>
        </a>)}
      </div>
    </div>
  </section>
}

function Archive({ t, view }) {
  const items = t.archive.map(([name, type, note, src]) => ({
    src, alt: describeImage(src, t.lang) || name, caption: name + ' · ' + note,
  }))
  return <section className="archive section">
    <h2 className="heading">{t.archiveTitle}</h2>
    <div className="archive-items">
      {t.archive.map(([name, type, note, src], i) => <button key={src} data-reveal="" onClick={() => view(t.archiveTitle, items, i)}>
        <div className="plate-image"><ProjectImage src={src} alt="" sizes="(min-width: 761px) 30vw, 90vw" loading="lazy"/></div>
        <h3>{name}<Icon name="expand" size={16}/></h3>
        <p>{note}</p>
      </button>)}
    </div>
  </section>
}

export default function Index({ t, list, onList, view, deferGrid }) {
  const l = labels[t.lang]
  return <>
    <Selected t={t} list={list} onList={onList} deferGrid={deferGrid}/>
    <Commercial t={t}/>
    <Archive t={t} view={view}/>
    <section className="profile-teaser section" data-reveal="">
      <ProjectImage loading="lazy" alt={t.ui.portrait} src="/assets/profile-zhuangwei.png" sizes="30vw"/>
      <div>
        <p>{l.intro}</p>
        <a className="text-link" href="#/about">{l.profile}<Icon/></a>
      </div>
    </section>
  </>
}

import React, { useState } from 'react'
import { Icon } from './Marks'
import { labels } from './labels'
import { pad } from './content'
import ProjectImage from './ProjectImage'
import { JumpFeature } from './JumpDance'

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

function Archive({ t }) {
  return <section className="archive section" id="further-work" tabIndex={-1}>
    <div className="section-heading">
      <h2 className="heading">{t.archiveTitle} <sup>({pad(t.archive.length)})</sup></h2>
    </div>
    <JumpFeature t={t}/>
  </section>
}

export default function Index({ t, list, onList, deferGrid }) {
  const l = labels[t.lang]
  return <>
    <Selected t={t} list={list} onList={onList} deferGrid={deferGrid}/>
    <Commercial t={t}/>
    <Archive t={t}/>
    <section className="profile-teaser section" data-reveal="">
      <ProjectImage loading="lazy" alt={t.ui.portrait} src="/assets/profile-zhuangwei.png" sizes="30vw"/>
      <div>
        <p>{l.intro}</p>
        <a className="text-link" href="#/about">{l.profile}<Icon/></a>
      </div>
    </section>
  </>
}

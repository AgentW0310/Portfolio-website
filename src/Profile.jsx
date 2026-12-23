import React from 'react'
import { Icon, Mark, CopyButton } from './Marks'
import { labels } from './labels'
import ProjectImage from './ProjectImage'

export function Profile({ t }) {
  return <article className="profile inner">
    <header>
      <span className="caption">{t.nav[3]}</span>
      <h1 lang="en" className="heading">Zhuangwei Liu</h1>
    </header>
    <div className="bio">
      <ProjectImage src="/assets/profile-zhuangwei.png" sizes="(max-width:760px) 85vw, 38vw" alt={t.ui.portrait} fetchPriority="high"/>
      <div>
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutBody}</p>
        <p>{t.aboutSecond}</p>
        <a className="text-link" href="#contact">{t.ui.getInTouch}<Icon/></a>
      </div>
    </div>
    <section className="profile-section">
      <h2>{t.experience}</h2>
      <div>{t.exp.map(([name,role,date]) => <div className="cv-row" key={name} data-reveal="">
        <div><h3>{name}</h3><p>{role}</p></div><span>{date}</span>
      </div>)}</div>
    </section>
    <section className="profile-section">
      <h2>{labels[t.lang].making}</h2>
      <div className="skills">{t.strengths.map(([num,name,desc]) => <div key={num} data-reveal="">
        <span className="caption">{num}</span><h3>{name}</h3><p>{desc}</p>
      </div>)}</div>
    </section>
    <section className="profile-section">
      <h2>{t.ui.personalStatement}</h2>
      <details className="personal">
        <summary>{t.autobiographyTitle}<Icon name="plus" size={25}/></summary>
        {t.autobiography.map((paragraph,i) => <p key={i}>{paragraph}</p>)}
      </details>
    </section>
  </article>
}

export function Footer({ t }) {
  const l = labels[t.lang]
  return <footer id="contact" tabIndex={-1}>
    <div className="footer-top">
      <span className="caption">{t.endSmall}</span>
      <a href="#top" className="caption">{t.ui.backToTop}<Icon name="up" size={15}/></a>
    </div>
    <div className="footer-body">
      <a href={'mailto:' + t.email} className="footer-main">{t.ui.getInTouch}<Icon size="0.68em"/></a>
      <div className="footer-social">
        <div><a href={'mailto:' + t.email}>{t.email}</a><CopyButton label={l.copy} success={l.copied} value={t.email}/></div>
        <a href={'https://www.instagram.com/' + t.instagram + '/'} target="_blank" rel="noreferrer">Instagram<Icon size={16}/></a>
      </div>
    </div>
    <div className="footer-bottom">
      <a href="#/" aria-label={t.ui.backHome}><Mark/></a>
      <span>{t.based}</span><span>{t.copyright}</span>
    </div>
  </footer>
}

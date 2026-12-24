import React, { useEffect, useRef, useState } from 'react'
import { Icon, Mark } from './Marks'
import { languageOptions } from './locales'
import { labels } from './labels'
import { jumpHref } from './jumpData'

function Picker({ name, open, setPicker, title, current, options, onSelect, children }) {
  const wrapper = useRef()
  const toggle = useRef()
  const popup = useRef()
  const firstFocus = useRef(null)
  const selected = options.find(option => option.key === current)
  const label = selected.label ? selected.label + ' · ' + title : title + ' · ' + selected.name

  function dismiss() {
    setPicker(null)
    toggle.current.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    if (firstFocus.current !== null) {
      popup.current.children[firstFocus.current].focus()
      firstFocus.current = null
    }
    const outside = e => { if (!wrapper.current.contains(e.target)) setPicker(null) }
    const escape = e => { if (e.key === 'Escape') dismiss() }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open, setPicker])

  function navigate(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    const { key } = event
    if (key !== 'ArrowDown' && key !== 'ArrowUp' && !(open && (key === 'Home' || key === 'End'))) return
    event.preventDefault()
    const count = options.length
    if (!open) {
      firstFocus.current = key === 'ArrowDown' ? 0 : count - 1
      setPicker(name)
      return
    }
    const buttons = Array.from(popup.current.children)
    const index = buttons.indexOf(event.target)
    if (key === 'Home' || (index < 0 && key === 'ArrowDown')) buttons[0].focus()
    else if (key === 'End' || index < 0) buttons[count - 1].focus()
    else buttons[(index + (key === 'ArrowDown' ? 1 : -1) + count) % count].focus()
  }

  return <div className={name} ref={wrapper} onKeyDown={navigate}>
    <button className={name + '-button'} ref={toggle} aria-label={label} title={label}
      aria-expanded={open} aria-controls={open ? name + '-options' : undefined}
      onClick={() => setPicker(open ? null : name)}>{children}</button>
    {open && <div className={'languages ' + name + '-options'} id={name + '-options'} ref={popup}
      role="group" aria-label={title}>
      {options.map(o => <button key={o.key} lang={name === 'locale' ? o.key : undefined}
        data-mode={name === 'appearance' ? o.key : undefined} aria-pressed={current === o.key}
        onClick={() => { onSelect(o.key); dismiss() }}>
        {o.icon && <Icon name={o.icon} size={17}/>}
        <span>{o.name}</span>
        {current === o.key && <Icon name="check" size={14}/>}
      </button>)}
    </div>}
  </div>
}

export default function Header({ t, select, home, route, darkCover, appearance, chooseAppearance }) {
  const [solid, setSolid] = useState(window.scrollY > 32)
  const [picker, setPicker] = useState(null)
  const theme = labels[t.lang].theme
  const menu = useRef()
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 32)
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [route])
  useEffect(() => { menu.current.close(); setPicker(null) }, [route])
  const currentLanguage = languageOptions.find(o => o.key === t.lang)
  const current = route === jumpHref ? '#/further-work' : route
  const links = [
    ['#/projects', t.nav[1]], ['#/commercial', t.nav[2]],
    ['#/further-work', t.archiveTitle], ['#/about', t.nav[3]],
  ].map(([href, name]) =>
    <a key={href} className="menu-link" href={href} aria-current={current === href ? 'location' : undefined}>{name}</a>)
  const contact = <a className="menu-link contact-link" href="#contact">{t.contact}<Icon size={14}/></a>
  return <>
    <a href="#main" className="skip">{labels[t.lang].skip}</a>
    <header className={'mast' + (!home || solid ? ' mast-solid' : darkCover ? ' mast-inverse' : '')}>
      <a href="#/" className="brand" aria-label={'Zhuangwei Liu · ' + t.nav[0]}><Mark signature/></a>
      <nav className="mast-center" aria-label={t.ui.mainNavigation}>{links}</nav>
      <div className="mast-end">
        <Picker name="appearance" open={picker === 'appearance'} setPicker={setPicker}
          title={theme.title} current={appearance} onSelect={chooseAppearance}
          options={['system', 'light', 'dark'].map(key => ({ key, icon: key, name: theme[key] }))}>
          <Icon name={appearance}/>
        </Picker>
        <Picker name="locale" open={picker === 'locale'} setPicker={setPicker}
          title={t.ui.language} current={t.lang} onSelect={select} options={languageOptions}>
          {currentLanguage.label} <Icon name="chevron" size={14}/>
        </Picker>
        {contact}
        <button className="mobile-toggle" aria-label={labels[t.lang].menu}
          onClick={() => menu.current.showModal()}><Icon name="menu" size={26}/></button>
      </div>
    </header>
    <dialog ref={menu} className="mobile-sheet" aria-label={t.ui.mainNavigation}>
      <div className="sheet-header"><Mark signature/><button className="circle" aria-label={t.ui.closeMenu}
        onClick={() => menu.current.close()}><Icon name="close"/></button></div>
      <nav onClick={e => { if (e.target.closest('a')) menu.current.close() }}>
        <a className="menu-link" href="#/">{t.nav[0]}</a>{links}{contact}
      </nav>
      <a className="sheet-email" href={'mailto:' + t.email}>{t.email}</a>
    </dialog>
  </>
}

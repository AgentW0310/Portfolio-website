import React, { useCallback, useEffect, useLayoutEffect, useState, useRef } from 'react'
import { flushSync } from 'react-dom'
import { copy } from './content'
import { detectInitialLanguage } from './locales'
import Header from './Header'
import Showcase from './Showcase'
import Index from './Index'
import { Profile, Footer } from './Profile'
import Case from './Case'
import JumpDance from './JumpDance'
import { jumpHref, jumpText } from './jumpData'
import Viewer from './Viewer'
import useTheme from './useTheme'
import pageTransition from './pageTransition'

const motion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches
const homeRoutes = ['#/', '#/projects', '#/commercial', '#/further-work']
const isSection = route => route !== '#/' && homeRoutes.includes(route)
const hash = () => location.hash || '#/'

function jump(id, animate) {
  const target = document.getElementById(id === 'top' ? 'main' : id)
  target?.focus({ preventScroll: true })
  const behavior = animate && motion() ? 'smooth' : 'instant'
  if (id === 'main' || id === 'top') window.scrollTo({ top: 0, behavior })
  else target?.scrollIntoView({ behavior })
}

// Use real anchors throughout. Store page position on the entry it belongs to.
function useNavigation(route, navigate, closeViewer) {
  const lastRoute = useRef(route)
  useLayoutEffect(() => {
    if (isSection(route)) jump(route.slice(2), false)
    function visit(next, pop) {
      const prev = lastRoute.current
      const samePage = homeRoutes.includes(prev) && homeRoutes.includes(next)
      const restore = pop ? history.state?.scroll : undefined
      const update = () => {
        lastRoute.current = next
        flushSync(() => { closeViewer(null); navigate(next) })
        if (typeof restore === 'number') {
          document.getElementById('main')?.focus({ preventScroll: true })
          window.scrollTo({ top: restore, behavior: 'instant' })
        } else {
          jump(isSection(next) ? next.slice(2) : 'main', samePage)
        }
      }
      if (!samePage && document.startViewTransition && motion()) pageTransition(update)
      else update()
    }
    function click(event) {
      const link = event.target.closest('a[href^="#"]')
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      const next = link.getAttribute('href')
      event.preventDefault()
      if (!next.startsWith('#/')) return jump(next.slice(1), true)
      if (next !== hash()) {
        history.replaceState({ scroll: window.scrollY }, '')
        history.pushState(null, '', next === '#/' ? location.pathname + location.search : next)
      }
      visit(next, false)
    }
    function pop() { visit(hash(), true) }
    document.addEventListener('click', click)
    window.addEventListener('popstate', pop)
    return () => {
      document.removeEventListener('click', click)
      window.removeEventListener('popstate', pop)
    }
  }, [])
}

export default function App() {
  const { mode, choose, theme } = useTheme()
  const [lang, setLang] = useState(detectInitialLanguage)
  const [slide, setSlide] = useState(0)
  const [list, setList] = useState(false)
  const [route, setRoute] = useState(hash)
  const [deferGrid, setDeferGrid] = useState(() => theme === 'dark' && route === '#/' && window.scrollY === 0)
  const unlockGrid = useCallback(() => setDeferGrid(false), [])
  const [viewer, setViewer] = useState(null)
  const t = copy[lang]
  const selected = [...t.projects, ...t.commissions].find(p => p.href === route)
  const profile = route === '#/about'
  const rabbit = route === jumpHref
  const home = !selected && !profile && !rabbit
  useNavigation(route, setRoute, setViewer)
  // Native lazy loading starts several cards below the fold on phones.
  // Give the first night photograph the connection until it arrives or the visitor scrolls.
  useEffect(() => {
    if (!deferGrid) return
    window.addEventListener('scroll', unlockGrid, { passive: true, once: true })
    return () => window.removeEventListener('scroll', unlockGrid)
  }, [deferGrid, unlockGrid])
  useEffect(() => {
    document.documentElement.lang = t.ui.htmlLang
    try { localStorage.setItem('portfolio-language', lang) } catch { /* private browsing */ }
  }, [lang, t])
  useEffect(() => {
    const titles = {
      '#/projects': t.nav[1], '#/commercial': t.nav[2], '#/about': t.nav[3],
      '#/further-work': t.archiveTitle, [jumpHref]: t.archive[0][0],
    }
    const title = selected?.title || titles[route]
    document.title = title ? title + ' — Zhuangwei Liu' : 'Zhuangwei Liu — ' + t.ui.professionalTitle
    document.querySelector('meta[name="description"]').content = rabbit
      ? jumpText[t.lang].statement : selected?.statement || selected?.body || t.aboutBody
  }, [route, t, selected, rabbit])
  useEffect(() => {
    if (!motion() || !window.IntersectionObserver) return
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('arrive')
        reveal.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -4% 0px' })
    document.querySelectorAll('[data-reveal]').forEach(el => reveal.observe(el))
    return () => reveal.disconnect()
  }, [route, list])
  const view = (title, items, initialIndex) => setViewer({ title, items, initialIndex })
  return <>
    <Header t={t} select={setLang} home={home || rabbit} darkCover={home && t.projects[slide].id === 'dantes-game'}
      route={route} appearance={mode} chooseAppearance={choose}/>
    <main id="main" tabIndex={-1}>
      {home && <>
        <Showcase t={t} current={slide} change={setSlide} dark={theme === 'dark'} onReady={unlockGrid}
          deferCover={route === '#/further-work'}/>
        <Index t={t} list={list} onList={setList} deferGrid={deferGrid && route === '#/' && theme === 'dark'}/>
      </>}
      {selected && <Case key={selected.id} project={selected} t={t} view={view}/>}
      {rabbit && <JumpDance t={t} view={view}/>}
      {profile && <Profile t={t}/>}
    </main>
    <Footer t={t}/>
    {viewer && <Viewer {...viewer} language={lang} onClose={() => setViewer(null)}/>}
  </>
}

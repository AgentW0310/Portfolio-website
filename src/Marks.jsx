import React, { useState, useRef, useEffect } from 'react'

export function Mark() {
  return <svg className="mark" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55">
    {Array.from({length: 7}, (_, i) => (
      <ellipse key={i} cx="26" cy="26" rx="11.25" ry="24" transform={'rotate(' + i * 180 / 7 + ' 26 26)'} />
    ))}
  </svg>
}

const icons = {
  system: 'M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 1 0 0-19Z',
  light: 'M12 6.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11Z M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1m0-15.6-2.1 2.1M6.3 17.7l-2.1 2.1',
  dark: 'M21.5 14.1A9.7 9.7 0 0 1 9.9 2.5a9.7 9.7 0 1 0 11.6 11.6Z',
  diagonal: 'M4 20 20 4 M5 4h15v15',
  left: 'M22 12H2m9-9-9 9 9 9',
  right: 'M2 12h20m-9-9 9 9-9 9',
  down: 'M12 1v22M4 15l8 8 8-8',
  up: 'M12 23V1M4 9l8-8 8 8',
  chevron: 'm5 9 7 7 7-7',
  plus: 'M12 3v18M3 12h18',
  close: 'M3 3l18 18M3 21 21 3',
  grid: 'M2 2h7v7H2zM15 2h7v7h-7zM2 15h7v7H2zM15 15h7v7h-7z',
  list: 'M1 4h22M1 12h22M1 20h22',
  copy: 'M3 15V3h12v3M9 9h12v12H9z',
  check: 'm2 13 6 6L22 5',
  menu: 'M0 8h24M0 16h24',
  expand: 'M2 9V2h7m6 0h7v7M2 15v7h7m6 0h7v-7',
  link: 'M8 10 5 13A4.25 4.25 0 0 0 11 19L14 16M10 8l3-3a4.25 4.25 0 0 1 6 6l-3 3M8 16l8-8',
}

export function Icon({ name = 'diagonal', size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round">
    <path d={icons[name]} />
    {name === 'system' && <path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" fill="currentColor" stroke="none"/>}
  </svg>
}

export function CopyButton({ label, success, value, icon = 'copy' }) {
  const [status, setStatus] = useState('')
  const reset = useRef()
  useEffect(() => () => clearTimeout(reset.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus(success)
      clearTimeout(reset.current)
      reset.current = setTimeout(() => setStatus(''), 1900)
    } catch {
      window.prompt(label, value)
    }
  }
  return <button className="copy-btn" onClick={copy} aria-label={status || label} title={label}>
    <Icon name={status ? 'check' : icon} size={20} />
    <span role="status">{status}</span>
  </button>
}

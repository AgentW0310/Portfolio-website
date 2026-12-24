import React, { useState, useRef, useEffect } from 'react'

// ZL v2. Keep the outlined wordmark and the monogram on their original grid.
export function Mark({ signature = false }) {
  return <svg className={signature ? 'mark mark-signature' : 'mark'}
    viewBox={signature ? '0 0 763.027 100' : '0 0 134 100'}
    aria-hidden="true" focusable="false" fill="currentColor">
    <path d="M6 0H89C99.6 0 104 2.9 104 9C104 9.56528 103.9658 10.09034 103.90226 10.58443C103.83873 11.07851 103.74593 11.54173 103.62662 11.98474C103.50732 12.42775 103.36146 12.8507 103.18948 13.2636C103.0175 13.67649 102.81927 14.07937 102.59436 14.47994C102.36944 14.8805 102.11776 15.2787 101.83965 15.68C101.56154 16.08131 101.25699 16.48565 100.92779 16.89739C100.2694 17.72088 99.5117 18.57356 98.68208 19.48985C96.19992 22.23135 93.57053 25.00622 90.84896 27.82908C88.1274 30.65194 85.31368 33.52282 82.46285 36.45774C76.76119 42.32758 70.91094 48.45293 65.3525 54.9731C59.79405 61.49326 54.52652 68.40907 49.99862 75.86654C47.73466 79.59528 45.65586 83.45949 43.81998 87.47634C41.9841 91.49319 40.39121 95.66276 39.09974 100H0C25 66 78 27 78 12C78 6.7 73 5 59 5H6Z"/>
    <path d="M108.5 9C110 22 95.5 32.3 95.5 41V75C95.5 89 102 92.5 116 92.5H134V100H43.80581C45.07652 95.96117 46.62367 92.06695 48.39893 88.29943C50.1742 84.53192 52.17765 80.89118 54.36026 77.36131C58.72547 70.30159 63.80821 63.68562 69.2036 57.39353C74.59898 51.10145 80.3062 45.13399 85.91278 39.36459C88.71607 36.47989 91.49417 33.64455 94.19554 30.8414C96.8969 28.03825 99.52155 25.26734 102.01792 22.51015C102.8633 21.57644 103.6806 20.66046 104.44252 19.7075C104.82348 19.23101 105.19042 18.74518 105.53828 18.24322C105.88615 17.74127 106.21493 17.22311 106.51814 16.6831C106.82135 16.14308 107.09891 15.58116 107.34353 14.99387C107.58815 14.40658 107.79971 13.79398 107.97181 13.15493C108.14391 12.51587 108.27651 11.85051 108.36551 11.15836C108.45452 10.46622 108.5 9.7474 108.5 9Z"/>
    {signature && <g fillRule="evenodd" transform="translate(184 30.55) scale(0.389)">
      <path transform="translate(0 0)" d="M1 0H94V12L20.5 86.2H95V100H0V88L73 13.8H1Z"/>
      <path transform="translate(126 0)" d="M0 0H16V42H84V0H100V100H84V56H16V100H0Z"/>
      <path transform="translate(260 0)" d="M0 0H16V55C16 77.5 29 88 50.5 88C72 88 85 77.5 85 55V0H101V55C101 86 82.5 102 50.5 102C18.5 102 0 86 0 55Z"/>
      <path transform="translate(382 0)" d="M0 100L50 0H68L118 100H100L88 75H30L18 100ZM36.6 61.5H81.4L59 15.5Z"/>
      <path transform="translate(530 0)" d="M0 100V0H17L88 78.5V0H104V100H87L16 21.5V100Z"/>
      <path transform="translate(664 0)" d="M113 31H95.4C90 20 77 12 58.5 12C32.8 12 16.5 27.3 16.5 50C16.5 72.7 32 88 58 88C80 88 96 77 98.2 60H56V46.5H115V50C115 81 93 102 58 102C23 102 0 81 0 50C0 19 23.5 -2 58.5 -2C87 -2 107.3 11.4 113 31Z"/>
      <path transform="translate(804 0)" d="M0 0H17.4L45 80.7L73.8 0H89.2L118 80.7L145.6 0H163L127 100H109.5L81.5 22L53.5 100H36Z"/>
      <path transform="translate(997 0)" d="M0 0H85V13.5H16V42.5H79V56H16V86.5H86V100H0Z"/>
      <path transform="translate(1115 0)" d="M0 0H16V100H0Z"/>
      <path transform="translate(1227.5 0)" d="M0 0H16V86H81V100H0Z"/>
      <path transform="translate(1338.5 0)" d="M0 0H16V100H0Z"/>
      <path transform="translate(1387.5 0)" d="M0 0H16V55C16 77.5 29 88 50.5 88C72 88 85 77.5 85 55V0H101V55C101 86 82.5 102 50.5 102C18.5 102 0 86 0 55Z"/>
    </g>}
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

// See README-GUIDE.md for pinned dependencies and the render command.
const { chromium } = require('playwright-core')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { siLinkedin, siGithub, siKofi } = require('simple-icons')
const font = readFileSync(require.resolve('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).toString('base64')

// Local badges. Keep each label in sync with its link and alt text in the Markdown.
const badges = [
  ['linkedin', siLinkedin, 'Pedro Avelino', '#0A66C2'],
  ['github', siGithub, '4velinux/.github', '#24292F'],
  ['ko-fi', siKofi, 'Ko-fi', '#FF5E5B', '#101014'],
  ['count', 'Projects', '4', '#6325D9'],
  ['kit', 'README', 'kit', '#D7FF38', '#101014'],
]

function drawBadge([id, label, value, color, ink = 'white']) {
  const mark = typeof label === 'string' ? label :
    `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="${label.path}"/></svg>`
  return `<section id="${id}" style="background:${color};color:${ink}">
    <span>${mark}</span><span>${value}</span></section>`
}

const cards = [
  ['Inkognito', 'Format a post', -8, `
    <rect x="19" y="14" width="84" height="92" rx="12" fill="white"/>
    <path d="M36 35h48M36 73h48M36 87h31"/>
    <path d="M34 54h50" stroke="#6325D9" stroke-width="13"/>
    <path d="M88 41v26M83 41h10M83 67h10"/>`],
  ['Insurance widget', 'Track a due date', 7, `
    <rect x="13" y="23" width="96" height="82" rx="12" fill="white"/>
    <path d="M14 48h94M36 14v19M86 14v19"/>
    <text x="61" y="93" text-anchor="middle" fill="#6325D9" stroke="none" font-size="48" font-weight="850">30</text>`],
  ['Preflight', 'Review a tool', 8, `
    <path d="M58 11Q79 26 101 27Q104 89 58 109Q12 89 15 27Q37 26 58 11Z" fill="white"/>
    <circle cx="55" cy="54" r="18" stroke="#6325D9" stroke-width="8"/>
    <path d="M69 68l14 14" stroke="#6325D9" stroke-width="9"/>`],
  ['AI Power Phrases', 'Plan a brief', -6, `
    <path d="M29 18H94Q108 18 108 32V75Q108 89 94 89H55L29 108V89Q13 89 13 75V33Q13 18 29 18Z" fill="white"/>
    <path d="M34 46h51M34 63h29" stroke="#6325D9" stroke-width="9"/>`],
]

async function render() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const page = await browser.newPage({ deviceScaleFactor: 2 })
    await page.setContent(`<style>
      @font-face {font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}
      body {margin:0;font-family:Inter;color:#101014}
      main {display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px;
        width:1080px;background:#101014;border-radius:38px}
      article {display:flex;align-items:center;gap:22px;padding:30px 22px;
        border-radius:26px;background:white}
      article svg {height:130px;width:130px;border-radius:33%;background:#D7FF38}
      article:nth-child(2) svg, article:nth-child(3) svg {background:#6325D9}
      b {font-size:36px;letter-spacing:-1.2px;color:#6325D9}
      div {white-space:nowrap;font-size:43px;line-height:1.22;font-weight:810;letter-spacing:-2.4px}
      section {display:flex;width:max-content;border-radius:5px;overflow:hidden;
        font-size:12px;letter-spacing:-.2px;font-weight:650}
      span {display:flex;align-items:center;height:24px;padding:0 6px}
      span:first-child {color:white;background:#41454D}
      section span:first-child:has(svg) {background:#0002}
      #ko-fi span {color:#101014}
      #github {box-shadow:inset 0 0 0 1px #ffffff60}
    </style>
    <main>${cards.map(([name, task, angle, drawing]) => `
      <article>
        <svg viewBox="0 0 120 120" stroke="#101014" fill="none" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
          <g transform="rotate(${angle} 60 60)">${drawing}</g>
        </svg>
        <div><b>${name}</b><br>${task}</div>
      </article>`).join('')}</main>
    ${badges.map(drawBadge).join('')}`)
    await page.evaluate(() => document.fonts.ready)
    for (const [selector, file] of [['main', 'projects'], ...badges.map(([id]) => ['#' + id, id])]) {
      await page.locator(selector).screenshot({ path: join(__dirname, 'assets', file + '.png'), omitBackground: true })
    }
  } finally {
    await browser.close()
  }
}

render()

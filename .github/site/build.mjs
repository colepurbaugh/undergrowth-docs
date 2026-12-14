// Builds the guide's website from the Markdown pages, in Undergrowth's look.
// The pages stay plain Markdown, still read as they are on github.com; this
// makes a styled copy of each in .github/site/_site/, which GitHub Pages serves
// (.github/workflows/pages.yml runs it on every push to main).
//
// Run: cd .github/site && npm install && npm run build  (then open .github/site/_site/index.html)
//
// What it does to each page:
// - the side menu comes from the front page's three tables, in their order
// - GitHub's > [!TIP] boxes become coloured boxes
// - a table of icons beside text becomes cards; numbered steps become a numbered line
// - "← Guide" at the top becomes the back link, "That's it." a green box
// - links to .md pages go to their .html page, other files to GitHub
// - headings get GitHub's own anchors, so links like #troubleshooting work
// - pictures with a dark version always show the dark one (the site is dark)
// The icons (icons.json) are the dashboard's own, written by
// design/make-guide-icons.mjs in the undergrowth repo.
import { marked } from 'marked'
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, statSync, readdirSync, copyFileSync } from 'node:fs'
import { join, dirname, relative, resolve, posix, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..', '..')
const out = resolve(process.argv[2] ?? join(here, '_site'))
const REPO = 'https://github.com/colepurbaugh/undergrowth-docs'
const ICONS = JSON.parse(readFileSync(join(here, 'icons.json'), 'utf8'))
ICONS['chev-left'] = '<path d="M15 5l-7 7 7 7"/>'
ICONS['chev-right'] = '<path d="M9 5l7 7-7 7"/>'
ICONS['copy'] = '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'
const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] ?? ICONS.more ?? ''}</svg>`

// The side menu's icon for each page. A page not listed gets the leaf.
const PAGE_ICONS = {
  'README.md': 'home',
  'learn/getting-started.md': 'plant', 'learn/fundamental-logic.md': 'mesh', 'learn/walkthroughs.md': 'route',
  'learn/setup-greenhouse.md': 'greenhouse',
  'dashboard/nodes.md': 'sensor', 'dashboard/clusters.md': 'hub', 'dashboard/missions.md': 'flag',
  'dashboard/map.md': 'waypoint', 'dashboard/scenarios.md': 'boat', 'dashboard/logs.md': 'clock',
  'dashboard/data.md': 'archive', 'dashboard/reports.md': 'download', 'dashboard/sharing.md': 'share',
  'dashboard/radios-and-connections.md': 'radio', 'dashboard/manual-override.md': 'hand',
  'install/install-on-linux.md': 'terminal', 'install/install-on-windows.md': 'computer',
  'install/install-on-raspberry-pi.md': 'pi', 'install/install-on-android.md': 'phone',
  'install/updates.md': 'update', 'install/hardware-compatibility.md': 'board',
  'install/undergrowth-versions.md': 'package',
}
// The side menu's groups: the front page's tables, by the folder they list.
const GROUPS = [['learn', 'Learn'], ['dashboard', 'The dashboard'], ['install', 'Install']]

const LOGO = '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M112 80V272a144 144 0 0 0 288 0V80" fill="none" stroke="#ecf1ee" stroke-width="48" stroke-linecap="round"/><path d="M256 188V374" stroke="#52b874" stroke-width="32" stroke-linecap="round"/><path d="M256 200C196 198 152 150 144 72C204 74 250 106 256 200Z" fill="#5dc583"/><path d="M256 200C316 198 360 150 368 72C308 74 262 106 256 200Z" fill="#5dc583"/></svg>'

// ---- what's in the repo ----
const SKIP_DIRS = new Set(['.git', '.github', 'node_modules', '_site', 'frames'])
function walk(dir, list = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, list)
    else list.push(posix.normalize(relative(root, p).split('\\').join('/')))
  }
  return list
}
const files = walk(root)
const pages = files.filter(f => f.endsWith('.md'))
// Files copied as they are: pictures and documents the pages show or link to.
const COPY_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.pdf', '.mp4', '.webm'])
const copied = new Set(files.filter(f => COPY_EXT.has(extname(f).toLowerCase()) && !f.startsWith('capture/')))
const htmlName = md => md.replace(/(^|\/)README\.md$/, '$1index.html').replace(/\.md$/, '.html')

// ---- GitHub's heading anchors ----
const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
const textOf = html => decode(html.replace(/<[^>]*>/g, ''))
function slugger() {
  const seen = new Map()
  return text => {
    let s = text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-')
    const n = seen.get(s)
    seen.set(s, (n ?? -1) + 1)
    return n === undefined ? s : `${s}-${n + 1}`
  }
}

// ---- the side menu, from the front page's tables ----
const front = readFileSync(join(root, 'README.md'), 'utf8')
const titleOf = md => (readFileSync(join(root, md), 'utf8').match(/^# (.+)$/m)?.[1] ?? md).replace(/[*_`]/g, '')
const nav = []
for (const [folder, label] of GROUPS) {
  const items = []
  for (const m of front.matchAll(/^\| \[([^\]]+)\]\(([^)#]+\.md)\)/gm)) {
    if (m[2].startsWith(folder + '/') && !items.some(i => i.md === m[2])) items.push({ md: m[2], title: m[1] })
  }
  nav.push({ label, index: `${folder}/README.md`, items })
}
const order = ['README.md', ...nav.flatMap(g => g.items.map(i => i.md))]

// ---- the current version, from the versions page ----
const version = readFileSync(join(root, 'install/undergrowth-versions.md'), 'utf8').match(/^## Current version: ([\d.]+)/m)?.[1] ?? ''

// ---- turning one page into HTML ----
marked.setOptions({ gfm: true })
const ALERTS = { NOTE: ['note', 'light'], TIP: ['tip', 'light'], IMPORTANT: ['important', 'flag'], WARNING: ['warning', 'warning'], CAUTION: ['caution', 'warning'] }
const KEY = /^(Ctrl|Alt|Shift|Enter|Tab|Esc|Win|Windows|Space|Delete|Backspace|Home|End|F\d{1,2}|[A-Z0-9])$/

function render(md) {
  const src = readFileSync(join(root, md), 'utf8')
  const dir = posix.dirname(md)
  const up = dir === '.' ? '' : '../'.repeat(dir.split('/').length)
  let html = marked.parse(src)

  // Links: .md pages to their .html page; folders to their index; files not on the site to GitHub.
  const fixUrl = (url, isImage) => {
    if (/^([a-z]+:|#|\/\/|mailto:)/i.test(url) || url === '') return url
    const [path, hash] = url.split('#')
    if (!path) return url
    const target = posix.normalize(posix.join(dir, decodeURIComponent(path))).replace(/\/$/, '')
    const tail = hash !== undefined ? '#' + hash : ''
    if (target.endsWith('.md') && pages.includes(target)) return posix.relative(dir, htmlName(target)) + tail
    if (existsSync(join(root, target)) && statSync(join(root, target)).isDirectory()) {
      if (pages.includes(`${target}/README.md`)) return posix.relative(dir, htmlName(`${target}/README.md`)) + tail
      return `${REPO}/tree/main/${target}`
    }
    if (copied.has(target)) return url
    if (isImage) return url
    return `${REPO}/blob/main/${target}${tail}`
  }
  html = html.replace(/(<a\s[^>]*?href=")([^"]*)(")/g, (m, a, u, b) => a + fixUrl(u, false) + b)
  html = html.replace(/(<(?:img|source)\s[^>]*?(?:src|srcset)=")([^"]*)(")/g, (m, a, u, b) => a + fixUrl(u, true) + b)
  html = html.replace(/<a href="(https?:[^"]*)"/g, '<a href="$1" rel="noopener"')

  // Pictures with a dark version: the site is dark, so the dark one always.
  html = html.replace(/<picture>([\s\S]*?)<\/picture>/g, (m, inner) => {
    let img = inner.match(/<img[^>]*>/)?.[0] ?? ''
    const sources = []
    for (const s of inner.match(/<source[^>]*>/g) ?? []) {
      const media = s.match(/media="([^"]*)"/)?.[1] ?? ''
      if (!/prefers-color-scheme:\s*dark/.test(media)) continue
      const rest = media.replace(/\s*and\s*\(prefers-color-scheme:\s*dark\)|\(prefers-color-scheme:\s*dark\)\s*(and\s*)?/g, '').trim()
      const set = s.match(/srcset="([^"]*)"/)?.[1]
      if (!rest) img = img.replace(/src="[^"]*"/, `src="${set}"`)
      else sources.push(`<source media="${rest}" srcset="${set}">`)
    }
    return `<picture>${sources.join('')}${img}</picture>`
  })

  // Headings: GitHub's anchors, and a link to each.
  const slug = slugger()
  const headings = []
  html = html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (m, n, inner) => {
    const text = textOf(inner).trim() === '' ? '' : textOf(inner)
    const id = slug(text)
    if (n === '2' || n === '3') headings.push({ level: +n, id, text: text.trim() })
    return `<h${n} id="${id}">${inner}</h${n}>`
  })
  const title = textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? md).trim()

  // "← Guide" at the very top becomes the back link.
  html = html.replace(/(<\/h1>\s*)<p><a href="([^"]*)"[^>]*>← ([^<]+)<\/a><\/p>/, (m, h, href, text) =>
    `${h}<a class="back" href="${href}">${icon('chev-left')}${text}</a>`)
  // Move the back link above the title.
  html = html.replace(/(<h1[^>]*>[\s\S]*?<\/h1>\s*)(<a class="back"[^>]*>[\s\S]*?<\/a>)/, '$2$1')

  // GitHub's alert boxes.
  html = html.replace(/<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(?:<br>)?\s*([\s\S]*?)<\/blockquote>/g, (m, kind, body) => {
    const [cls, ic] = ALERTS[kind]
    return `<div class="callout ${cls}">${icon(ic)}<div><p>${body}</div></div>`
  })

  // "That's it." starts a green box.
  html = html.replace(/<p><strong>That(?:&#39;|')s it\.<\/strong>([\s\S]*?)<\/p>/g,
    (m, rest) => `<div class="done">${icon('done')}<p><strong>That's it.</strong>${rest}</p></div>`)

  // Keys to press, like **Ctrl + Alt + T**, drawn as keys.
  html = html.replace(/<strong>([^<]{1,40})<\/strong>/g, (m, t) => {
    const parts = t.split(' + ')
    return parts.every(p => KEY.test(p)) && (parts.length > 1 || /^(Enter|Tab|Esc|Space)$/.test(t))
      ? parts.map(p => `<kbd>${p}</kbd>`).join(' + ') : m
  })

  // A table of icons beside text: cards. Numbered ones ("1 · …") are the steps.
  html = html.replace(/<table>\s*([\s\S]*?)<\/table>/g, (m, inner) => {
    if (/<th[\s>]/.test(inner)) return m
    const cells = [...inner.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(c => c[1].trim())
    if (cells.length < 2 || cells.length % 2) return m
    const pairs = []
    for (let i = 0; i < cells.length; i += 2) {
      const img = cells[i].match(/^<img [^>]*src="([^"]*icons\/[^"]*)"[^>]*>$/)
      if (!img) return m
      pairs.push({ src: img[1], body: cells[i + 1] })
    }
    const steps = pairs.every(p => /^<b>\d+ · /.test(p.body))
    if (steps) {
      return `<ol class="steps" style="--n:${pairs.length}">${pairs.map(p => {
        const [, n, name, sub] = p.body.match(/^<b>(\d+) · ([\s\S]*?)<\/b>(?:<br>)?([\s\S]*)$/)
        const target = headings.find(h => h.text.replace(/^\s+/, '').toLowerCase() === `${n}. ${textOf(name)}`.toLowerCase())
        const tag = target ? `a href="#${target.id}"` : 'div'
        const ic = p.src.match(/([a-z-]+)\.svg$/)?.[1]
        return `<li><${tag} class="step"><span class="n">${n}</span><span class="t"><b>${ICONS[ic] ? icon(ic) : ''}${name}</b><span>${sub}</span></span></${tag.split(' ')[0]}></li>`
      }).join('')}</ol>`
    }
    return `<div class="cards">${pairs.map(p => {
      const [, name, sub] = p.body.match(/^<b>([\s\S]*?)<\/b>(?:<br>)?([\s\S]*)$/) ?? [, '', p.body]
      return `<div class="card"><img src="${p.src}" alt="" width="40" height="40"><span class="t"><b>${name}</b><span>${sub}</span></span></div>`
    }).join('')}</div>`
  })

  // Ordinary tables: each cell knows its column's name, so a phone can stack them.
  html = html.replace(/<table>([\s\S]*?)<\/table>/g, (m, inner) => {
    const names = [...(inner.match(/<thead>([\s\S]*?)<\/thead>/)?.[1] ?? '').matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(h => textOf(h[1]).trim())
    if (!names.length) return `<div class="table">${m}</div>`
    const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (r, cells) => {
      let i = 0
      return `<tr>${cells.replace(/<td([^>]*)>/g, (c, attrs) => `<td${attrs} data-label="${(names[i++] ?? '').replace(/"/g, '&quot;')}">`)}</tr>`
    })
    return `<div class="table"><table class="cols-${names.length}">${body}</table></div>`
  })

  // Folding sections: the dashboard's chevron.
  html = html.replace(/<summary>([\s\S]*?)<\/summary>/g, (m, t) => `<summary>${icon('chev-right', 'chev')}<span>${t}</span></summary>`)
  html = html.replace(/(<\/summary>)([\s\S]*?)(<\/details>)/g, '$1<div class="in">$2</div>$3')

  // Commands get a Copy button.
  html = html.replace(/<pre><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g, (m, attrs, code) =>
    `<div class="code"><pre><code${attrs}>${code}</code></pre><button class="copy" type="button">${icon('copy')}<span>Copy</span></button></div>`)

  // The search index: the words of each section.
  const sections = []
  let cur = { id: '', head: title, text: '' }
  for (const part of html.split(/(<h[23] id="[^"]*">[\s\S]*?<\/h[23]>)/)) {
    const h = part.match(/^<h[23] id="([^"]*)">([\s\S]*?)<\/h[23]>$/)
    if (h) { sections.push(cur); cur = { id: h[1], head: textOf(h[2]).trim(), text: '' } }
    else cur.text += ' ' + textOf(part.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<\/(td|th|li|p|h4|summary)>/g, ' '))
  }
  sections.push(cur)

  return { md, dir, up, html, title, headings, sections }
}

// ---- the page around it ----
// Undergrowth running in the browser, with made-up gear (the undergrowth-demo repository).
const DEMO = 'https://colepurbaugh.github.io/undergrowth-demo/'
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function page(p) {
  const link = target => p.up + htmlName(target)
  const navHtml = [
    `<a href="${link('README.md')}"${p.md === 'README.md' ? ' class="on" aria-current="page"' : ''}>${icon('home')}Home</a>`,
    ...nav.map(g => `<h4><a href="${link(g.index)}">${g.label}</a></h4>` + g.items.map(i =>
      `<a href="${link(i.md)}"${i.md === p.md ? ' class="on" aria-current="page"' : ''}>${icon(PAGE_ICONS[i.md] ?? 'plant')}${esc(i.title)}</a>`).join('')),
  ].join('')
  const toc = p.headings.filter(h => h.level === 2 && h.text)
  const tocHtml = toc.length >= 3 ? `<aside class="toc"><b>On this page</b>${toc.map(h => `<a href="#${h.id}">${esc(h.text)}</a>`).join('')}</aside>` : '<aside class="toc"></aside>'
  const i = order.indexOf(p.md)
  const prev = i > 0 ? order[i - 1] : null
  const next = i >= 0 && i < order.length - 1 ? order[i + 1] : null
  const name = md => md === 'README.md' ? 'Home' : (nav.flatMap(g => g.items).find(x => x.md === md)?.title ?? titleOf(md))
  const pager = (prev || next) ? `<div class="pager">${prev ? `<a href="${link(prev)}"><small>‹ Previous</small><b>${esc(name(prev))}</b></a>` : '<span></span>'}${next ? `<a class="next" href="${link(next)}"><small>Next ›</small><b>${esc(name(next))}</b></a>` : ''}</div>` : ''

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.md === 'README.md' ? 'Undergrowth Guide' : p.title + ' · Undergrowth Guide')}</title>
<meta name="color-scheme" content="dark">
<link rel="icon" href="${p.up}undergrowth.svg" type="image/svg+xml">
<link rel="stylesheet" href="${p.up}site.css">
</head>
<body data-root="${p.up}">
<header>
  <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false">${icon('menu')}</button>
  <a class="brand" href="${link('README.md')}">${LOGO}Undergrowth <small>Guide</small></a>
  ${version ? `<a class="ver" href="${link('install/undergrowth-versions.md')}" title="The current version">${version}</a>` : ''}
  <div class="search"><label>${icon('search')}<input type="search" placeholder="Search the guide" aria-label="Search the guide" autocomplete="off"></label><div class="results" hidden></div></div>
  <a class="gh" href="${DEMO}" rel="noopener">${icon('greenhouse')}<span>Live demo</span></a>
  <a class="gh" href="${REPO}" rel="noopener">${icon('share')}<span>GitHub</span></a>
</header>
<div class="wrap">
<nav class="side" aria-label="Guide pages">${navHtml}</nav>
<main>
${p.html}
${pager}
<div class="foot"><span>Undergrowth Guide${version ? ' · ' + version : ''}</span><a href="${REPO}/blob/main/${p.md}" rel="noopener">Edit this page on GitHub</a></div>
</main>
${tocHtml}
</div>
<script src="${p.up}search.js"></script>
<script src="${p.up}site.js"></script>
</body>
</html>
`
}

// ---- write it all ----
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
const index = []
for (const md of pages) {
  const p = render(md)
  const file = join(out, htmlName(md))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(p))
  if (md.startsWith('capture/')) continue
  for (const s of p.sections) {
    const text = s.text.replace(/\s+/g, ' ').trim()
    if (!s.head && !text) continue
    index.push({ p: p.title, h: s.id ? s.head : '', u: htmlName(md) + (s.id ? '#' + s.id : ''), x: text.slice(0, 1500) })
  }
}
for (const f of copied) {
  mkdirSync(dirname(join(out, f)), { recursive: true })
  copyFileSync(join(root, f), join(out, f))
}
for (const f of ['site.css', 'site.js']) copyFileSync(join(here, f), join(out, f))
writeFileSync(join(out, 'undergrowth.svg'), LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" '))
writeFileSync(join(out, 'search.js'), `window.UG_SEARCH=${JSON.stringify(index)};\n`)
writeFileSync(join(out, '.nojekyll'), '')
console.log(`${pages.length} pages and ${copied.size} files written to ${out}`)

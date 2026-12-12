// The guide's website: the phone menu, search, Copy buttons and "On this page".
(() => {
  const root = document.body.dataset.root || ''
  const menu = document.querySelector('.menu-btn')
  const side = document.querySelector('nav.side')

  // The phone menu, with search at its top.
  const headerSearch = document.querySelector('header .search')
  if (side && headerSearch) side.prepend(headerSearch.cloneNode(true))
  menu?.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open')
    menu.setAttribute('aria-expanded', open)
    if (open) side.querySelector('input')?.focus()
  })
  side?.addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('nav-open') })

  // Search: every word must be in the page, its heading or its words.
  const index = window.UG_SEARCH || []
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const mark = (text, words) => words.reduce((t, w) => t.replace(new RegExp(`(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '\u0001$1\u0002'), esc(text)).replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>')
  function find(q) {
    const words = q.toLowerCase().split(/\s+/).filter(w => w.length > 1)
    if (!words.length) return { words, hits: [] }
    const hits = []
    for (const e of index) {
      const p = e.p.toLowerCase(), h = e.h.toLowerCase(), x = e.x.toLowerCase()
      if (!words.every(w => p.includes(w) || h.includes(w) || x.includes(w))) continue
      let score = 0
      for (const w of words) score += (p.includes(w) ? 4 : 0) + (h.includes(w) ? 3 : 0) + (x.includes(w) ? 1 : 0)
      if (!e.h) score += 1
      hits.push({ e, score })
    }
    hits.sort((a, b) => b.score - a.score)
    return { words, hits: hits.slice(0, 8) }
  }
  function snippet(text, words) {
    const lower = text.toLowerCase()
    let at = Math.max(0, Math.min(...words.map(w => lower.indexOf(w)).filter(i => i >= 0)) - 40)
    if (at > 0) at = text.indexOf(' ', at) + 1 || at
    return (at > 0 ? '…' : '') + text.slice(at, at + 140).trim() + (text.length > at + 140 ? '…' : '')
  }
  for (const box of document.querySelectorAll('.search')) {
    const input = box.querySelector('input')
    const results = box.querySelector('.results')
    let sel = -1
    const show = () => {
      const q = input.value.trim()
      if (!q) { results.hidden = true; return }
      const { words, hits } = find(q)
      sel = -1
      results.innerHTML = hits.length
        ? hits.map(({ e }) => `<a href="${root}${e.u}"><b>${mark(e.p, words)}${e.h ? ` <em>› ${mark(e.h, words)}</em>` : ''}</b><span>${mark(snippet(e.x, words), words)}</span></a>`).join('')
        : `<p>Nothing found for “${esc(q)}”.</p>`
      results.hidden = false
    }
    input.addEventListener('input', show)
    input.addEventListener('focus', show)
    input.addEventListener('keydown', e => {
      const links = [...results.querySelectorAll('a')]
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        if (!links.length) return
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length
        links.forEach((a, i) => a.classList.toggle('sel', i === sel))
      } else if (e.key === 'Enter' && links.length) {
        location.href = links[Math.max(sel, 0)].href
      } else if (e.key === 'Escape') {
        input.value = ''; results.hidden = true; input.blur()
      }
    })
    results.addEventListener('click', e => { if (e.target.closest('a')) { results.hidden = true; document.body.classList.remove('nav-open') } })
    document.addEventListener('click', e => { if (!box.contains(e.target)) results.hidden = true })
  }
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      const input = getComputedStyle(headerSearch).display === 'none' ? null : headerSearch.querySelector('input')
      if (input) { e.preventDefault(); input.focus() }
    }
  })

  // Copy buttons on commands.
  for (const b of document.querySelectorAll('.copy')) {
    b.addEventListener('click', async () => {
      const code = b.parentElement.querySelector('code')
      try { await navigator.clipboard.writeText(code.textContent.replace(/\n$/, '')) } catch {
        const r = document.createRange(); r.selectNodeContents(code)
        const s = getSelection(); s.removeAllRanges(); s.addRange(r)
      }
      const label = b.querySelector('span')
      b.classList.add('ok'); label.textContent = 'Copied'
      setTimeout(() => { b.classList.remove('ok'); label.textContent = 'Copy' }, 1600)
    })
  }

  // "On this page" follows the reader.
  const links = [...document.querySelectorAll('.toc a')]
  if (links.length) {
    const io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id))
    }, { rootMargin: '-60px 0px -70% 0px' })
    for (const a of links) { const t = document.getElementById(a.getAttribute('href').slice(1)); if (t) io.observe(t) }
  }
})()

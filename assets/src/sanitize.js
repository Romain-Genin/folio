const DROP = new Set([
  'script', 'style', 'noscript', 'object', 'embed', 'form', 'input', 'textarea',
  'select', 'option', 'meta', 'link', 'svg', 'math',
])

const ALLOWED = new Set([
  'p', 'br', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'ul', 'ol', 'li', 'strong', 'em',
  'u', 's', 'a', 'code', 'pre', 'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'img', 'figure', 'figcaption', 'mark', 'span', 'sub', 'sup', 'aside', 'div',
  'button', 'iframe',
])

const ALIGN_TAGS = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'li', 'td', 'th'])

export function sanitize(html) {
  if (!html || !html.trim()) return ''
  const source = html.length > 500_000 ? html.slice(0, 500_000) : html
  const doc = new DOMParser().parseFromString(`<body>${source}</body>`, 'text/html')
  ;[...doc.body.childNodes].forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) sanitizeElement(node)
    else if (node.nodeType === Node.TEXT_NODE) node.nodeValue = withoutEmDash(node.nodeValue)
    else node.remove()
  })
  const clean = doc.body.innerHTML.trim()
  if (/^(?:<p>(?:<br\s*\/?>|&nbsp;|\s)*<\/p>\s*)+$/i.test(clean)) return ''
  return clean
}

export function prettyHtml(html) {
  return sanitize(html).replace(/>(\s*)</g, '>\n<')
}

function sanitizeElement(element) {
  let tag = element.tagName.toLowerCase()
  if (DROP.has(tag)) {
    element.remove()
    return
  }

  if (tag === 'font') {
    const color = element.getAttribute('color') || ''
    element = rename(element, 'span')
    if (isColor(color)) element.setAttribute('style', `color: ${color}`)
    tag = 'span'
  }

  const renameMap = { b: 'strong', i: 'em', strike: 's', del: 's', h5: 'h4', h6: 'h4' }
  if (renameMap[tag]) {
    element = rename(element, renameMap[tag])
    tag = renameMap[tag]
  }

  ;[...element.childNodes].forEach((child) => {
    if (child.nodeType === Node.ELEMENT_NODE) sanitizeElement(child)
    else if (child.nodeType === Node.TEXT_NODE) child.nodeValue = withoutEmDash(child.nodeValue)
    else child.remove()
  })

  if (!ALLOWED.has(tag)) {
    unwrap(element)
    return
  }

  const gallery = tag === 'div' && (element.getAttribute('class') || '').split(/\s+/).includes('gallery')
  if (tag === 'div' && !gallery && element.parentElement?.tagName.toLowerCase() !== 'li') {
    element = rename(element, 'p')
    tag = 'p'
  }

  filterAttributes(element, tag)

  if (shouldDrop(element, tag)) {
    if (tag === 'iframe' || tag === 'button') element.remove()
    else unwrap(element)
    return
  }

  if (tag === 'span' && element.attributes.length === 0) unwrap(element)
}

function filterAttributes(element, tag) {
  const style = element.getAttribute('style')
  const href = element.getAttribute('href')
  const src = element.getAttribute('src')
  const alt = element.getAttribute('alt')
  const title = element.getAttribute('title')
  const width = element.getAttribute('width')
  const height = element.getAttribute('height')
  const target = element.getAttribute('target')
  const colspan = element.getAttribute('colspan')
  const rowspan = element.getAttribute('rowspan')
  const data = {
    type: element.getAttribute('data-type'),
    checked: element.getAttribute('data-checked'),
    align: element.getAttribute('data-align'),
    tone: element.getAttribute('data-tone'),
    color: element.getAttribute('data-color'),
    lang: element.getAttribute('data-lang'),
    mention: element.getAttribute('data-mention'),
    placeholder: element.getAttribute('data-placeholder'),
    decorative: element.getAttribute('data-decorative'),
    layout: element.getAttribute('data-layout'),
    lightbox: element.getAttribute('data-lightbox'),
  }
  const className = element.getAttribute('class')
  const aria = element.getAttribute('aria-label')

  ;[...element.attributes].forEach((attr) => element.removeAttribute(attr.name))

  if (ALIGN_TAGS.has(tag)) {
    const align = cleanStyle(style, ['text-align'])
    if (align) element.setAttribute('style', align)
  }

  if (tag === 'a') {
    const safe = cleanHref(href)
    if (!safe) return
    element.setAttribute('href', safe)
    if (target === '_blank') {
      element.setAttribute('target', '_blank')
      element.setAttribute('rel', 'noopener noreferrer')
    }
  }

  if (tag === 'img') {
    const safe = cleanImageSrc(src)
    if (!safe) return
    element.setAttribute('src', safe)
    if (data.decorative === 'true') {
      element.setAttribute('alt', '')
      element.setAttribute('data-decorative', 'true')
    } else element.setAttribute('alt', plain(alt, 300))
    for (const [name, value] of [['width', width], ['height', height]]) {
      if (value && /^\d{1,4}(%|px)?$/.test(value)) element.setAttribute(name, value)
    }
    const kept = cleanStyle(style, ['width'])
    if (kept) element.setAttribute('style', kept)
  }

  if (tag === 'iframe') {
    const safe = cleanEmbedSrc(src)
    if (!safe) return
    element.setAttribute('src', safe)
    const label = plain(title, 120)
    if (label) element.setAttribute('title', label)
    element.setAttribute('loading', 'lazy')
    element.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin')
    element.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture')
    element.setAttribute('allowfullscreen', 'allowfullscreen')
  }

  if (tag === 'mark' || tag === 'span') {
    const props = tag === 'mark' ? ['background-color'] : ['color', 'background-color']
    const kept = cleanStyle(style, props)
    if (kept) element.setAttribute('style', kept)
  }

  if (tag === 'mark' && ['sand', 'moss', 'blush', 'sky', 'apricot'].includes(data.color)) {
    element.setAttribute('data-color', data.color)
  }

  if (tag === 'span' && className === 'folio-mention' && data.mention && /^[\w-]{1,64}$/.test(data.mention)) {
    element.setAttribute('class', 'folio-mention')
    element.setAttribute('data-mention', data.mention)
    element.setAttribute('contenteditable', 'false')
  }

  if (tag === 'ul' && data.type === 'taskList') element.setAttribute('data-type', 'taskList')

  if (tag === 'li' && element.parentElement?.dataset.type === 'taskList') {
    element.setAttribute('data-checked', data.checked === 'true' ? 'true' : 'false')
  }

  if (tag === 'pre') {
    element.setAttribute('class', 'folio-code')
    if (data.lang && /^[a-z0-9_+-]{1,20}$/i.test(data.lang)) element.setAttribute('data-lang', data.lang.toLowerCase())
  }

  if (tag === 'code' && className && /^language-[a-z0-9_+-]{1,20}$/.test(className)) {
    element.setAttribute('class', className)
  }

  if (tag === 'table') element.setAttribute('class', 'folio-table')

  if (tag === 'div' && (className || '').split(/\s+/).includes('gallery')) {
    element.setAttribute('class', 'gallery')
    element.setAttribute('data-layout', data.layout === 'slider' ? 'slider' : 'grid')
    if (data.lightbox === 'true') element.setAttribute('data-lightbox', 'true')
    ;[...element.childNodes].forEach((child) => {
      if (!(child.nodeType === Node.ELEMENT_NODE && child.tagName === 'FIGURE' && child.querySelector('img'))) child.remove()
    })
  }

  if (tag === 'figure' && className === 'folio-figure') {
    element.setAttribute('class', 'folio-figure')
    if (['left', 'center', 'right'].includes(data.align)) element.setAttribute('data-align', data.align)
  }

  if (tag === 'figure' && className === 'folio-embed') {
    element.setAttribute('class', 'folio-embed')
    element.setAttribute('contenteditable', 'false')
  }

  if (tag === 'figcaption') {
    const placeholder = plain(data.placeholder, 80)
    if (placeholder) element.setAttribute('data-placeholder', placeholder)
  }

  if (tag === 'aside') {
    element.setAttribute('class', 'folio-callout')
    element.setAttribute('data-tone', ['note', 'tip', 'warning'].includes(data.tone) ? data.tone : 'note')
  }

  if (tag === 'button' && className === 'folio-tick') {
    element.setAttribute('type', 'button')
    element.setAttribute('class', 'folio-tick')
    element.setAttribute('contenteditable', 'false')
    const label = plain(aria, 80)
    if (label) element.setAttribute('aria-label', label)
  }

  if ((tag === 'td' || tag === 'th')) {
    if (colspan && /^[1-9]\d?$/.test(colspan)) element.setAttribute('colspan', colspan)
    if (rowspan && /^[1-9]\d?$/.test(rowspan)) element.setAttribute('rowspan', rowspan)
  }
}

function shouldDrop(element, tag) {
  if (tag === 'a' && !element.hasAttribute('href')) return true
  if ((tag === 'img' || tag === 'iframe') && !element.hasAttribute('src')) return true
  if (tag === 'div' && element.getAttribute('class') === 'gallery' && !element.querySelector('img')) return true
  if (tag === 'button' && element.getAttribute('class') !== 'folio-tick') return true
  return false
}

export function cleanHref(href) {
  const value = (href || '').trim()
  if (!value || /[\u0000-\u001f]/.test(value)) return null
  if (/^(javascript|data|vbscript):/i.test(value)) return null
  if (/^(#|\/|\.\.\/|\.\/|\?)/.test(value)) return value
  if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value)) return value
  return null
}

export function normalizeUrl(value) {
  const raw = (value || '').trim()
  if (!raw) return null
  const safe = cleanHref(raw)
  if (safe) return safe
  if (/^[\w.-]+\.[a-z]{2,}(?:[/:?#].*)?$/i.test(raw)) return `https://${raw}`
  return null
}

function cleanImageSrc(src) {
  const value = (src || '').trim()
  if (!value || /[\u0000-\u001f]/.test(value)) return null
  if (/^https?:\/\//i.test(value) || value.startsWith('/')) return value
  if (value.length <= 2_500_000 && /^data:image\/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i.test(value)) {
    return value.replace(/\s+/g, '')
  }
  return null
}

function cleanEmbedSrc(src) {
  try {
    const url = new URL(src)
    if (url.protocol !== 'https:') return null
    const host = url.hostname.toLowerCase()
    const rules = {
      'www.youtube-nocookie.com': /^\/embed\/[\w-]{6,}$/,
      'www.youtube.com': /^\/embed\/[\w-]{6,}$/,
      'player.vimeo.com': /^\/video\/\d+$/,
    }
    if (!rules[host] || !rules[host].test(url.pathname)) return null
    return `https://${host}${url.pathname}`
  } catch {
    return null
  }
}

export function embedUrl(input) {
  try {
    const url = new URL((input || '').trim())
    const host = url.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0]
      return id && /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const id = url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop()
      return id && /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = url.pathname.split('/').filter((part) => /^\d+$/.test(part)).pop()
      return id ? `https://player.vimeo.com/video/${id}` : null
    }
  } catch {
    return null
  }
  return null
}

function cleanStyle(style, properties) {
  if (!style) return null
  const kept = []
  for (const part of style.split(';')) {
    const index = part.indexOf(':')
    if (index === -1) continue
    const property = part.slice(0, index).trim().toLowerCase()
    const value = part.slice(index + 1).trim()
    if (!properties.includes(property)) continue
    if (/url\s*\(|expression|javascript|@import/i.test(value)) continue
    if ((property === 'color' || property === 'background-color') && !isColor(value)) continue
    if (property === 'text-align' && !['left', 'center', 'right', 'justify', 'start', 'end'].includes(value.toLowerCase())) continue
    if (property === 'width' && !/^\d{1,4}(\.\d+)?(px|%|rem|em)$/.test(value)) continue
    kept.push(`${property}: ${value}`)
  }
  return kept.length ? kept.join('; ') : null
}

function isColor(value) {
  const color = (value || '').trim().toLowerCase()
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(color)) return true
  if (/^rgba?\(\s*(?:\d{1,3}\s*,\s*){2}\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/.test(color)) return true
  return ['black', 'white', 'inherit', 'currentcolor', 'transparent'].includes(color)
}

const EM_DASH = String.fromCharCode(0x2014)

export function withoutEmDash(value) {
  return String(value || '').replaceAll(EM_DASH, '-')
}

function plain(value, limit) {
  const text = withoutEmDash(value).replace(/\s+/g, ' ').trim()
  return [...text].slice(0, limit).join('')
}

function rename(element, tag) {
  const next = element.ownerDocument.createElement(tag)
  ;[...element.attributes].forEach((attr) => next.setAttribute(attr.name, attr.value))
  while (element.firstChild) next.appendChild(element.firstChild)
  element.replaceWith(next)
  return next
}

function unwrap(element) {
  const parent = element.parentNode
  if (!parent) return
  while (element.firstChild) parent.insertBefore(element.firstChild, element)
  element.remove()
}

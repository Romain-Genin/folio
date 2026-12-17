import { embedUrl, withoutEmDash } from './sanitize.js'

const EM_DASH = String.fromCharCode(0x2014)

const HEADINGS = new Set(['h1', 'h2', 'h3', 'h4', 'p'])

export function prepare(canvas) {
  try {
    document.execCommand('defaultParagraphSeparator', false, 'p')
    document.execCommand('styleWithCSS', false, true)
  } catch {
    /* Certains navigateurs exigent le focus avant d'accepter ces commandes. */
  }
}

export function ensureBaseline(canvas) {
  if (!canvas.querySelector('p,h1,h2,h3,h4,ul,ol,blockquote,pre,figure,table,hr,aside')) {
    canvas.innerHTML = '<p><br></p>'
  }
}

export function isEmpty(canvas) {
  const text = canvas.textContent.replace(/\u00a0/g, '').trim()
  return text === '' && !canvas.querySelector('img,iframe,hr,table,pre')
}

export function command(canvas, name, value) {
  prepare(canvas)
  switch (name) {
    case 'bold':
    case 'italic':
    case 'underline':
    case 'strike':
      document.execCommand({ bold: 'bold', italic: 'italic', underline: 'underline', strike: 'strikeThrough' }[name])
      break
    case 'sub':
      document.execCommand('superscript', false, false)
      document.execCommand('subscript')
      break
    case 'sup':
      document.execCommand('subscript', false, false)
      document.execCommand('superscript')
      break
    case 'code':
      toggleInlineCode()
      break
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'p':
      formatBlock(currentBlockName(canvas) === name ? 'p' : name)
      break
    case 'quote':
      toggleQuote(canvas)
      break
    case 'ul':
      document.execCommand('insertUnorderedList')
      break
    case 'ol':
      document.execCommand('insertOrderedList')
      break
    case 'task':
      insertBlock(canvas, taskListHtml())
      break
    case 'callout':
      insertBlock(canvas, calloutHtml(value || 'note'))
      break
    case 'codeBlock':
      insertCodeBlock(canvas)
      break
    case 'hr':
      insertBlock(canvas, '<hr>')
      break
    case 'table':
      insertBlock(canvas, tableHtml())
      break
    case 'align':
      alignBlock(canvas, value)
      break
    case 'indent':
      document.execCommand('indent')
      break
    case 'outdent':
      document.execCommand('outdent')
      break
    case 'clear':
      clearFormatting(canvas)
      break
    case 'color':
      if (value) {
        document.execCommand('styleWithCSS', false, true)
        document.execCommand('foreColor', false, value)
      }
      break
    case 'highlight':
      applyHighlight(value)
      break
    case 'tone':
      setCalloutTone(canvas, value)
      break
    case 'lang':
      setCodeLang(canvas, value)
      break
    case 'unlink':
      document.execCommand('unlink')
      break
    default:
      break
  }
  normalize(canvas)
}

export function normalize(canvas) {
  canvas.querySelectorAll(':scope > div').forEach((div) => {
    if (div.classList.contains('gallery')) return
    const paragraph = document.createElement('p')
    paragraph.innerHTML = div.innerHTML || '<br>'
    div.replaceWith(paragraph)
  })
  canvas.querySelectorAll('img').forEach((img) => {
    img.draggable = false
  })
  ensureBaseline(canvas)
}

export function handleEnter(canvas, event) {
  const anchor = selectionAnchor()
  if (!anchor || !canvas.contains(anchor)) return false
  const pre = anchor.closest('pre')
  if (pre && canvas.contains(pre)) {
    event.preventDefault()
    insertText('\n')
    return true
  }

  const block = closest(anchor, 'p,h1,h2,h3,h4')
  if (block && block.tagName === 'P' && /^```[\w+-]*$/.test(block.textContent.trim())) {
    event.preventDefault()
    const lang = block.textContent.trim().slice(3) || 'text'
    const preNode = toNode(`<pre class="folio-code" data-lang="${escapeAttr(lang)}"><code><br></code></pre>`)
    block.replaceWith(preNode)
    placeCaret(preNode.querySelector('code'))
    return true
  }

  const item = anchor.closest('li')
  const list = item?.parentElement
  if (list?.dataset.type === 'taskList') {
    event.preventDefault()
    if (item.textContent.trim() === '') {
      const paragraph = document.createElement('p')
      paragraph.innerHTML = '<br>'
      list.after(paragraph)
      item.remove()
      if (!list.children.length) list.remove()
      placeCaret(paragraph)
      return true
    }
    const next = toNode(taskItemHtml())
    item.after(next)
    placeCaret(next.querySelector('p'))
    return true
  }

  const container = anchor.closest('blockquote, aside.folio-callout')
  if (container && block && container.contains(block) && block.textContent.trim() === '' && !event.shiftKey) {
    event.preventDefault()
    const paragraph = document.createElement('p')
    paragraph.innerHTML = '<br>'
    container.after(paragraph)
    block.remove()
    if (!container.textContent.trim()) container.remove()
    placeCaret(paragraph)
    return true
  }

  return false
}

export function handleTab(canvas, event) {
  const anchor = selectionAnchor()
  if (!anchor || !canvas.contains(anchor)) return false
  if (anchor.closest('pre')) {
    event.preventDefault()
    insertText('  ')
    return true
  }
  if (anchor.closest('li')) {
    event.preventDefault()
    document.execCommand(event.shiftKey ? 'outdent' : 'indent')
    return true
  }
  return false
}

export function stripEmDashes(root) {
  if (!root) return
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    if (node.nodeValue.includes(EM_DASH)) node.nodeValue = withoutEmDash(node.nodeValue)
    node = walker.nextNode()
  }
  root.querySelectorAll?.('[alt]').forEach((element) => {
    const alt = element.getAttribute('alt') || ''
    if (alt.includes(EM_DASH)) element.setAttribute('alt', withoutEmDash(alt))
  })
}

export function applyInputRules(canvas, typography, locale = 'fr') {
  const block = closest(selectionAnchor(), 'p')
  if (!block || !canvas.contains(block) || block.closest('pre')) return false
  const text = block.textContent.replace(/\u00a0/g, ' ')
  const rules = [
    [/^####\s$/, 'h4'],
    [/^###\s$/, 'h3'],
    [/^##\s$/, 'h2'],
    [/^#\s$/, 'h1'],
    [/^>\s$/, 'quote'],
    [/^(?:[-*])\s$/, 'ul'],
    [/^1\.\s$/, 'ol'],
    [/^\[\s?\]\s$/, 'task'],
  ]
  for (const [pattern, name] of rules) {
    if (!pattern.test(text)) continue
    block.innerHTML = '<br>'
    placeCaret(block)
    command(canvas, name)
    return true
  }

  if (block.childNodes.length !== 1 || block.firstChild.nodeType !== Node.TEXT_NODE) return false
  const french = (locale || 'fr') === 'fr'
  if ((french || typography) && /\.\.\. $/.test(text)) {
    block.textContent = text.replace(/\.\.\. $/, '… ')
    placeCaret(block, true)
    return true
  }
  return false
}

export function insertBlock(canvas, html) {
  const node = toNode(html)
  const top = topLevelBlock(canvas)
  if (!top) canvas.append(node)
  else if (top.tagName === 'P' && isVisuallyEmpty(top)) top.replaceWith(node)
  else top.after(node)

  if (node.matches?.('hr') || node.classList?.contains('folio-embed')) {
    const paragraph = document.createElement('p')
    paragraph.innerHTML = '<br>'
    node.after(paragraph)
    placeCaret(paragraph)
    return node
  }

  placeCaret(node.querySelector('p, code, figcaption, td') || node)
  return node
}

export function applyLink(href, blank) {
  const current = closest(selectionAnchor(), 'a')
  if (current) {
    current.setAttribute('href', href)
    if (blank) {
      current.target = '_blank'
      current.rel = 'noopener noreferrer'
    } else {
      current.removeAttribute('target')
      current.removeAttribute('rel')
    }
    return
  }

  const selection = window.getSelection()
  if (!selection || selection.isCollapsed) {
    document.execCommand(
      'insertHTML',
      false,
      `<a href="${escapeAttr(href)}"${blank ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(href)}</a>`,
    )
    return
  }

  document.execCommand('createLink', false, href)
  const created = closest(selectionAnchor(), 'a')
  if (created && blank) {
    created.target = '_blank'
    created.rel = 'noopener noreferrer'
  }
}

export function imageHtml({ src, alt = '', width = '', align = 'center', decorative = false }) {
  const number = String(width).replace('%', '')
  const size = /^\d{1,4}$/.test(number) ? ` style="width: ${number}%"` : ''
  const safeAlign = ['left', 'center', 'right'].includes(align) ? align : 'center'
  const flag = decorative ? ' data-decorative="true"' : ''
  const label = decorative ? '' : alt
  return `<figure class="folio-figure" data-align="${safeAlign}"><img src="${escapeAttr(src)}" alt="${escapeAttr(label)}"${flag}${size}><figcaption data-placeholder="Légende"></figcaption></figure>`
}

export function galleryHtml(figures, { layout = 'grid', lightbox = false } = {}) {
  const mode = layout === 'slider' ? 'slider' : 'grid'
  const light = lightbox ? ' data-lightbox="true"' : ''
  return `<div class="gallery" data-layout="${mode}"${light}>${figures}</div>`
}

export function videoHtml(src) {
  return `<figure class="folio-embed" contenteditable="false"><iframe src="${escapeAttr(src)}" title="Vidéo" loading="lazy" allowfullscreen></iframe></figure>`
}

export function updateFigure(canvas, { alt, width, align }) {
  const figure = canvas.querySelector('figure.folio-figure.is-selected') || closest(selectionAnchor(), 'figure.folio-figure')
  if (!figure || !canvas.contains(figure)) return null
  const image = figure.querySelector('img')
  if (!image) return null
  if (alt != null) image.alt = alt
  if (width) image.setAttribute('width', width.endsWith('%') ? width : `${width}%`)
  else image.removeAttribute('width')
  if (align) figure.dataset.align = align
  return figure
}

export function removeSelectedFigure(canvas) {
  const figure = canvas.querySelector('figure.is-selected')
  if (!figure) return false
  const gallery = figure.parentElement?.classList.contains('gallery') ? figure.parentElement : null
  const paragraph = document.createElement('p')
  paragraph.innerHTML = '<br>'
  if (gallery) {
    figure.remove()
    if (!gallery.querySelector('figure')) {
      gallery.replaceWith(paragraph)
      placeCaret(paragraph)
    }
    return true
  }
  figure.replaceWith(paragraph)
  placeCaret(paragraph)
  return true
}

export function tableCommand(canvas, name) {
  const cell = closest(selectionAnchor(), 'td, th')
  const row = cell?.parentElement
  const table = cell?.closest('table')
  if (!cell || !table || !canvas.contains(table)) return

  if (name === 'rowAfter' || name === 'rowBefore') {
    const clone = row.cloneNode(true)
    clone.querySelectorAll('td, th').forEach((item) => {
      item.innerHTML = '<p><br></p>'
    })
    row[name === 'rowAfter' ? 'after' : 'before'](clone)
    placeCaret(clone.querySelector('p'))
  }

  if (name === 'colAfter' || name === 'colBefore') {
    const index = [...row.children].indexOf(cell)
    table.querySelectorAll('tr').forEach((line) => {
      const reference = line.children[index]
      if (!reference) return
      const created = document.createElement(reference.tagName.toLowerCase())
      created.innerHTML = '<p><br></p>'
      reference[name === 'colAfter' ? 'after' : 'before'](created)
    })
  }

  if (name === 'delRow') {
    if (table.rows.length === 1) table.remove()
    else row.remove()
  }

  if (name === 'delCol') {
    const index = [...row.children].indexOf(cell)
    if (row.children.length === 1) table.remove()
    else table.querySelectorAll('tr').forEach((line) => line.children[index]?.remove())
  }

  if (name === 'delTable') table.remove()

  if (name === 'header') {
    const first = table.rows[0]
    const asHeader = first.cells[0].tagName !== 'TH'
    ;[...first.cells].forEach((item) => {
      const created = document.createElement(asHeader ? 'th' : 'td')
      created.innerHTML = item.innerHTML
      item.replaceWith(created)
    })
  }

  ensureBaseline(canvas)
}

export function insertMention(mention) {
  const selection = window.getSelection()
  if (!selection?.rangeCount || !selection.isCollapsed) return false
  const node = selection.anchorNode
  if (!node || node.nodeType !== Node.TEXT_NODE) return false
  const offset = selection.anchorOffset
  const before = node.data.slice(0, offset)
  const match = before.match(/(^|\s)@([^\s@]*)$/)
  if (!match) return false
  const start = offset - match[2].length - 1
  node.data = node.data.slice(0, start) + node.data.slice(offset)
  const span = document.createElement('span')
  span.className = 'folio-mention'
  span.dataset.mention = mention.id
  span.contentEditable = 'false'
  span.textContent = `@${mention.label}`
  const space = document.createTextNode('\u00a0')
  const range = document.createRange()
  range.setStart(node, start)
  range.collapse(true)
  range.insertNode(span)
  span.after(space)
  range.setStartAfter(space)
  range.collapse(true)
  selection.removeAllRanges()
  selection.addRange(range)
  return true
}

export function mentionQuery() {
  const selection = window.getSelection()
  if (!selection?.rangeCount || !selection.isCollapsed) return null
  const node = selection.anchorNode
  if (!node || node.nodeType !== Node.TEXT_NODE) return null
  const match = node.data.slice(0, selection.anchorOffset).match(/(^|\s)@([^\s@]*)$/)
  return match ? match[2].toLowerCase() : null
}

export function topLevelBlock(canvas) {
  let node = selectionAnchor()
  if (!node || !canvas.contains(node)) return canvas.lastElementChild
  while (node.parentElement && node.parentElement !== canvas) node = node.parentElement
  return node
}

export function caretRect() {
  const selection = window.getSelection()
  if (!selection?.rangeCount) return null
  const range = selection.getRangeAt(0)
  const rects = range.getClientRects()
  if (rects.length) return rects[0]
  const element = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement
  return element?.getBoundingClientRect() || null
}

export function selectionRange(canvas) {
  const selection = window.getSelection()
  if (!selection?.rangeCount) return null
  const range = selection.getRangeAt(0)
  return canvas.contains(range.startContainer) ? range.cloneRange() : null
}

export function restoreRange(range) {
  if (!range) return
  const selection = window.getSelection()
  selection.removeAllRanges()
  try {
    selection.addRange(range)
  } catch {
    /* La plage a pu être invalidée par un remplacement de HTML. */
  }
}

export function placeCaret(node, atEnd = false) {
  if (!node) return
  const selection = window.getSelection()
  const range = document.createRange()
  range.selectNodeContents(node)
  range.collapse(!atEnd)
  selection.removeAllRanges()
  selection.addRange(range)
}

export function queryState(canvas) {
  const node = selectionAnchor()
  if (!canvas || !node || !canvas.contains(node)) return { inside: false }
  const selection = window.getSelection()
  let marks = {}
  try {
    marks = {
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strike: document.queryCommandState('strikeThrough'),
      ul: document.queryCommandState('insertUnorderedList'),
      ol: document.queryCommandState('insertOrderedList'),
    }
  } catch {
    marks = {}
  }

  const block = closest(node, 'h1,h2,h3,h4,p,li,pre,blockquote')
  const tag = block?.tagName.toLowerCase() || 'p'
  const task = !!node.closest('ul[data-type="taskList"]')
  const styled = node.closest('[style*="text-align"]')
  return {
    inside: true,
    collapsed: selection.isCollapsed,
    text: selection.toString(),
    blockType: task ? 'task' : HEADINGS.has(tag) ? tag : 'p',
    ...marks,
    ul: task ? false : !!marks.ul,
    task,
    quote: !!node.closest('blockquote'),
    code: !!node.closest('pre'),
    inlineCode: !!node.closest('code') && !node.closest('pre'),
    link: !!node.closest('a'),
    table: !!node.closest('table'),
    figure: !!node.closest('figure.folio-figure'),
    embed: !!node.closest('figure.folio-embed'),
    callout: node.closest('aside.folio-callout')?.dataset.tone || '',
    lang: node.closest('pre')?.dataset.lang || 'text',
    align: styled?.style.textAlign || 'left',
  }
}

export function parseVideo(input) {
  return embedUrl(input)
}

function toggleQuote(canvas) {
  const quote = closest(selectionAnchor(), 'blockquote')
  if (quote && canvas.contains(quote)) {
    unwrap(quote)
    return
  }
  formatBlock('blockquote')
}

function clearFormatting(canvas) {
  document.execCommand('removeFormat')
  document.execCommand('unlink')
  const heading = closest(selectionAnchor(), 'h1,h2,h3,h4')
  if (heading && canvas.contains(heading)) formatBlock('p')
  const mark = closest(selectionAnchor(), 'mark')
  if (mark && canvas.contains(mark)) unwrap(mark)
}

function applyHighlight(value) {
  if (!value) return
  const mark = closest(selectionAnchor(), 'mark')
  if (mark && mark.dataset.color === value.name) {
    unwrap(mark)
    return
  }
  if (mark) {
    mark.dataset.color = value.name
    mark.setAttribute('style', `background-color: ${value.color}`)
    return
  }
  wrapSelection('mark', (element) => {
    element.dataset.color = value.name
    element.setAttribute('style', `background-color: ${value.color}`)
  })
}

function toggleInlineCode() {
  const code = closest(selectionAnchor(), 'code')
  if (code && !code.closest('pre')) {
    unwrap(code)
    return
  }
  wrapSelection('code')
}

function alignBlock(canvas, value) {
  const block = closest(selectionAnchor(), 'p,h1,h2,h3,h4,li,blockquote,td,th')
  if (!block || !canvas.contains(block)) return
  if (!value || value === 'left') block.style.removeProperty('text-align')
  else block.style.textAlign = value
}

function setCalloutTone(canvas, tone) {
  const aside = closest(selectionAnchor(), 'aside.folio-callout')
  if (aside && canvas.contains(aside)) aside.dataset.tone = tone
}

function setCodeLang(canvas, lang) {
  const pre = closest(selectionAnchor(), 'pre')
  if (pre && canvas.contains(pre)) pre.dataset.lang = lang
}

function insertCodeBlock(canvas) {
  const text = window.getSelection()?.toString() || ''
  insertBlock(canvas, `<pre class="folio-code" data-lang="text"><code>${text ? escapeHtml(text) : '<br>'}</code></pre>`)
}

function formatBlock(tag) {
  const upper = tag.toUpperCase()
  if (!document.execCommand('formatBlock', false, upper)) {
    document.execCommand('formatBlock', false, `<${tag}>`)
  }
}

function currentBlockName(canvas) {
  const block = closest(selectionAnchor(), 'h1,h2,h3,h4,p')
  if (!block || !canvas.contains(block)) return 'p'
  return block.tagName.toLowerCase()
}

function wrapSelection(tag, decorate) {
  const selection = window.getSelection()
  if (!selection?.rangeCount || selection.isCollapsed) return
  const range = selection.getRangeAt(0)
  const element = document.createElement(tag)
  decorate?.(element)
  try {
    range.surroundContents(element)
  } catch {
    element.appendChild(range.extractContents())
    range.insertNode(element)
  }
  selection.removeAllRanges()
  const next = document.createRange()
  next.selectNodeContents(element)
  selection.addRange(next)
}

function unwrap(element) {
  const parent = element.parentNode
  if (!parent) return
  while (element.firstChild) parent.insertBefore(element.firstChild, element)
  element.remove()
}

function insertText(value) {
  const selection = window.getSelection()
  if (!selection?.rangeCount) return
  const range = selection.getRangeAt(0)
  range.deleteContents()
  const node = document.createTextNode(value)
  range.insertNode(node)
  range.setStartAfter(node)
  range.collapse(true)
  selection.removeAllRanges()
  selection.addRange(range)
}

function taskListHtml() {
  return `<ul data-type="taskList">${taskItemHtml()}</ul>`
}

function taskItemHtml() {
  return '<li data-checked="false"><button type="button" class="folio-tick" contenteditable="false" aria-label="Cocher"></button><div><p><br></p></div></li>'
}

function calloutHtml(tone) {
  const safe = ['note', 'tip', 'warning'].includes(tone) ? tone : 'note'
  return `<aside class="folio-callout" data-tone="${safe}"><p><br></p></aside>`
}

function tableHtml() {
  const cell = '<td><p><br></p></td>'
  const row = `<tr>${cell.repeat(3)}</tr>`
  return `<table class="folio-table"><tbody>${row.repeat(3)}</tbody></table>`
}

function toNode(html) {
  const template = document.createElement('template')
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

function closest(node, selector) {
  const element = node?.nodeType === 1 ? node : node?.parentElement
  return element?.closest(selector) || null
}

function selectionAnchor() {
  const node = window.getSelection()?.anchorNode || null
  if (!node) return null
  return node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement
}

function isVisuallyEmpty(block) {
  return block.textContent.replace(/\u00a0/g, '').trim() === '' && !block.querySelector('img,iframe,table,hr')
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', '&quot;')
}

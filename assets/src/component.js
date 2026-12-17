import { icon } from './icons.js'
import { translate } from './i18n.js'
import { prettyHtml, sanitize, withoutEmDash } from './sanitize.js'
import * as engine from './engine.js'

const runtime = new WeakMap()

const TEXT_COLORS = [
  { name: 'Encre', color: '#1f1a17' },
  { name: 'Pierre', color: '#6b625b' },
  { name: 'Cuivre', color: '#b85c38' },
  { name: 'Lie-de-vin', color: '#8d3d55' },
  { name: 'Forêt', color: '#2f6b4f' },
  { name: 'Mer', color: '#2a5f78' },
]

const HIGHLIGHTS = [
  { name: 'sand', color: '#f3e2b8' },
  { name: 'moss', color: '#d7ead8' },
  { name: 'blush', color: '#f4d4d8' },
  { name: 'sky', color: '#d5e4f5' },
  { name: 'apricot', color: '#f8d7bf' },
]

const LANGS = ['text', 'html', 'css', 'javascript', 'php', 'twig', 'json', 'sql', 'bash', 'markdown']

const SLASH = [
  { id: 'p', feature: 'slash', icon: 'type', title: 'slashText', hint: 'slashTextHint', keys: 'texte paragraph p' },
  { id: 'h1', feature: 'headings', icon: 'type', title: 'slashH1', hint: 'slashH1Hint', keys: 'titre h1 heading title' },
  { id: 'h2', feature: 'headings', icon: 'type', title: 'slashH2', hint: 'slashH2Hint', keys: 'sous-titre h2' },
  { id: 'h3', feature: 'headings', icon: 'type', title: 'slashH3', hint: 'slashH3Hint', keys: 'intertitre h3' },
  { id: 'ul', feature: 'ul', icon: 'ul', title: 'slashUl', hint: 'slashUlHint', keys: 'liste puces bullet' },
  { id: 'ol', feature: 'ol', icon: 'ol', title: 'slashOl', hint: 'slashOlHint', keys: 'liste numero etapes' },
  { id: 'task', feature: 'task', icon: 'task', title: 'slashTask', hint: 'slashTaskHint', keys: 'tache todo check' },
  { id: 'quote', feature: 'quote', icon: 'quote', title: 'slashQuote', hint: 'slashQuoteHint', keys: 'citation quote' },
  { id: 'callout', feature: 'callout', icon: 'callout', title: 'slashCallout', hint: 'slashCalloutHint', keys: 'encadre note warning' },
  { id: 'codeBlock', feature: 'codeBlock', icon: 'code', title: 'slashCode', hint: 'slashCodeHint', keys: 'code pre' },
  { id: 'hr', feature: 'hr', icon: 'hr', title: 'slashHr', hint: 'slashHrHint', keys: 'separateur hr ligne' },
  { id: 'table', feature: 'table', icon: 'table', title: 'slashTable', hint: 'slashTableHint', keys: 'tableau table' },
  { id: 'image', feature: 'image', icon: 'image', title: 'slashImage', hint: 'slashImageHint', keys: 'image photo' },
  { id: 'video', feature: 'video', icon: 'video', title: 'slashVideo', hint: 'slashVideoHint', keys: 'video youtube vimeo' },
]

const MINIMAL = ['bold', 'italic', 'underline', 'link', 'ul', 'ol', 'undo', 'clear']
const STANDARD = ['bold', 'italic', 'underline', 'strike', 'code', 'clear', 'link', 'headings', 'ul', 'ol', 'task', 'quote', 'align', 'image', 'hr', 'undo', 'source', 'fullscreen', 'shortcuts', 'slash']

function memory(component) {
  const key = component.$root || component
  if (!runtime.has(key)) runtime.set(key, {})
  return runtime.get(key)
}

function clamp(x, y, width, height) {
  const pad = 8
  return {
    x: Math.min(Math.max(pad, x), window.innerWidth - width - pad),
    y: Math.min(Math.max(pad, y), window.innerHeight - height - pad),
  }
}

export function folioEditor() {
  return {
    icon,
    config: {},
    features: ['*'],
    active: {},
    blockType: 'p',
    blockMenu: false,
    history: [],
    future: [],
    words: 0,
    chars: 0,
    minutes: 0,
    over: false,
    source: false,
    sourceText: '',
    fullscreen: false,
    dark: false,
    dragover: false,
    dragging: false,
    dropLine: 0,
    error: '',
    composing: false,
    shortcuts: false,
    bubble: { show: false, x: 0, y: 0, flip: false },
    slash: { open: false, query: '', x: 0, y: 0, index: 0 },
    mention: { open: false, query: '', x: 0, y: 0, index: 0 },
    pop: { name: null, x: 0, y: 0 },
    link: { href: '', blank: false, existing: false },
    image: { src: '', alt: '', width: '100', align: 'center', name: '', existing: false, decorative: false, gallery: false, layout: 'grid', lightbox: false, batchIndex: 0, batchTotal: 0 },
    video: { url: '' },
    handle: { show: false, y: 0 },
    textColors: TEXT_COLORS,
    highlights: HIGHLIGHTS,
    langs: LANGS,
    // Déclarées ici : dans un x-data parent, Alpine range une propriété nouvelle sur la portée externe.
    canvas: null,
    input: null,
    _booted: false,
    _applying: false,
    _docClick: null,
    _errorTimer: null,
    _ignoreOutside: false,
    _mq: null,
    _onScheme: null,
    _range: null,
    _raf: 0,
    _themeLock: false,
    _timer: null,

    init() {
      this.config = JSON.parse(this.$root.dataset.config || '{}')
      this.features = resolveFeatures(this.config)
      this.dark = this.config.theme === 'dark' || (this.config.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
      this.canvas = this.$refs.canvas
      this.input = this.$root.querySelector('textarea.folio-sync')
      const initial = this.input?.value || ''
      if (initial.trim()) this.canvas.innerHTML = sanitize(initial)
      if (this.config.readonly) this.canvas.setAttribute('contenteditable', 'false')
      engine.ensureBaseline(this.canvas)
      this.history = [this.canvas.innerHTML]
      this._booted = true
      this.sync()
      this.$root.folio = {
        getHTML: () => this.input.value,
        setHTML: (html) => this.setHTML(html),
        focus: () => this.canvas.focus(),
      }
      this._docClick = (event) => {
        if (this._ignoreOutside) return
        if (event.target.closest('.folio-toolbar, .folio-menu, .folio-bubble, .folio-modal, .folio-affordance, .folio-pop, .folio-block-menu')) return
        this.closeTransient()
      }
      document.addEventListener('click', this._docClick)
      this._mq = window.matchMedia('(prefers-color-scheme: dark)')
      this._onScheme = () => {
        if (!this._themeLock && this.config.theme === 'auto') this.dark = this._mq.matches
      }
      this._mq.addEventListener('change', this._onScheme)
      this.$watch('fullscreen', (value) => document.documentElement.classList.toggle('folio-lock', value))
    },

    destroy() {
      document.removeEventListener('click', this._docClick)
      this._mq?.removeEventListener('change', this._onScheme)
      document.documentElement.classList.remove('folio-lock')
      clearTimeout(this._timer)
      clearTimeout(this._errorTimer)
    },

    t(key) {
      return translate(this.config.locale || 'fr', key)
    },

    featureOn(id) {
      return this.features.includes('*') || this.features.includes(id)
    },

    get canUndo() {
      return this.history.length > 1
    },

    get canRedo() {
      return this.future.length > 0
    },

    get blockLabel() {
      return this.t(`block_${this.blockType || 'p'}`)
    },

    get blockOptions() {
      return ['p', 'h1', 'h2', 'h3', 'h4'].map((id) => ({ id, label: this.t(`block_${id}`) }))
    },

    get slashItems() {
      const query = this.slash.query
      return SLASH.filter((item) => {
        if (!this.featureOn(item.feature)) return false
        if (!query) return true
        return `${this.t(item.title)} ${this.t(item.hint)} ${item.keys}`.toLowerCase().includes(query)
      })
    },

    get mentionItems() {
      const query = this.mention.query
      return (this.config.mentions || [])
        .filter((item) => item?.label && (!query || item.label.toLowerCase().includes(query)))
        .slice(0, 6)
    },

    get shortcutRows() {
      const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'
      const rows = [
        ['bold', `${mod} B`],
        ['italic', `${mod} I`],
        ['underline', `${mod} U`],
        ['strike', `${mod} Shift X`],
        ['code', `${mod} E`],
        ['link', `${mod} K`],
        ['ul', `${mod} Shift 8`],
        ['ol', `${mod} Shift 7`],
        ['block_h1', `${mod} Alt 1`],
        ['clear', `${mod} \\`],
        ['undo', `${mod} Z`],
        ['redo', `${mod} Shift Z`],
        ['shortcuts', `${mod} /`],
      ]
      return rows.map(([key, keys]) => ({ label: this.t(key), keys }))
    },

    wordsLabel() {
      const english = this.config.locale === 'en'
      if (this.words === 1) return english ? 'word' : 'mot'
      return english ? 'words' : 'mots'
    },

    charsLabel() {
      const english = this.config.locale === 'en'
      if (this.chars === 1) return english ? 'character' : 'caractère'
      return english ? 'characters' : 'caractères'
    },

    onSelection() {
      if (this._raf) return
      this._raf = requestAnimationFrame(() => {
        this._raf = 0
        if (!this.source) this.refreshState()
      })
    },

    prepareCanvas() {
      engine.prepare(this.canvas)
    },

    keepSelection(event) {
      if (event.target.closest('input, textarea, select, option, label')) return
      event.preventDefault()
    },

    run(name, value) {
      if (this.config.readonly) return
      if (name === 'undo') return this.undo()
      if (name === 'redo') return this.redo()
      if (name === 'source') return this.toggleSource()
      if (name === 'fullscreen') {
        this.fullscreen = !this.fullscreen
        return
      }
      if (name === 'shortcuts') {
        this.shortcuts = true
        return
      }
      if (name === 'link') return this.openLink()
      if (name === 'image') return this.openImage(this.canvas.querySelector('figure.folio-figure.is-selected'))
      if (name === 'video') return this.openVideo()
      if (name === 'color' || name === 'highlight') return this.openPop(name)
      if (this.source) return
      this._applying = true
      this.commitHistory()
      this.restoreSelection()
      this.canvas.focus()
      engine.command(this.canvas, name, value)
      this._applying = false
      this.afterCommand()
    },

    onKeydown(event) {
      if (this.config.readonly || this.source) return
      if (this.slash.open && ['ArrowDown', 'ArrowUp', 'Enter', 'Tab', 'Escape'].includes(event.key)) {
        event.preventDefault()
        if (event.key === 'ArrowDown') this.moveMenu('slash', 1)
        else if (event.key === 'ArrowUp') this.moveMenu('slash', -1)
        else if (event.key === 'Escape') this.slash.open = false
        else this.applySlash(this.slashItems[this.slash.index])
        return
      }
      if (this.mention.open && ['ArrowDown', 'ArrowUp', 'Enter', 'Tab', 'Escape'].includes(event.key)) {
        event.preventDefault()
        if (event.key === 'ArrowDown') this.moveMenu('mention', 1)
        else if (event.key === 'ArrowUp') this.moveMenu('mention', -1)
        else if (event.key === 'Escape') this.mention.open = false
        else this.applyMention(this.mentionItems[this.mention.index])
        return
      }
      if (event.key === 'Escape') {
        if (this.pop.name || this.blockMenu || this.shortcuts || this.slash.open) {
          this.closeTransient()
          return
        }
        if (this.fullscreen) this.fullscreen = false
        return
      }
      if ((event.key === 'Backspace' || event.key === 'Delete') && this.canvas.querySelector('figure.is-selected')) {
        event.preventDefault()
        this.deleteFigure()
        return
      }
      if (event.key === 'Enter' && !event.shiftKey && engine.handleEnter(this.canvas, event)) {
        this.afterCommand()
        return
      }
      if (event.key === 'Tab' && engine.handleTab(this.canvas, event)) {
        this.afterCommand()
        return
      }
      const mod = event.metaKey || event.ctrlKey
      if (!mod || event.isComposing) return
      const key = event.key.toLowerCase()
      const commands = { b: 'bold', i: 'italic', u: 'underline', e: 'code', k: 'link' }
      if (commands[key] && !event.altKey && !event.shiftKey) {
        event.preventDefault()
        this.run(commands[key])
        return
      }
      if (key === 'x' && event.shiftKey) return this.shortcut(event, 'strike')
      if (key === '7' && event.shiftKey) return this.shortcut(event, 'ol')
      if (key === '8' && event.shiftKey) return this.shortcut(event, 'ul')
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault()
        this.undo()
        return
      }
      if ((key === 'z' && event.shiftKey) || key === 'y') {
        event.preventDefault()
        this.redo()
        return
      }
      if (key === '\\') return this.shortcut(event, 'clear')
      if (event.key === '/') {
        event.preventDefault()
        this.shortcuts = true
        return
      }
      if (event.altKey && ['0', '1', '2', '3'].includes(event.key)) {
        event.preventDefault()
        this.run(event.key === '0' ? 'p' : `h${event.key}`)
      }
    },

    shortcut(event, name) {
      event.preventDefault()
      this.run(name)
    },

    onKeyup(event) {
      if (event.key !== ' ' || this.config.readonly || this.source) return
      if (engine.applyInputRules(this.canvas, this.config.typography !== false, this.config.locale || 'fr')) this.afterCommand()
    },

    onInput() {
      if (this._applying || this.composing || this.config.readonly) return
      engine.stripEmDashes(this.canvas)
      this.touchSlash()
      this.touchMention()
      clearTimeout(this._timer)
      this._timer = setTimeout(() => this.commitHistory(), 350)
      this.sync()
    },

    onPaste(event) {
      if (this.config.readonly) return
      const data = event.clipboardData
      if (!data) return
      const images = [...data.files].filter((file) => file.type.startsWith('image/'))
      if (images.length) {
        event.preventDefault()
        this.queueFiles(images)
        return
      }
      event.preventDefault()
      const html = data.getData('text/html')
      const text = data.getData('text/plain')
      this.commitHistory()
      if (html) document.execCommand('insertHTML', false, sanitize(html))
      else {
        const blocks = withoutEmDash(text).split(/\n{2,}/).map((part) => `<p>${engine.escapeHtml(part).replaceAll('\n', '<br>')}</p>`).join('')
        document.execCommand('insertHTML', false, blocks || '<p><br></p>')
      }
      this.afterCommand()
    },

    onDrop(event) {
      this.dragover = false
      const images = [...event.dataTransfer.files].filter((file) => file.type.startsWith('image/'))
      if (images.length) this.queueFiles(images)
    },

    onCanvasClick(event) {
      const tick = event.target.closest('.folio-tick')
      if (tick && this.canvas.contains(tick)) {
        event.preventDefault()
        const item = tick.closest('li')
        this.commitHistory()
        item.dataset.checked = item.dataset.checked === 'true' ? 'false' : 'true'
        this.afterCommand()
        return
      }
      this.canvas.querySelectorAll('.is-selected').forEach((node) => node.classList.remove('is-selected'))
      const figure = event.target.closest('figure')
      if (figure && this.canvas.contains(figure)) {
        figure.classList.add('is-selected')
        if (figure.classList.contains('folio-figure')) this.openImage(figure)
      }
    },

    onStageMove(event) {
      if (this.dragging || this.source || this.config.readonly || !this.featureOn('slash')) return
      if (event.target.closest('.folio-affordance')) return
      const found = [...this.canvas.children].find((block) => {
        const rect = block.getBoundingClientRect()
        return event.clientY >= rect.top - 4 && event.clientY <= rect.bottom + 4
      })
      if (!found) {
        this.handle.show = false
        return
      }
      memory(this).block = found
      const stage = this.$refs.stage.getBoundingClientRect()
      this.handle.y = found.getBoundingClientRect().top - stage.top
      this.handle.show = true
    },

    insertBelow() {
      const block = memory(this).block
      if (!block) return
      const paragraph = document.createElement('p')
      paragraph.textContent = '/'
      block.after(paragraph)
      this.canvas.focus()
      engine.placeCaret(paragraph, true)
      this.touchSlash()
      this.sync()
    },

    startDrag() {
      const block = memory(this).block
      if (!block) return
      this.dragging = true
      this.commitHistory()
      const move = (event) => {
        const target = [...this.canvas.children].find((item) => {
          if (item === block) return false
          const rect = item.getBoundingClientRect()
          return event.clientY >= rect.top && event.clientY <= rect.bottom
        })
        if (!target) return
        memory(this).target = target
        const rect = target.getBoundingClientRect()
        const stage = this.$refs.stage.getBoundingClientRect()
        memory(this).before = event.clientY < rect.top + rect.height / 2
        this.dropLine = (memory(this).before ? rect.top : rect.bottom) - stage.top
      }
      const up = () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', up)
        const target = memory(this).target
        if (target && target !== block && target.parentElement === this.canvas) {
          target[memory(this).before ? 'before' : 'after'](block)
          this.afterCommand()
        }
        this.dragging = false
        this.handle.show = false
      }
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerup', up)
    },

    onFile(event) {
      const files = [...(event.target.files || [])]
      event.target.value = ''
      if (!files.length) return
      if (files.length === 1 && this.pop.name === 'image' && !this.image.batchTotal) {
        memory(this).file = files[0]
        this.image.name = files[0].name
        return
      }
      this.queueFiles(files)
    },

    async queueFiles(files) {
      const ready = []
      for (const file of files) {
        const src = await this.upload(file)
        if (src) ready.push({ src, name: file.name })
      }
      if (!ready.length) return
      const store = memory(this)
      store.queue = ready
      store.accepted = []
      store.layout = 'grid'
      store.lightbox = false
      this.promptQueued()
    },

    promptQueued() {
      const store = memory(this)
      const queue = store.queue || []
      const item = queue[0]
      if (!item) {
        this.flushQueued()
        return
      }
      const accepted = store.accepted?.length || 0
      const total = queue.length + accepted
      this.image = {
        src: item.src,
        alt: '',
        decorative: false,
        width: '100',
        align: 'center',
        name: item.name,
        existing: false,
        gallery: total > 1,
        layout: store.layout === 'slider' ? 'slider' : 'grid',
        lightbox: !!store.lightbox,
        batchIndex: accepted + 1,
        batchTotal: total,
      }
      memory(this).file = null
      this.error = ''
      this.openPop('image')
    },

    skipQueued() {
      const store = memory(this)
      store.queue?.shift()
      if (!store.queue?.length) this.flushQueued()
      else this.promptQueued()
    },

    flushQueued() {
      const store = memory(this)
      const accepted = store.accepted || []
      const layout = store.layout === 'slider' ? 'slider' : 'grid'
      const lightbox = !!store.lightbox
      store.queue = []
      store.accepted = []
      this.pop.name = null
      if (!accepted.length) return
      this.restoreSelection()
      this.commitHistory()
      if (accepted.length === 1) {
        const item = accepted[0]
        const node = engine.insertBlock(this.canvas, engine.imageHtml({
          src: item.src,
          alt: item.alt,
          decorative: item.decorative,
          width: this.image.width,
          align: this.image.align,
        }))
        if (node) node.dataset.align = this.image.align || 'center'
      } else {
        const figures = accepted.map((item) => engine.imageHtml({
          src: item.src,
          alt: item.alt,
          decorative: item.decorative,
        })).join('')
        engine.insertBlock(this.canvas, engine.galleryHtml(figures, { layout, lightbox }))
      }
      this.afterCommand()
    },

    async upload(file) {
      if (!file.type.startsWith('image/')) {
        this.fail(this.t('notImage'))
        return null
      }
      if (!this.config.uploadUrl) {
        if (file.size > 1_500_000) {
          this.fail(this.t('tooHeavy'))
          return null
        }
        return readFile(file)
      }
      const body = new FormData()
      body.append(this.config.uploadField || 'file', file)
      const headers = { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' }
      if (this.config.csrfToken) headers['X-CSRF-TOKEN'] = this.config.csrfToken
      try {
        const response = await fetch(this.config.uploadUrl, { method: 'POST', body, headers })
        if (!response.ok) throw new Error('upload')
        const type = response.headers.get('content-type') || ''
        if (type.includes('json')) {
          const json = await response.json()
          return json.url || json.location || json.path || null
        }
        return (await response.text()).trim() || null
      } catch {
        this.fail(this.t('uploadFailed'))
        return null
      }
    },

    openPop(name) {
      this.saveSelection()
      const rect = (this.$refs.toolbar || this.$refs.shell).getBoundingClientRect()
      const pos = clamp(rect.left + 12, rect.bottom + 8, 360, 280)
      this.pop = { name, x: pos.x, y: pos.y }
      this._ignoreOutside = true
      setTimeout(() => {
        this._ignoreOutside = false
      }, 0)
    },

    openLink() {
      const anchor = document.getSelection()?.anchorNode
      const link = (anchor?.nodeType === 1 ? anchor : anchor?.parentElement)?.closest('a')
      this.link = {
        href: link?.getAttribute('href') || '',
        blank: link?.target === '_blank',
        existing: !!link && this.canvas.contains(link),
      }
      this.openPop('link')
    },

    confirmLink() {
      const safe = normalizeImported(this.link.href)
      if (!safe) {
        this.fail(this.t('badUrl'))
        return
      }
      this.restoreSelection()
      this.commitHistory()
      this.canvas.focus()
      engine.applyLink(safe, this.link.blank)
      this.pop.name = null
      this.afterCommand()
    },

    removeLink() {
      this.restoreSelection()
      this.commitHistory()
      this.canvas.focus()
      engine.command(this.canvas, 'unlink')
      this.pop.name = null
      this.afterCommand()
    },

    openImage(figure) {
      if (memory(this).queue?.length) return
      const image = figure?.querySelector?.('img')
      const src = image?.getAttribute('src') || ''
      const gallery = figure?.closest?.('.gallery')
      const decorative = image?.getAttribute('data-decorative') === 'true'
      const styled = image?.style?.width || ''
      this.image = {
        src: src.startsWith('data:') ? '' : src,
        alt: decorative ? '' : (image?.getAttribute('alt') || ''),
        width: (styled || image?.getAttribute('width') || '100').replace('%', ''),
        align: figure?.dataset.align || 'center',
        name: '',
        existing: !!image,
        decorative,
        gallery: !!gallery,
        layout: gallery?.dataset.layout === 'slider' ? 'slider' : 'grid',
        lightbox: gallery?.getAttribute('data-lightbox') === 'true',
        batchIndex: 0,
        batchTotal: 0,
      }
      memory(this).file = null
      this.openPop('image')
    },

    describedImage() {
      const decorative = !!this.image.decorative
      const alt = decorative ? '' : withoutEmDash(this.image.alt.trim())
      if (!decorative && alt === '') {
        this.fail(this.t('altRequired'))
        return null
      }
      this.error = ''
      return { decorative, alt }
    },

    async confirmImage() {
      const store = memory(this)
      if (store.queue?.length) {
        const described = this.describedImage()
        if (!described) return
        store.layout = this.image.layout === 'slider' ? 'slider' : 'grid'
        store.lightbox = !!this.image.lightbox
        store.accepted.push({ src: this.image.src, alt: described.alt, decorative: described.decorative })
        store.queue.shift()
        if (store.queue.length) this.promptQueued()
        else this.flushQueued()
        return
      }
      const described = this.describedImage()
      if (!described) return
      const file = store.file
      let src = this.image.src.trim()
      if (file) src = await this.upload(file) || ''
      const figure = this.canvas.querySelector('figure.folio-figure.is-selected')
      if (!figure && !src) {
        this.fail(this.t('badUrl'))
        return
      }
      if (src && !src.startsWith('data:image/') && !/^(https?:\/\/|\/)/.test(src)) {
        this.fail(this.t('badUrl'))
        return
      }
      this.restoreSelection()
      this.commitHistory()
      if (figure) {
        const image = figure.querySelector('img')
        if (src && image) image.src = src
        if (!figure.closest('.gallery')) figure.dataset.align = this.image.align || 'center'
        if (image) {
          image.alt = described.alt
          if (described.decorative) image.setAttribute('data-decorative', 'true')
          else image.removeAttribute('data-decorative')
          if (!figure.closest('.gallery') && this.image.width) image.style.width = `${this.image.width}%`
        }
        const gallery = figure.closest('.gallery')
        if (gallery) {
          gallery.dataset.layout = this.image.layout === 'slider' ? 'slider' : 'grid'
          if (this.image.lightbox) gallery.setAttribute('data-lightbox', 'true')
          else gallery.removeAttribute('data-lightbox')
        }
      } else {
        const node = engine.insertBlock(this.canvas, engine.imageHtml({
          src,
          alt: described.alt,
          decorative: described.decorative,
          width: this.image.width,
          align: this.image.align,
        }))
        if (node) node.dataset.align = this.image.align || 'center'
      }
      store.file = null
      this.pop.name = null
      this.afterCommand()
    },

    deleteFigure() {
      this.commitHistory()
      engine.removeSelectedFigure(this.canvas)
      this.pop.name = null
      this.afterCommand()
    },

    openVideo() {
      this.video = { url: '' }
      this.openPop('video')
    },

    confirmVideo() {
      const src = engine.parseVideo(this.video.url)
      if (!src) {
        this.fail(this.t('badVideo'))
        return
      }
      this.restoreSelection()
      this.commitHistory()
      engine.insertBlock(this.canvas, engine.videoHtml(src))
      this.pop.name = null
      this.afterCommand()
    },

    applyColor(color) {
      this.restoreSelection()
      this.commitHistory()
      this.canvas.focus()
      engine.command(this.canvas, 'color', color)
      this.pop.name = null
      this.afterCommand()
    },

    applyHighlight(swatch) {
      this.restoreSelection()
      this.commitHistory()
      this.canvas.focus()
      engine.command(this.canvas, 'highlight', swatch)
      this.pop.name = null
      this.afterCommand()
    },

    setTone(tone) {
      this.commitHistory()
      engine.command(this.canvas, 'tone', tone)
      this.afterCommand()
    },

    setLang(event) {
      this.commitHistory()
      engine.command(this.canvas, 'lang', event.target.value)
      this.afterCommand()
    },

    table(name) {
      this.commitHistory()
      engine.tableCommand(this.canvas, name)
      this.afterCommand()
    },

    toggleSource() {
      if (!this.source) {
        this.sourceText = prettyHtml(this.canvas.innerHTML)
        this.source = true
        this.bubble.show = false
        this.$nextTick(() => this.$refs.source?.focus())
        return
      }
      this.commitHistory()
      this.canvas.innerHTML = sanitize(this.sourceText) || ''
      engine.ensureBaseline(this.canvas)
      this.source = false
      this.afterCommand()
    },

    toggleTheme() {
      this._themeLock = true
      this.dark = !this.dark
    },

    applySlash(item) {
      if (!item) return
      const block = memory(this).slashBlock || engine.topLevelBlock(this.canvas)
      this.slash.open = false
      this._ignoreOutside = true
      this._applying = true
      setTimeout(() => {
        this._ignoreOutside = false
      }, 0)
      if (block && /^\/[^\n]*$/.test(block.textContent.replace(/\u00a0/g, ' '))) {
        block.innerHTML = '<br>'
        engine.placeCaret(block)
      }
      if (item.id === 'image' || item.id === 'video') {
        this._applying = false
        item.id === 'image' ? this.openImage() : this.openVideo()
        return
      }
      this.commitHistory()
      engine.command(this.canvas, item.id)
      this._applying = false
      this.slash.open = false
      this.afterCommand()
    },

    applyMention(item) {
      if (!item) return
      this.mention.open = false
      this.commitHistory()
      engine.insertMention(item)
      this.afterCommand()
    },

    moveMenu(name, step) {
      const items = name === 'slash' ? this.slashItems : this.mentionItems
      const max = items.length - 1
      if (max < 0) return
      this[name].index = Math.min(max, Math.max(0, this[name].index + step))
    },

    touchSlash() {
      if (!this.featureOn('slash')) {
        this.slash.open = false
        return
      }
      const block = engine.topLevelBlock(this.canvas)
      if (!block || block.tagName !== 'P' || block.closest('pre, table')) {
        this.slash.open = false
        return
      }
      const match = block.textContent.replace(/\u00a0/g, ' ').match(/^\/([^\n]*)$/)
      if (!match) {
        this.slash.open = false
        return
      }
      memory(this).slashBlock = block
      const rect = engine.caretRect() || block.getBoundingClientRect()
      const pos = clamp(rect.left, rect.bottom + 6, 292, 320)
      this.slash.query = match[1].trim().toLowerCase()
      this.slash.index = 0
      this.slash.x = pos.x
      this.slash.y = pos.y
      this.slash.open = true
    },

    touchMention() {
      const mentions = this.config.mentions || []
      const query = engine.mentionQuery()
      if (!mentions.length || query === null || engine.topLevelBlock(this.canvas)?.closest('pre')) {
        this.mention.open = false
        return
      }
      const rect = engine.caretRect()
      if (!rect) return
      const pos = clamp(rect.left, rect.bottom + 6, 292, 240)
      this.mention.query = query
      this.mention.index = 0
      this.mention.x = pos.x
      this.mention.y = pos.y
      this.mention.open = this.mentionItems.length > 0
    },

    refreshState() {
      if (!this.canvas) return
      const state = engine.queryState(this.canvas)
      if (!state.inside) {
        this.bubble.show = false
        return
      }
      this.blockType = state.blockType
      this.active = {
        bold: !!state.bold,
        italic: !!state.italic,
        underline: !!state.underline,
        strike: !!state.strike,
        code: !!state.inlineCode,
        ul: !!state.ul,
        ol: !!state.ol,
        task: !!state.task,
        quote: !!state.quote,
        link: !!state.link,
        alignLeft: !state.align || state.align === 'left' || state.align === 'start',
        alignCenter: state.align === 'center',
        alignRight: state.align === 'right' || state.align === 'end',
        alignJustify: state.align === 'justify',
        table: !!state.table,
        figure: !!state.figure,
        codeBlock: !!state.code,
        callout: state.callout || '',
        lang: state.lang || 'text',
      }
      const rect = !state.collapsed && state.text.trim() && !state.code && !this.pop.name && !this.slash.open
        ? engine.caretRect()
        : null
      if (!rect) {
        this.bubble.show = false
        return
      }
      this.bubble = {
        show: true,
        x: rect.left + rect.width / 2,
        y: rect.top,
        flip: rect.top < 72,
      }
    },

    setHTML(html) {
      this.commitHistory()
      this.canvas.innerHTML = sanitize(html) || ''
      engine.ensureBaseline(this.canvas)
      this.afterCommand()
    },

    commitHistory() {
      clearTimeout(this._timer)
      const html = this.canvas.innerHTML
      if (this.history.at(-1) === html) return
      this.history.push(html)
      if (this.history.length > 150) this.history.shift()
      this.future = []
    },

    undo() {
      clearTimeout(this._timer)
      this.commitHistory()
      if (this.history.length < 2) return
      this.future.push(this.history.pop())
      this.canvas.innerHTML = this.history.at(-1)
      engine.placeCaret(this.canvas, true)
      this.sync()
      this.refreshState()
    },

    redo() {
      clearTimeout(this._timer)
      if (!this.future.length) return
      const html = this.future.pop()
      this.history.push(html)
      this.canvas.innerHTML = html
      engine.placeCaret(this.canvas, true)
      this.sync()
      this.refreshState()
    },

    afterCommand() {
      engine.normalize(this.canvas)
      this.commitHistory()
      this.sync()
      this.refreshState()
    },

    sync() {
      const html = sanitize(this.canvas.innerHTML)
      if (this.input) this.input.value = html
      const text = this.canvas.innerText.replace(/\u00a0/g, ' ').trim()
      this.words = text ? text.split(/\s+/).length : 0
      this.chars = [...text].length
      this.minutes = this.words ? Math.max(1, Math.round(this.words / 220)) : 0
      const limit = Number(this.config.maxLength || 0)
      this.over = limit > 0 && this.chars > limit
      this.input?.setCustomValidity(this.over ? this.t('tooLong') : '')
      this.canvas.classList.toggle('is-empty', engine.isEmpty(this.canvas))
      if (!this._booted) return
      this.$root.dispatchEvent(new CustomEvent('folio:change', {
        bubbles: true,
        detail: { html, text, words: this.words, characters: this.chars },
      }))
    },

    saveSelection() {
      this._range = engine.selectionRange(this.canvas)
    },

    restoreSelection() {
      engine.restoreRange(this._range)
    },

    closeTransient() {
      const queued = memory(this).queue?.length || 0
      this.blockMenu = false
      this.pop.name = null
      this.slash.open = false
      this.mention.open = false
      this.shortcuts = false
      if (queued) {
        memory(this).queue = []
        this.flushQueued()
      }
    },

    fail(message) {
      this.error = message
      clearTimeout(this._errorTimer)
      this._errorTimer = setTimeout(() => {
        if (this.error === message) this.error = ''
      }, 3200)
    },
  }
}

function resolveFeatures(config) {
  if (Array.isArray(config.features) && config.features.length) return config.features
  if (config.toolbar === 'minimal') return MINIMAL
  if (config.toolbar === 'standard') return STANDARD
  return ['*']
}

function normalizeImported(value) {
  const raw = (value || '').trim()
  if (!raw) return null
  if (/^(javascript|data|vbscript):/i.test(raw)) return null
  if (/^(https?:|mailto:|#|\/|\.\.\/|\.\/|\?)/i.test(raw)) return raw
  if (/^[\w.-]+\.[a-z]{2,}(?:[/:?#].*)?$/i.test(raw)) return `https://${raw}`
  return null
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

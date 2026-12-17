import '../css/folio.css'
import { folioEditor } from './component.js'
import { enhanceGalleries } from './gallery.js'
import { sanitize } from './sanitize.js'
import { shellHtml } from './template.js'

export const version = '1.0.0'
export { sanitize }

function mount(root) {
  if (root.querySelector('.folio-shell')) return
  const textarea = root.querySelector('textarea')
  if (!textarea) return
  const wrap = document.createElement('div')
  wrap.innerHTML = shellHtml()
  const shell = wrap.querySelector('.folio-shell')
  textarea.classList.add('folio-sync')
  textarea.setAttribute('aria-hidden', 'true')
  textarea.tabIndex = -1
  shell.prepend(textarea)
  while (wrap.firstChild) root.append(wrap.firstChild)
  root.setAttribute('x-data', 'folioEditor()')
  root.dataset.folioReady = '1'
}

export function boot(scope = document) {
  scope.querySelectorAll('[data-folio-root]:not([data-folio-ready])').forEach(mount)
}

let registered = false

export function register(Alpine = window.Alpine) {
  if (!Alpine || registered) return
  registered = true
  Alpine.data('folioEditor', folioEditor)
}

function activate(late) {
  if (!window.Alpine) return
  register()
  boot()
  if (!late) return
  document.querySelectorAll('[data-folio-root]').forEach((element) => {
    if (!element._x_dataStack) window.Alpine.initTree(element)
  })
}

document.addEventListener('alpine:init', () => activate(false))

queueMicrotask(() => {
  if (window.Alpine && !registered) activate(true)
})

function activateNewEditors() {
  if (!window.Alpine || !registered) return
  boot()
  document.querySelectorAll('[data-folio-root]').forEach((element) => {
    if (!element._x_dataStack) window.Alpine.initTree(element)
  })
}

document.addEventListener('turbo:load', activateNewEditors)
document.addEventListener('turbo:render', activateNewEditors)

function refreshGalleries() {
  enhanceGalleries(document)
}

document.addEventListener('folio:change', () => queueMicrotask(refreshGalleries))
document.addEventListener('turbo:load', refreshGalleries)
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refreshGalleries)
else refreshGalleries()

document.addEventListener('selectionchange', () => {
  document.querySelectorAll('[data-folio-ready]').forEach((element) => {
    element._x_dataStack?.[0]?.onSelection?.()
  })
})

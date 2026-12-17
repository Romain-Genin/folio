const labels = () => {
  const english = (document.documentElement.lang || '').toLowerCase().startsWith('en')
  return english
    ? { close: 'Close', prev: 'Previous photo', next: 'Next photo' }
    : { close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante' }
}

let dialog
let figures = []
let index = 0

function ensureDialog() {
  if (dialog) return dialog
  const text = labels()
  dialog = document.createElement('dialog')
  dialog.className = 'folio-lightbox'
  dialog.innerHTML = `<button type="button" class="folio-lightbox-nav is-prev" data-dir="-1" aria-label="${text.prev}"></button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="folio-lightbox-nav is-next" data-dir="1" aria-label="${text.next}"></button><button type="button" class="folio-lightbox-close" data-close aria-label="${text.close}"></button>`
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')) {
      dialog.close()
      return
    }
    const direction = event.target.closest('[data-dir]')?.dataset.dir
    if (direction) show(index + Number(direction))
  })
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') show(index + 1)
    if (event.key === 'ArrowLeft') show(index - 1)
  })
  document.body.append(dialog)
  return dialog
}

function show(next) {
  if (!figures.length) return
  index = (next + figures.length) % figures.length
  const image = figures[index].querySelector('img')
  const caption = figures[index].querySelector('figcaption')
  const view = dialog.querySelector('img')
  const note = dialog.querySelector('figcaption')
  view.src = image?.getAttribute('src') || ''
  view.alt = image?.getAttribute('alt') || ''
  const text = caption?.textContent.trim() || ''
  note.textContent = text
  note.hidden = text === ''
  dialog.querySelectorAll('[data-dir]').forEach((button) => {
    button.hidden = figures.length < 2
  })
}

function openLightbox(gallery, image) {
  figures = [...gallery.querySelectorAll(':scope > figure')]
  const start = figures.findIndex((figure) => figure.contains(image))
  const box = ensureDialog()
  show(start < 0 ? 0 : start)
  if (!box.open) box.showModal()
}

function addSliderControls(gallery) {
  if (gallery.parentElement?.classList.contains('folio-gallery-frame')) return
  const frame = document.createElement('div')
  frame.className = 'folio-gallery-frame'
  const text = labels()
  gallery.before(frame)
  frame.append(gallery)
  for (const [direction, name, label] of [[-1, 'is-prev', text.prev], [1, 'is-next', text.next]]) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = `folio-gallery-nav ${name}`
    button.setAttribute('aria-label', label)
    button.addEventListener('click', () => {
      gallery.scrollBy({ left: gallery.clientWidth * direction, behavior: 'smooth' })
    })
    frame.append(button)
  }
}

export function enhanceGalleries(scope = document) {
  scope.querySelectorAll('.gallery').forEach((gallery) => {
    if (gallery.closest('.folio-canvas')) return
    if (gallery.dataset.folioGallery === '1') return
    gallery.dataset.folioGallery = '1'
    if (gallery.dataset.layout === 'slider') addSliderControls(gallery)
    if (gallery.dataset.lightbox === 'true') {
      gallery.addEventListener('click', (event) => {
        const image = event.target.closest('img')
        if (!image || !gallery.contains(image)) return
        event.preventDefault()
        openLightbox(gallery, image)
      })
    }
  })
}

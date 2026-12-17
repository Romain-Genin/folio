export function shellHtml() {
  return `
<div class="folio-shell" x-ref="shell" :class="{ dark: dark, 'is-fullscreen': fullscreen, 'is-over': over, 'is-dragover': dragover }" @dragover.prevent="dragover = true" @dragleave.prevent="dragover = false" @drop.prevent="onDrop($event)">
  <div class="folio-toolbar" x-ref="toolbar" role="toolbar" :aria-label="t('toolbar')" x-show="!config.readonly" @mousedown="keepSelection($event)">
    <div class="folio-group" x-show="featureOn('undo')">
      <button type="button" class="folio-btn" @click="run('undo')" :disabled="!canUndo" :aria-label="t('undo')"><span x-html="icon('undo')"></span></button>
      <button type="button" class="folio-btn" @click="run('redo')" :disabled="!canRedo" :aria-label="t('redo')"><span x-html="icon('redo')"></span></button>
    </div>
    <div class="folio-block" x-show="featureOn('headings')">
      <button type="button" class="folio-select" @click="blockMenu = !blockMenu" :aria-expanded="blockMenu">
        <span x-text="blockLabel"></span>
        <span class="folio-chevron" x-html="icon('chevron')"></span>
      </button>
      <div class="folio-block-menu" x-show="blockMenu" x-cloak @mousedown.prevent>
        <template x-for="option in blockOptions" :key="option.id">
          <button type="button" :class="{ 'is-on': blockType === option.id }" @click="run(option.id); blockMenu = false"><span x-text="option.label"></span></button>
        </template>
      </div>
    </div>
    <div class="folio-group">
      <button type="button" class="folio-btn" x-show="featureOn('bold')" @click="run('bold')" :aria-pressed="!!active.bold" :aria-label="t('bold')"><span x-html="icon('bold')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('italic')" @click="run('italic')" :aria-pressed="!!active.italic" :aria-label="t('italic')"><span x-html="icon('italic')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('underline')" @click="run('underline')" :aria-pressed="!!active.underline" :aria-label="t('underline')"><span x-html="icon('underline')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('strike')" @click="run('strike')" :aria-pressed="!!active.strike" :aria-label="t('strike')"><span x-html="icon('strike')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('code')" @click="run('code')" :aria-pressed="!!active.code" :aria-label="t('code')"><span x-html="icon('code')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('script')" @click="run('sub')" :aria-label="t('sub')"><span x-html="icon('sub')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('script')" @click="run('sup')" :aria-label="t('sup')"><span x-html="icon('sup')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('clear')" @click="run('clear')" :aria-label="t('clear')"><span x-html="icon('clear')"></span></button>
    </div>
    <div class="folio-group" x-show="featureOn('color') || featureOn('highlight')">
      <button type="button" class="folio-btn" x-show="featureOn('color')" @click="run('color')" :aria-label="t('color')"><span x-html="icon('color')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('highlight')" @click="run('highlight')" :aria-label="t('highlight')"><span x-html="icon('highlight')"></span></button>
    </div>
    <div class="folio-group" x-show="featureOn('align')">
      <button type="button" class="folio-btn" @click="run('align', 'left')" :aria-pressed="!!active.alignLeft" :aria-label="t('alignLeft')"><span x-html="icon('alignLeft')"></span></button>
      <button type="button" class="folio-btn" @click="run('align', 'center')" :aria-pressed="!!active.alignCenter" :aria-label="t('alignCenter')"><span x-html="icon('alignCenter')"></span></button>
      <button type="button" class="folio-btn" @click="run('align', 'right')" :aria-pressed="!!active.alignRight" :aria-label="t('alignRight')"><span x-html="icon('alignRight')"></span></button>
      <button type="button" class="folio-btn" @click="run('align', 'justify')" :aria-pressed="!!active.alignJustify" :aria-label="t('alignJustify')"><span x-html="icon('alignJustify')"></span></button>
    </div>
    <div class="folio-group" x-show="featureOn('ul') || featureOn('ol') || featureOn('task')">
      <button type="button" class="folio-btn" x-show="featureOn('ul')" @click="run('ul')" :aria-pressed="!!active.ul" :aria-label="t('ul')"><span x-html="icon('ul')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('ol')" @click="run('ol')" :aria-pressed="!!active.ol" :aria-label="t('ol')"><span x-html="icon('ol')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('task')" @click="run('task')" :aria-pressed="!!active.task" :aria-label="t('task')"><span x-html="icon('task')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('indent')" @click="run('outdent')" :aria-label="t('outdent')"><span x-html="icon('outdent')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('indent')" @click="run('indent')" :aria-label="t('indent')"><span x-html="icon('indent')"></span></button>
    </div>
    <div class="folio-group" x-show="featureOn('quote') || featureOn('callout') || featureOn('codeBlock') || featureOn('hr')">
      <button type="button" class="folio-btn" x-show="featureOn('quote')" @click="run('quote')" :aria-pressed="!!active.quote" :aria-label="t('quote')"><span x-html="icon('quote')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('callout')" @click="run('callout')" :aria-label="t('callout')"><span x-html="icon('callout')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('codeBlock')" @click="run('codeBlock')" :aria-pressed="!!active.codeBlock" :aria-label="t('slashCode')"><span x-html="icon('code')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('hr')" @click="run('hr')" :aria-label="t('hr')"><span x-html="icon('hr')"></span></button>
    </div>
    <div class="folio-group" x-show="featureOn('link') || featureOn('image') || featureOn('video') || featureOn('table')">
      <button type="button" class="folio-btn" x-show="featureOn('link')" @click="run('link')" :aria-pressed="!!active.link" :aria-label="t('link')"><span x-html="icon('link')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('image')" @click="run('image')" :aria-label="t('image')"><span x-html="icon('image')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('video')" @click="run('video')" :aria-label="t('video')"><span x-html="icon('video')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('table')" @click="run('table')" :aria-pressed="!!active.table" :aria-label="t('table')"><span x-html="icon('table')"></span></button>
    </div>
    <div class="folio-group" x-show="active.callout">
      <button type="button" class="folio-btn" @click="setTone('note')" :aria-pressed="active.callout === 'note'" :aria-label="t('note')">N</button>
      <button type="button" class="folio-btn" @click="setTone('tip')" :aria-pressed="active.callout === 'tip'" :aria-label="t('tip')">C</button>
      <button type="button" class="folio-btn" @click="setTone('warning')" :aria-pressed="active.callout === 'warning'" :aria-label="t('warning')">V</button>
    </div>
    <div class="folio-group" x-show="active.codeBlock && featureOn('codeBlock')">
      <select class="folio-lang" :aria-label="t('lang')" :value="active.lang || 'text'" @change="setLang($event)">
        <template x-for="lang in langs" :key="lang"><option :value="lang" x-text="lang"></option></template>
      </select>
    </div>
    <div class="folio-group" x-show="active.table && featureOn('table')">
      <button type="button" class="folio-btn" @click="table('rowBefore')" :aria-label="t('rowBefore')"><span x-html="icon('row')"></span></button>
      <button type="button" class="folio-btn" @click="table('rowAfter')" :aria-label="t('rowAfter')"><span x-html="icon('row')"></span></button>
      <button type="button" class="folio-btn" @click="table('colBefore')" :aria-label="t('colBefore')"><span x-html="icon('col')"></span></button>
      <button type="button" class="folio-btn" @click="table('colAfter')" :aria-label="t('colAfter')"><span x-html="icon('col')"></span></button>
      <button type="button" class="folio-btn" @click="table('header')" :aria-label="t('header')"><span x-html="icon('table')"></span></button>
      <button type="button" class="folio-btn" @click="table('delRow')" :aria-label="t('delRow')"><span x-html="icon('trash')"></span></button>
      <button type="button" class="folio-btn" @click="table('delCol')" :aria-label="t('delCol')"><span x-html="icon('trash')"></span></button>
      <button type="button" class="folio-btn" @click="table('delTable')" :aria-label="t('delTable')"><span x-html="icon('trash')"></span></button>
    </div>
    <div class="folio-group">
      <button type="button" class="folio-btn" x-show="featureOn('source')" @click="run('source')" :aria-pressed="source" :aria-label="t('source')"><span x-html="icon('source')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('shortcuts')" @click="run('shortcuts')" :aria-label="t('shortcuts')"><span x-html="icon('shortcuts')"></span></button>
      <button type="button" class="folio-btn" x-show="featureOn('fullscreen')" @click="run('fullscreen')" :aria-label="fullscreen ? t('shrink') : t('fullscreen')"><span x-html="icon(fullscreen ? 'shrink' : 'fullscreen')"></span></button>
    </div>
  </div>
  <div class="folio-stage" x-ref="stage" @mousemove="onStageMove($event)" @mouseleave="handle.show = false">
    <div class="folio-affordance" x-show="handle.show && !source && !config.readonly && featureOn('slash')" x-cloak :style="'top:' + handle.y + 'px'">
      <button type="button" class="folio-mini" @mousedown.prevent @click="insertBelow()" :aria-label="t('insert')"><span x-html="icon('plus')"></span></button>
      <button type="button" class="folio-mini" @pointerdown.prevent="startDrag($event)" :aria-label="t('drag')"><span x-html="icon('grip')"></span></button>
    </div>
    <div class="folio-drop-line" x-show="dragging" x-cloak :style="'top:' + dropLine + 'px'"></div>
    <div class="folio-canvas" x-ref="canvas" x-show="!source" contenteditable="true" role="textbox" aria-multiline="true" :aria-label="t('canvas')" :data-placeholder="config.placeholder || t('placeholder')" spellcheck="true" @input="onInput()" @keydown="onKeydown($event)" @keyup="onKeyup($event)" @paste="onPaste($event)" @click="onCanvasClick($event)" @focus="prepareCanvas()" @compositionstart="composing = true" @compositionend="composing = false; onInput()"></div>
    <textarea class="folio-source" x-ref="source" x-show="source" x-cloak x-model="sourceText" spellcheck="false" :aria-label="t('sourceLabel')"></textarea>
  </div>
  <footer class="folio-footer" x-show="!config.readonly">
    <p>
      <span class="folio-count"><span x-text="words"></span> <span x-text="wordsLabel()"></span></span>
      <span class="folio-dot"></span>
      <span class="folio-count"><span x-text="chars"></span> <span x-text="charsLabel()"></span></span>
      <span class="folio-dot"></span>
      <span x-text="minutes"></span> <span x-text="t('minute')"></span>
      <span class="folio-error" x-show="error" x-cloak x-text="error"></span>
    </p>
    <p>
      <button type="button" class="folio-text-btn" x-show="config.themeToggle !== false" @click="toggleTheme()" :aria-label="t('theme')"><span x-html="icon(dark ? 'sun' : 'moon')"></span></button>
    </p>
  </footer>
  <input class="folio-file" x-ref="file" type="file" accept="image/png,image/jpeg,image/gif,image/webp,image/avif" multiple @change="onFile($event)">
</div>
<template x-teleport="body">
  <div x-show="bubble.show" x-cloak>
  <div class="folio-bubble" :class="{ flip: bubble.flip }" :style="'left:' + bubble.x + 'px;top:' + bubble.y + 'px'" @mousedown.prevent>
    <button type="button" class="folio-btn" @click="run('bold')" :aria-pressed="!!active.bold" :aria-label="t('bold')"><span x-html="icon('bold')"></span></button>
    <button type="button" class="folio-btn" @click="run('italic')" :aria-pressed="!!active.italic" :aria-label="t('italic')"><span x-html="icon('italic')"></span></button>
    <button type="button" class="folio-btn" @click="run('underline')" :aria-pressed="!!active.underline" :aria-label="t('underline')"><span x-html="icon('underline')"></span></button>
    <button type="button" class="folio-btn" @click="run('strike')" :aria-pressed="!!active.strike" :aria-label="t('strike')"><span x-html="icon('strike')"></span></button>
    <button type="button" class="folio-btn" @click="run('code')" :aria-pressed="!!active.code" :aria-label="t('code')"><span x-html="icon('code')"></span></button>
    <button type="button" class="folio-btn" @click="run('link')" :aria-pressed="!!active.link" :aria-label="t('link')"><span x-html="icon('link')"></span></button>
    <button type="button" class="folio-btn" @click="run('highlight')" :aria-label="t('highlight')"><span x-html="icon('highlight')"></span></button>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-menu" x-show="slash.open" x-cloak :class="{ dark: dark }" :style="'left:' + slash.x + 'px;top:' + slash.y + 'px'" @mousedown.prevent>
    <template x-for="(item, index) in slashItems" :key="item.id">
      <button type="button" :class="{ 'is-on': index === slash.index }" @click="applySlash(item)">
        <span class="folio-slash-icon" x-html="icon(item.icon)"></span>
        <span><strong x-text="t(item.title)"></strong><small x-text="t(item.hint)"></small></span>
      </button>
    </template>
    <p class="folio-empty" x-show="slashItems.length === 0" x-text="t('slashEmpty')"></p>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-menu" x-show="mention.open" x-cloak :class="{ dark: dark }" :style="'left:' + mention.x + 'px;top:' + mention.y + 'px'" @mousedown.prevent>
    <template x-for="(item, index) in mentionItems" :key="item.id">
      <button type="button" :class="{ 'is-on': index === mention.index }" @click="applyMention(item)">
        <span class="folio-slash-icon" x-html="icon('type')"></span>
        <span><strong x-text="item.label"></strong><small x-text="t('mention')"></small></span>
      </button>
    </template>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'link'" x-cloak :class="{ dark: dark }" :style="'left:' + pop.x + 'px;top:' + pop.y + 'px'">
    <label class="folio-field"><span x-text="t('linkUrl')"></span><input type="url" x-model="link.href" @keydown.enter.prevent="confirmLink()"></label>
    <label class="folio-check"><input type="checkbox" x-model="link.blank"><span x-text="t('linkBlank')"></span></label>
    <div class="folio-actions">
      <button type="button" class="folio-primary" @click="confirmLink()" x-text="t('apply')"></button>
      <button type="button" class="folio-ghost" x-show="active.link" @click="removeLink()" x-text="t('remove')"></button>
    </div>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'image'" x-cloak :class="{ dark: dark }" :style="'left:' + pop.x + 'px;top:' + pop.y + 'px'">
    <p class="folio-progress" x-show="image.batchTotal > 1" x-text="t('galleryProgress').replace('{n}', image.batchIndex).replace('{total}', image.batchTotal)"></p>
    <label class="folio-field" x-show="!image.batchTotal"><span x-text="t('imageUrl')"></span><input type="url" x-model="image.src"></label>
    <div class="folio-inline-actions" x-show="!image.batchTotal">
      <button type="button" class="folio-ghost" @click="$refs.file.click()" x-text="t('upload')"></button>
      <span class="folio-file-name" x-show="image.name" x-text="image.name"></span>
    </div>
    <p class="folio-file-name" x-show="image.batchTotal" x-text="image.name"></p>
    <label class="folio-field"><span x-text="t('imageAlt')"></span><input type="text" x-model="image.alt" :disabled="image.decorative" @keydown.enter.prevent="confirmImage()"></label>
    <label class="folio-check"><input type="checkbox" x-model="image.decorative"><span x-text="t('imageDecorative')"></span></label>
    <p class="folio-hint" x-show="image.decorative" x-text="t('imageDecorativeHint')"></p>
    <div x-show="image.gallery">
      <div class="folio-field">
        <span x-text="t('galleryLayout')"></span>
        <div class="folio-inline-actions">
          <button type="button" class="folio-ghost" @click="image.layout = 'grid'" :aria-pressed="image.layout === 'grid'" x-text="t('galleryGrid')"></button>
          <button type="button" class="folio-ghost" @click="image.layout = 'slider'" :aria-pressed="image.layout === 'slider'" x-text="t('gallerySlider')"></button>
        </div>
      </div>
      <label class="folio-check"><input type="checkbox" x-model="image.lightbox"><span x-text="t('galleryLightbox')"></span></label>
    </div>
    <label class="folio-field" x-show="!image.gallery"><span x-text="t('imageWidth')"></span><input type="range" min="30" max="100" step="5" x-model="image.width"></label>
    <div class="folio-inline-actions" x-show="!image.gallery" style="margin-bottom:10px">
      <button type="button" class="folio-btn" @click="image.align = 'left'" :aria-pressed="image.align === 'left'" :aria-label="t('alignLeft')"><span x-html="icon('alignLeft')"></span></button>
      <button type="button" class="folio-btn" @click="image.align = 'center'" :aria-pressed="image.align === 'center'" :aria-label="t('alignCenter')"><span x-html="icon('alignCenter')"></span></button>
      <button type="button" class="folio-btn" @click="image.align = 'right'" :aria-pressed="image.align === 'right'" :aria-label="t('alignRight')"><span x-html="icon('alignRight')"></span></button>
    </div>
    <div class="folio-actions">
      <button type="button" class="folio-primary" @click="confirmImage()" x-text="t('apply')"></button>
      <button type="button" class="folio-ghost" x-show="image.batchTotal > 1" @click="skipQueued()" x-text="t('gallerySkip')"></button>
      <button type="button" class="folio-ghost" x-show="active.figure && !image.batchTotal" @click="deleteFigure()" x-text="t('delete')"></button>
    </div>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'video'" x-cloak :class="{ dark: dark }" :style="'left:' + pop.x + 'px;top:' + pop.y + 'px'">
    <label class="folio-field"><span x-text="t('videoUrl')"></span><input type="url" x-model="video.url" @keydown.enter.prevent="confirmVideo()"></label>
    <button type="button" class="folio-primary" @click="confirmVideo()" x-text="t('apply')"></button>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'color' || pop.name === 'highlight'" x-cloak :class="{ dark: dark }" :style="'left:' + pop.x + 'px;top:' + pop.y + 'px'">
    <div class="folio-swatches" x-show="pop.name === 'color'">
      <template x-for="swatch in textColors" :key="swatch.name">
        <button type="button" class="folio-swatch" :style="'background:' + swatch.color" :aria-label="swatch.name" @click="applyColor(swatch.color)"></button>
      </template>
    </div>
    <div class="folio-swatches" x-show="pop.name === 'highlight'">
      <template x-for="swatch in highlights" :key="swatch.name">
        <button type="button" class="folio-swatch" :style="'background:' + swatch.color" :aria-label="swatch.name" @click="applyHighlight(swatch)"></button>
      </template>
    </div>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-modal" x-show="shortcuts" x-cloak @click.self="shortcuts = false">
    <div class="folio-dialog" :class="{ dark: dark }" role="dialog" aria-modal="true" :aria-label="t('shortcutsTitle')">
      <h2 x-text="t('shortcutsTitle')"></h2>
      <template x-for="row in shortcutRows" :key="row.label">
        <div class="folio-shortcut"><span x-text="row.label"></span><kbd x-text="row.keys"></kbd></div>
      </template>
      <div class="folio-actions" style="margin:14px 0">
        <button type="button" class="folio-ghost" @click="shortcuts = false" x-text="t('cancel')"></button>
      </div>
    </div>
  </div>
</template>
`
}

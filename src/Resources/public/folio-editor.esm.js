const lt = {
  bold: '<path d="M7 5.5h6.2a3.2 3.2 0 0 1 0 6.4H7z"/><path d="M7 11.9h7.2a3.3 3.3 0 0 1 0 6.6H7z"/>',
  italic: '<path d="M15 5H9"/><path d="M15 19H9"/><path d="M14 5 10 19"/>',
  underline: '<path d="M7 4.5v6.2a5 5 0 0 0 10 0V4.5"/><path d="M6 19.5h12"/>',
  strike: '<path d="M5 12h14"/><path d="M8 8.2A3.4 3.4 0 0 1 12 6c2.3 0 3.8 1.2 3.8 2.9"/><path d="M16 16.2A3.5 3.5 0 0 1 12 18.5c-2.4 0-4-1.3-4-3.1"/>',
  code: '<path d="m9 8-4 4 4 4"/><path d="m15 8 4 4-4 4"/>',
  sub: '<path d="M6 7h6l-6 8h6"/><path d="M16 16.5h4.2"/><path d="M18.1 16.5v4"/>',
  sup: '<path d="M5 15h6l-6-8h6"/><path d="M16 4.5h4.2"/><path d="M18.1 4.5v4"/>',
  clear: '<path d="M5 8h9"/><path d="m8 8 4.5 10"/><path d="m14 8 2 4.2"/><path d="M16 16.5 19.5 20"/><path d="m19.5 16.5-3.5 3.5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.4l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.4l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.3"/><path d="m8 16 2.4-2.4a1.2 1.2 0 0 1 1.7 0L16 17"/>',
  video: '<rect x="3.5" y="6" width="12" height="12" rx="2"/><path d="m15.5 10.5 5-2.5v8l-5-2.5z"/>',
  table: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M4 10h16M4 15h16M10 5v14M15 5v14"/>',
  quote: '<path d="M8 16c-2.5 0-4-1.6-4-4V7h5v5H6.8"/><path d="M18 16c-2.5 0-4-1.6-4-4V7h5v5h-2.2"/>',
  ul: '<path d="M9 7h11"/><path d="M9 12h11"/><path d="M9 17h11"/><circle cx="4.8" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="4.8" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.8" cy="17" r="1" fill="currentColor" stroke="none"/>',
  ol: '<path d="M10 7h10"/><path d="M10 12h10"/><path d="M10 17h10"/><path d="M4 8.2V5.5l-1 .6"/><path d="M3.2 12h2.2l-2 2.2h2.3"/><path d="M3.3 16.2h2.4c0 1.4-2.4 1.5-2.4 2.6h2.5"/>',
  task: '<rect x="4" y="4.5" width="6.5" height="6.5" rx="1.2"/><path d="M5.6 7.7 7 9.1 9.6 6.4"/><path d="M13 7.5h7"/><path d="M13 12h7"/><path d="M13 16.5h7"/>',
  alignLeft: '<path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h14"/>',
  alignCenter: '<path d="M4 6h16"/><path d="M7 12h10"/><path d="M5 18h14"/>',
  alignRight: '<path d="M4 6h16"/><path d="M10 12h10"/><path d="M6 18h14"/>',
  alignJustify: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  hr: '<path d="M4 12h16"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.2a5.8 5.8 0 1 1 0 11.6H12"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.8a5.8 5.8 0 1 0 0 11.6H12"/>',
  source: '<path d="m8 8-3.5 4L8 16"/><path d="m16 8 3.5 4-3.5 4"/><path d="m13 6-2 12"/>',
  shortcuts: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7 10h.01M12 10h.01M17 10h.01M8 14h8"/>',
  fullscreen: '<path d="M9 4H4v5"/><path d="M15 4h5v5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>',
  shrink: '<path d="M4 9h5V4"/><path d="M20 9h-5V4"/><path d="M4 15h5v5"/><path d="M20 15h-5v5"/>',
  sun: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>',
  moon: '<path d="M16 3.5A7.5 7.5 0 1 0 20.5 14 6 6 0 0 1 16 3.5z"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  grip: '<circle cx="9" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="17" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="1" fill="currentColor" stroke="none"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  color: '<path d="M12 4.5c2.8 3.2 5 5.7 5 8.3a5 5 0 0 1-10 0c0-2.6 2.2-5.1 5-8.3z"/>',
  highlight: '<path d="m5 16 7.2-7.2a2 2 0 0 1 2.8 0L17 10.8a2 2 0 0 1 0 2.8L12 16"/><path d="M5 16h7"/><path d="M7 20h10"/>',
  callout: '<path d="M12 8v5"/><path d="M12 16h.01"/><circle cx="12" cy="12" r="8"/>',
  trash: '<path d="M5 8h14"/><path d="M9 8V6h6v2"/><path d="m7 8 1 11h8l1-11"/>',
  row: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M4 12h16"/><path d="M12 12v7"/>',
  col: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M12 5v14"/><path d="M12 12h8"/>',
  outdent: '<path d="M11 7h9"/><path d="M11 12h9"/><path d="M11 17h9"/><path d="M7 9 4 12l3 3"/>',
  indent: '<path d="M11 7h9"/><path d="M11 12h9"/><path d="M11 17h9"/><path d="m4 9 3 3-3 3"/>',
  check: '<path d="m5 12 4.2 4.2L19 7.5"/>',
  type: '<path d="M5 6h14"/><path d="M12 6v12"/>',
  external: '<path d="M10 6H6v12h12v-4"/><path d="M13 5h6v6"/><path d="M19 5 11 13"/>'
};
function ct(t) {
  return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lt[t] || ""}</svg>`;
}
const j = {
  fr: {
    canvas: "Zone d’édition",
    toolbar: "Mise en forme",
    placeholder: "Écrivez, ou tapez / pour insérer un bloc…",
    bold: "Gras",
    italic: "Italique",
    underline: "Souligné",
    strike: "Barré",
    code: "Code",
    sub: "Indice",
    sup: "Exposant",
    clear: "Effacer le format",
    link: "Lien",
    image: "Image",
    video: "Vidéo",
    table: "Tableau",
    quote: "Citation",
    ul: "Liste à puces",
    ol: "Liste numérotée",
    task: "Liste de tâches",
    alignLeft: "Aligner à gauche",
    alignCenter: "Centrer",
    alignRight: "Aligner à droite",
    alignJustify: "Justifier",
    hr: "Séparateur",
    undo: "Annuler",
    redo: "Rétablir",
    source: "Code HTML",
    shortcuts: "Raccourcis",
    fullscreen: "Plein écran",
    shrink: "Quitter le plein écran",
    theme: "Thème",
    color: "Couleur du texte",
    highlight: "Surlignage",
    callout: "Encadré",
    indent: "Augmenter le retrait",
    outdent: "Diminuer le retrait",
    block_p: "Texte",
    block_h1: "Titre",
    block_h2: "Sous-titre",
    block_h3: "Intertitre",
    block_h4: "Petit titre",
    block_task: "Tâche",
    words: "mots",
    chars: "caractères",
    minute: "min de lecture",
    linkUrl: "Adresse du lien",
    linkBlank: "Ouvrir dans un nouvel onglet",
    apply: "Appliquer",
    remove: "Retirer",
    cancel: "Fermer",
    imageUrl: "Adresse de l’image",
    imageAlt: "Texte alternatif",
    imageDecorative: "Image décorative",
    imageDecorativeHint: "Elle n’apporte rien au texte : le lecteur d’écran l’ignore.",
    altRequired: "Décrivez l’image, ou cochez « image décorative ».",
    galleryProgress: "Photo {n} sur {total}",
    galleryLayout: "Présentation",
    galleryGrid: "Grille",
    gallerySlider: "Défilement",
    galleryLightbox: "Ouvrir en grand au clic",
    gallerySkip: "Passer cette photo",
    imageWidth: "Largeur",
    upload: "Importer",
    videoUrl: "Lien YouTube ou Vimeo",
    caption: "Légende",
    slashEmpty: "Aucun bloc",
    slashText: "Texte",
    slashTextHint: "Paragraphe",
    slashH1: "Titre",
    slashH1Hint: "Grande section",
    slashH2: "Sous-titre",
    slashH2Hint: "Section",
    slashH3: "Intertitre",
    slashH3Hint: "Sous-section",
    slashUl: "Liste à puces",
    slashUlHint: "Points simples",
    slashOl: "Liste numérotée",
    slashOlHint: "Étapes",
    slashTask: "Tâches",
    slashTaskHint: "Cases à cocher",
    slashQuote: "Citation",
    slashQuoteHint: "Extrait mis en avant",
    slashCallout: "Encadré",
    slashCalloutHint: "Note, conseil ou vigilance",
    slashCode: "Bloc de code",
    slashCodeHint: "Extrait monospacé",
    slashHr: "Séparateur",
    slashHrHint: "Ligne de respiration",
    slashTable: "Tableau",
    slashTableHint: "Trois colonnes",
    slashImage: "Image",
    slashImageHint: "Fichier ou adresse",
    slashVideo: "Vidéo",
    slashVideoHint: "YouTube ou Vimeo",
    note: "Note",
    tip: "Conseil",
    warning: "Vigilance",
    rowAfter: "Ligne dessous",
    rowBefore: "Ligne dessus",
    colAfter: "Colonne à droite",
    colBefore: "Colonne à gauche",
    delRow: "Supprimer la ligne",
    delCol: "Supprimer la colonne",
    delTable: "Supprimer le tableau",
    header: "Ligne d’en-tête",
    delete: "Supprimer",
    badUrl: "Cette adresse n’est pas utilisable.",
    badVideo: "Collez un lien YouTube ou Vimeo.",
    notImage: "Ce fichier n’est pas une image.",
    tooHeavy: "Image trop lourde sans URL d’envoi (1,5 Mo).",
    uploadFailed: "L’envoi de l’image a échoué.",
    tooLong: "Le texte dépasse la longueur maximale.",
    sourceLabel: "HTML du document",
    shortcutsTitle: "Raccourcis clavier",
    mention: "Mention",
    lang: "Langage",
    check: "Cocher",
    drag: "Déplacer le bloc",
    insert: "Insérer dessous"
  },
  en: {
    canvas: "Writing area",
    toolbar: "Formatting",
    placeholder: "Write, or type / to insert a block…",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
    strike: "Strikethrough",
    code: "Code",
    sub: "Subscript",
    sup: "Superscript",
    clear: "Clear formatting",
    link: "Link",
    image: "Image",
    video: "Video",
    table: "Table",
    quote: "Quote",
    ul: "Bulleted list",
    ol: "Numbered list",
    task: "Task list",
    alignLeft: "Align left",
    alignCenter: "Center",
    alignRight: "Align right",
    alignJustify: "Justify",
    hr: "Divider",
    undo: "Undo",
    redo: "Redo",
    source: "HTML",
    shortcuts: "Shortcuts",
    fullscreen: "Fullscreen",
    shrink: "Exit fullscreen",
    theme: "Theme",
    color: "Text color",
    highlight: "Highlight",
    callout: "Callout",
    indent: "Increase indent",
    outdent: "Decrease indent",
    block_p: "Text",
    block_h1: "Title",
    block_h2: "Heading",
    block_h3: "Subheading",
    block_h4: "Small heading",
    block_task: "Task",
    words: "words",
    chars: "characters",
    minute: "min read",
    linkUrl: "Link address",
    linkBlank: "Open in a new tab",
    apply: "Apply",
    remove: "Remove",
    cancel: "Close",
    imageUrl: "Image address",
    imageAlt: "Alternative text",
    imageDecorative: "Decorative image",
    imageDecorativeHint: "It adds nothing to the text: screen readers skip it.",
    altRequired: "Describe the image, or mark it as decorative.",
    galleryProgress: "Photo {n} of {total}",
    galleryLayout: "Layout",
    galleryGrid: "Grid",
    gallerySlider: "Slider",
    galleryLightbox: "Open large on click",
    gallerySkip: "Skip this photo",
    imageWidth: "Width",
    upload: "Upload",
    videoUrl: "YouTube or Vimeo link",
    caption: "Caption",
    slashEmpty: "No block",
    slashText: "Text",
    slashTextHint: "Paragraph",
    slashH1: "Title",
    slashH1Hint: "Large section",
    slashH2: "Heading",
    slashH2Hint: "Section",
    slashH3: "Subheading",
    slashH3Hint: "Smaller section",
    slashUl: "Bulleted list",
    slashUlHint: "Simple points",
    slashOl: "Numbered list",
    slashOlHint: "Steps",
    slashTask: "Tasks",
    slashTaskHint: "Checkboxes",
    slashQuote: "Quote",
    slashQuoteHint: "Pulled excerpt",
    slashCallout: "Callout",
    slashCalloutHint: "Note, tip or warning",
    slashCode: "Code block",
    slashCodeHint: "Monospaced excerpt",
    slashHr: "Divider",
    slashHrHint: "A pause in the page",
    slashTable: "Table",
    slashTableHint: "Three columns",
    slashImage: "Image",
    slashImageHint: "File or address",
    slashVideo: "Video",
    slashVideoHint: "YouTube or Vimeo",
    note: "Note",
    tip: "Tip",
    warning: "Warning",
    rowAfter: "Row below",
    rowBefore: "Row above",
    colAfter: "Column right",
    colBefore: "Column left",
    delRow: "Delete row",
    delCol: "Delete column",
    delTable: "Delete table",
    header: "Header row",
    delete: "Delete",
    badUrl: "This address cannot be used.",
    badVideo: "Paste a YouTube or Vimeo link.",
    notImage: "This file is not an image.",
    tooHeavy: "Image is too large without an upload URL (1.5 MB).",
    uploadFailed: "Image upload failed.",
    tooLong: "The text exceeds the maximum length.",
    sourceLabel: "Document HTML",
    shortcutsTitle: "Keyboard shortcuts",
    mention: "Mention",
    lang: "Language",
    check: "Toggle",
    drag: "Move block",
    insert: "Insert below"
  }
};
function ut(t, e) {
  var o;
  return ((o = j[t]) == null ? void 0 : o[e]) || j.fr[e] || e;
}
const ht = /* @__PURE__ */ new Set([
  "script",
  "style",
  "noscript",
  "object",
  "embed",
  "form",
  "input",
  "textarea",
  "select",
  "option",
  "meta",
  "link",
  "svg",
  "math"
]), dt = /* @__PURE__ */ new Set([
  "p",
  "br",
  "h1",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "ul",
  "ol",
  "li",
  "strong",
  "em",
  "u",
  "s",
  "a",
  "code",
  "pre",
  "hr",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "img",
  "figure",
  "figcaption",
  "mark",
  "span",
  "sub",
  "sup",
  "aside",
  "div",
  "button",
  "iframe"
]), pt = /* @__PURE__ */ new Set(["p", "h1", "h2", "h3", "h4", "blockquote", "li", "td", "th"]);
function C(t) {
  if (!t || !t.trim()) return "";
  const e = t.length > 5e5 ? t.slice(0, 5e5) : t, o = new DOMParser().parseFromString(`<body>${e}</body>`, "text/html");
  [...o.body.childNodes].forEach((a) => {
    a.nodeType === Node.ELEMENT_NODE ? G(a) : a.nodeType === Node.TEXT_NODE ? a.nodeValue = w(a.nodeValue) : a.remove();
  });
  const i = o.body.innerHTML.trim();
  return /^(?:<p>(?:<br\s*\/?>|&nbsp;|\s)*<\/p>\s*)+$/i.test(i) ? "" : i;
}
function ft(t) {
  return C(t).replace(/>(\s*)</g, `>
<`);
}
function G(t) {
  var a;
  let e = t.tagName.toLowerCase();
  if (ht.has(e)) {
    t.remove();
    return;
  }
  if (e === "font") {
    const s = t.getAttribute("color") || "";
    t = I(t, "span"), X(s) && t.setAttribute("style", `color: ${s}`), e = "span";
  }
  const o = { b: "strong", i: "em", strike: "s", del: "s", h5: "h4", h6: "h4" };
  if (o[e] && (t = I(t, o[e]), e = o[e]), [...t.childNodes].forEach((s) => {
    s.nodeType === Node.ELEMENT_NODE ? G(s) : s.nodeType === Node.TEXT_NODE ? s.nodeValue = w(s.nodeValue) : s.remove();
  }), !dt.has(e)) {
    B(t);
    return;
  }
  const i = e === "div" && (t.getAttribute("class") || "").split(/\s+/).includes("gallery");
  if (e === "div" && !i && ((a = t.parentElement) == null ? void 0 : a.tagName.toLowerCase()) !== "li" && (t = I(t, "p"), e = "p"), bt(t, e), mt(t, e)) {
    e === "iframe" || e === "button" ? t.remove() : B(t);
    return;
  }
  e === "span" && t.attributes.length === 0 && B(t);
}
function bt(t, e) {
  var Q;
  const o = t.getAttribute("style"), i = t.getAttribute("href"), a = t.getAttribute("src"), s = t.getAttribute("alt"), n = t.getAttribute("title"), r = t.getAttribute("width"), l = t.getAttribute("height"), u = t.getAttribute("target"), O = t.getAttribute("colspan"), N = t.getAttribute("rowspan"), d = {
    type: t.getAttribute("data-type"),
    checked: t.getAttribute("data-checked"),
    align: t.getAttribute("data-align"),
    tone: t.getAttribute("data-tone"),
    color: t.getAttribute("data-color"),
    lang: t.getAttribute("data-lang"),
    mention: t.getAttribute("data-mention"),
    placeholder: t.getAttribute("data-placeholder"),
    decorative: t.getAttribute("data-decorative"),
    layout: t.getAttribute("data-layout"),
    lightbox: t.getAttribute("data-lightbox")
  }, y = t.getAttribute("class"), nt = t.getAttribute("aria-label");
  if ([...t.attributes].forEach((c) => t.removeAttribute(c.name)), pt.has(e)) {
    const c = R(o, ["text-align"]);
    c && t.setAttribute("style", c);
  }
  if (e === "a") {
    const c = gt(i);
    if (!c) return;
    t.setAttribute("href", c), u === "_blank" && (t.setAttribute("target", "_blank"), t.setAttribute("rel", "noopener noreferrer"));
  }
  if (e === "img") {
    const c = yt(a);
    if (!c) return;
    t.setAttribute("src", c), d.decorative === "true" ? (t.setAttribute("alt", ""), t.setAttribute("data-decorative", "true")) : t.setAttribute("alt", L(s, 300));
    for (const [rt, D] of [["width", r], ["height", l]])
      D && /^\d{1,4}(%|px)?$/.test(D) && t.setAttribute(rt, D);
    const x = R(o, ["width"]);
    x && t.setAttribute("style", x);
  }
  if (e === "iframe") {
    const c = xt(a);
    if (!c) return;
    t.setAttribute("src", c);
    const x = L(n, 120);
    x && t.setAttribute("title", x), t.setAttribute("loading", "lazy"), t.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), t.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"), t.setAttribute("allowfullscreen", "allowfullscreen");
  }
  if (e === "mark" || e === "span") {
    const x = R(o, e === "mark" ? ["background-color"] : ["color", "background-color"]);
    x && t.setAttribute("style", x);
  }
  if (e === "mark" && ["sand", "moss", "blush", "sky", "apricot"].includes(d.color) && t.setAttribute("data-color", d.color), e === "span" && y === "folio-mention" && d.mention && /^[\w-]{1,64}$/.test(d.mention) && (t.setAttribute("class", "folio-mention"), t.setAttribute("data-mention", d.mention), t.setAttribute("contenteditable", "false")), e === "ul" && d.type === "taskList" && t.setAttribute("data-type", "taskList"), e === "li" && ((Q = t.parentElement) == null ? void 0 : Q.dataset.type) === "taskList" && t.setAttribute("data-checked", d.checked === "true" ? "true" : "false"), e === "pre" && (t.setAttribute("class", "folio-code"), d.lang && /^[a-z0-9_+-]{1,20}$/i.test(d.lang) && t.setAttribute("data-lang", d.lang.toLowerCase())), e === "code" && y && /^language-[a-z0-9_+-]{1,20}$/.test(y) && t.setAttribute("class", y), e === "table" && t.setAttribute("class", "folio-table"), e === "div" && (y || "").split(/\s+/).includes("gallery") && (t.setAttribute("class", "gallery"), t.setAttribute("data-layout", d.layout === "slider" ? "slider" : "grid"), d.lightbox === "true" && t.setAttribute("data-lightbox", "true"), [...t.childNodes].forEach((c) => {
    c.nodeType === Node.ELEMENT_NODE && c.tagName === "FIGURE" && c.querySelector("img") || c.remove();
  })), e === "figure" && y === "folio-figure" && (t.setAttribute("class", "folio-figure"), ["left", "center", "right"].includes(d.align) && t.setAttribute("data-align", d.align)), e === "figure" && y === "folio-embed" && (t.setAttribute("class", "folio-embed"), t.setAttribute("contenteditable", "false")), e === "figcaption") {
    const c = L(d.placeholder, 80);
    c && t.setAttribute("data-placeholder", c);
  }
  if (e === "aside" && (t.setAttribute("class", "folio-callout"), t.setAttribute("data-tone", ["note", "tip", "warning"].includes(d.tone) ? d.tone : "note")), e === "button" && y === "folio-tick") {
    t.setAttribute("type", "button"), t.setAttribute("class", "folio-tick"), t.setAttribute("contenteditable", "false");
    const c = L(nt, 80);
    c && t.setAttribute("aria-label", c);
  }
  (e === "td" || e === "th") && (O && /^[1-9]\d?$/.test(O) && t.setAttribute("colspan", O), N && /^[1-9]\d?$/.test(N) && t.setAttribute("rowspan", N));
}
function mt(t, e) {
  return e === "a" && !t.hasAttribute("href") || (e === "img" || e === "iframe") && !t.hasAttribute("src") || e === "div" && t.getAttribute("class") === "gallery" && !t.querySelector("img") || e === "button" && t.getAttribute("class") !== "folio-tick";
}
function gt(t) {
  const e = (t || "").trim();
  return !e || /[\u0000-\u001f]/.test(e) || /^(javascript|data|vbscript):/i.test(e) ? null : /^(#|\/|\.\.\/|\.\/|\?)/.test(e) || /^https?:\/\//i.test(e) || /^mailto:/i.test(e) ? e : null;
}
function yt(t) {
  const e = (t || "").trim();
  return !e || /[\u0000-\u001f]/.test(e) ? null : /^https?:\/\//i.test(e) || e.startsWith("/") ? e : e.length <= 25e5 && /^data:image\/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i.test(e) ? e.replace(/\s+/g, "") : null;
}
function xt(t) {
  try {
    const e = new URL(t);
    if (e.protocol !== "https:") return null;
    const o = e.hostname.toLowerCase(), i = {
      "www.youtube-nocookie.com": /^\/embed\/[\w-]{6,}$/,
      "www.youtube.com": /^\/embed\/[\w-]{6,}$/,
      "player.vimeo.com": /^\/video\/\d+$/
    };
    return !i[o] || !i[o].test(e.pathname) ? null : `https://${o}${e.pathname}`;
  } catch {
    return null;
  }
}
function kt(t) {
  try {
    const e = new URL((t || "").trim()), o = e.hostname.replace(/^www\./, "");
    if (o === "youtu.be") {
      const i = e.pathname.split("/").filter(Boolean)[0];
      return i && /^[\w-]{6,}$/.test(i) ? `https://www.youtube-nocookie.com/embed/${i}` : null;
    }
    if (o === "youtube.com" || o === "youtube-nocookie.com") {
      const i = e.searchParams.get("v") || e.pathname.split("/").filter(Boolean).pop();
      return i && /^[\w-]{6,}$/.test(i) ? `https://www.youtube-nocookie.com/embed/${i}` : null;
    }
    if (o === "vimeo.com" || o === "player.vimeo.com") {
      const i = e.pathname.split("/").filter((a) => /^\d+$/.test(a)).pop();
      return i ? `https://player.vimeo.com/video/${i}` : null;
    }
  } catch {
    return null;
  }
  return null;
}
function R(t, e) {
  if (!t) return null;
  const o = [];
  for (const i of t.split(";")) {
    const a = i.indexOf(":");
    if (a === -1) continue;
    const s = i.slice(0, a).trim().toLowerCase(), n = i.slice(a + 1).trim();
    e.includes(s) && (/url\s*\(|expression|javascript|@import/i.test(n) || (s === "color" || s === "background-color") && !X(n) || s === "text-align" && !["left", "center", "right", "justify", "start", "end"].includes(n.toLowerCase()) || s === "width" && !/^\d{1,4}(\.\d+)?(px|%|rem|em)$/.test(n) || o.push(`${s}: ${n}`));
  }
  return o.length ? o.join("; ") : null;
}
function X(t) {
  const e = (t || "").trim().toLowerCase();
  return /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(e) || /^rgba?\(\s*(?:\d{1,3}\s*,\s*){2}\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/.test(e) ? !0 : ["black", "white", "inherit", "currentcolor", "transparent"].includes(e);
}
const vt = "\u2014";
function w(t) {
  return String(t || "").replaceAll(vt, "-");
}
function L(t, e) {
  return [...w(t).replace(/\s+/g, " ").trim()].slice(0, e).join("");
}
function I(t, e) {
  const o = t.ownerDocument.createElement(e);
  for ([...t.attributes].forEach((i) => o.setAttribute(i.name, i.value)); t.firstChild; ) o.appendChild(t.firstChild);
  return t.replaceWith(o), o;
}
function B(t) {
  const e = t.parentNode;
  if (e) {
    for (; t.firstChild; ) e.insertBefore(t.firstChild, t);
    t.remove();
  }
}
const K = "\u2014", wt = /* @__PURE__ */ new Set(["h1", "h2", "h3", "h4", "p"]);
function Y(t) {
  try {
    document.execCommand("defaultParagraphSeparator", !1, "p"), document.execCommand("styleWithCSS", !1, !0);
  } catch {
  }
}
function A(t) {
  t.querySelector("p,h1,h2,h3,h4,ul,ol,blockquote,pre,figure,table,hr,aside") || (t.innerHTML = "<p><br></p>");
}
function Ct(t) {
  return t.textContent.replace(/\u00a0/g, "").trim() === "" && !t.querySelector("img,iframe,hr,table,pre");
}
function k(t, e, o) {
  switch (Y(), e) {
    case "bold":
    case "italic":
    case "underline":
    case "strike":
      document.execCommand({ bold: "bold", italic: "italic", underline: "underline", strike: "strikeThrough" }[e]);
      break;
    case "sub":
      document.execCommand("superscript", !1, !1), document.execCommand("subscript");
      break;
    case "sup":
      document.execCommand("subscript", !1, !1), document.execCommand("superscript");
      break;
    case "code":
      Pt();
      break;
    case "h1":
    case "h2":
    case "h3":
    case "h4":
    case "p":
      z(jt(t) === e ? "p" : e);
      break;
    case "quote":
      Bt(t);
      break;
    case "ul":
      document.execCommand("insertUnorderedList");
      break;
    case "ol":
      document.execCommand("insertOrderedList");
      break;
    case "task":
      g(t, Kt());
      break;
    case "callout":
      g(t, Gt(o || "note"));
      break;
    case "codeBlock":
      Qt(t);
      break;
    case "hr":
      g(t, "<hr>");
      break;
    case "table":
      g(t, Xt());
      break;
    case "align":
      Ft(t, o);
      break;
    case "indent":
      document.execCommand("indent");
      break;
    case "outdent":
      document.execCommand("outdent");
      break;
    case "clear":
      Vt(t);
      break;
    case "color":
      o && (document.execCommand("styleWithCSS", !1, !0), document.execCommand("foreColor", !1, o));
      break;
    case "highlight":
      Ut(o);
      break;
    case "tone":
      Wt(t, o);
      break;
    case "lang":
      zt(t, o);
      break;
    case "unlink":
      document.execCommand("unlink");
      break;
  }
  J(t);
}
function J(t) {
  t.querySelectorAll(":scope > div").forEach((e) => {
    if (e.classList.contains("gallery")) return;
    const o = document.createElement("p");
    o.innerHTML = e.innerHTML || "<br>", e.replaceWith(o);
  }), t.querySelectorAll("img").forEach((e) => {
    e.draggable = !1;
  }), A(t);
}
function Tt(t, e) {
  const o = p();
  if (!o || !t.contains(o)) return !1;
  const i = o.closest("pre");
  if (i && t.contains(i))
    return e.preventDefault(), tt(`
`), !0;
  const a = b(o, "p,h1,h2,h3,h4");
  if (a && a.tagName === "P" && /^```[\w+-]*$/.test(a.textContent.trim())) {
    e.preventDefault();
    const l = a.textContent.trim().slice(3) || "text", u = W(`<pre class="folio-code" data-lang="${M(l)}"><code><br></code></pre>`);
    return a.replaceWith(u), f(u.querySelector("code")), !0;
  }
  const s = o.closest("li"), n = s == null ? void 0 : s.parentElement;
  if ((n == null ? void 0 : n.dataset.type) === "taskList") {
    if (e.preventDefault(), s.textContent.trim() === "") {
      const u = document.createElement("p");
      return u.innerHTML = "<br>", n.after(u), s.remove(), n.children.length || n.remove(), f(u), !0;
    }
    const l = W(et());
    return s.after(l), f(l.querySelector("p")), !0;
  }
  const r = o.closest("blockquote, aside.folio-callout");
  if (r && a && r.contains(a) && a.textContent.trim() === "" && !e.shiftKey) {
    e.preventDefault();
    const l = document.createElement("p");
    return l.innerHTML = "<br>", r.after(l), a.remove(), r.textContent.trim() || r.remove(), f(l), !0;
  }
  return !1;
}
function At(t, e) {
  const o = p();
  return !o || !t.contains(o) ? !1 : o.closest("pre") ? (e.preventDefault(), tt("  "), !0) : o.closest("li") ? (e.preventDefault(), document.execCommand(e.shiftKey ? "outdent" : "indent"), !0) : !1;
}
function Mt(t) {
  var i;
  if (!t) return;
  const e = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
  let o = e.nextNode();
  for (; o; )
    o.nodeValue.includes(K) && (o.nodeValue = w(o.nodeValue)), o = e.nextNode();
  (i = t.querySelectorAll) == null || i.call(t, "[alt]").forEach((a) => {
    const s = a.getAttribute("alt") || "";
    s.includes(K) && a.setAttribute("alt", w(s));
  });
}
function Lt(t, e, o = "fr") {
  const i = b(p(), "p");
  if (!i || !t.contains(i) || i.closest("pre")) return !1;
  const a = i.textContent.replace(/\u00a0/g, " "), s = [
    [/^####\s$/, "h4"],
    [/^###\s$/, "h3"],
    [/^##\s$/, "h2"],
    [/^#\s$/, "h1"],
    [/^>\s$/, "quote"],
    [/^(?:[-*])\s$/, "ul"],
    [/^1\.\s$/, "ol"],
    [/^\[\s?\]\s$/, "task"]
  ];
  for (const [r, l] of s)
    if (r.test(a))
      return i.innerHTML = "<br>", f(i), k(t, l), !0;
  return i.childNodes.length !== 1 || i.firstChild.nodeType !== Node.TEXT_NODE ? !1 : ((o || "fr") === "fr" || e) && /\.\.\. $/.test(a) ? (i.textContent = a.replace(/\.\.\. $/, "… "), f(i, !0), !0) : !1;
}
function g(t, e) {
  var a, s;
  const o = W(e), i = S(t);
  if (i ? i.tagName === "P" && Yt(i) ? i.replaceWith(o) : i.after(o) : t.append(o), (a = o.matches) != null && a.call(o, "hr") || (s = o.classList) != null && s.contains("folio-embed")) {
    const n = document.createElement("p");
    return n.innerHTML = "<br>", o.after(n), f(n), o;
  }
  return f(o.querySelector("p, code, figcaption, td") || o), o;
}
function St(t, e) {
  const o = b(p(), "a");
  if (o) {
    o.setAttribute("href", t), e ? (o.target = "_blank", o.rel = "noopener noreferrer") : (o.removeAttribute("target"), o.removeAttribute("rel"));
    return;
  }
  const i = window.getSelection();
  if (!i || i.isCollapsed) {
    document.execCommand(
      "insertHTML",
      !1,
      `<a href="${M(t)}"${e ? ' target="_blank" rel="noopener noreferrer"' : ""}>${_(t)}</a>`
    );
    return;
  }
  document.execCommand("createLink", !1, t);
  const a = b(p(), "a");
  a && e && (a.target = "_blank", a.rel = "noopener noreferrer");
}
function V({ src: t, alt: e = "", width: o = "", align: i = "center", decorative: a = !1 }) {
  const s = String(o).replace("%", ""), n = /^\d{1,4}$/.test(s) ? ` style="width: ${s}%"` : "", r = ["left", "center", "right"].includes(i) ? i : "center", l = a ? ' data-decorative="true"' : "", u = a ? "" : e;
  return `<figure class="folio-figure" data-align="${r}"><img src="${M(t)}" alt="${M(u)}"${l}${n}><figcaption data-placeholder="Légende"></figcaption></figure>`;
}
function Ht(t, { layout: e = "grid", lightbox: o = !1 } = {}) {
  return `<div class="gallery" data-layout="${e === "slider" ? "slider" : "grid"}"${o ? ' data-lightbox="true"' : ""}>${t}</div>`;
}
function Et(t) {
  return `<figure class="folio-embed" contenteditable="false"><iframe src="${M(t)}" title="Vidéo" loading="lazy" allowfullscreen></iframe></figure>`;
}
function $t(t) {
  var a;
  const e = t.querySelector("figure.is-selected");
  if (!e) return !1;
  const o = (a = e.parentElement) != null && a.classList.contains("gallery") ? e.parentElement : null, i = document.createElement("p");
  return i.innerHTML = "<br>", o ? (e.remove(), o.querySelector("figure") || (o.replaceWith(i), f(i)), !0) : (e.replaceWith(i), f(i), !0);
}
function qt(t, e) {
  const o = b(p(), "td, th"), i = o == null ? void 0 : o.parentElement, a = o == null ? void 0 : o.closest("table");
  if (!(!o || !a || !t.contains(a))) {
    if (e === "rowAfter" || e === "rowBefore") {
      const s = i.cloneNode(!0);
      s.querySelectorAll("td, th").forEach((n) => {
        n.innerHTML = "<p><br></p>";
      }), i[e === "rowAfter" ? "after" : "before"](s), f(s.querySelector("p"));
    }
    if (e === "colAfter" || e === "colBefore") {
      const s = [...i.children].indexOf(o);
      a.querySelectorAll("tr").forEach((n) => {
        const r = n.children[s];
        if (!r) return;
        const l = document.createElement(r.tagName.toLowerCase());
        l.innerHTML = "<p><br></p>", r[e === "colAfter" ? "after" : "before"](l);
      });
    }
    if (e === "delRow" && (a.rows.length === 1 ? a.remove() : i.remove()), e === "delCol") {
      const s = [...i.children].indexOf(o);
      i.children.length === 1 ? a.remove() : a.querySelectorAll("tr").forEach((n) => {
        var r;
        return (r = n.children[s]) == null ? void 0 : r.remove();
      });
    }
    if (e === "delTable" && a.remove(), e === "header") {
      const s = a.rows[0], n = s.cells[0].tagName !== "TH";
      [...s.cells].forEach((r) => {
        const l = document.createElement(n ? "th" : "td");
        l.innerHTML = r.innerHTML, r.replaceWith(l);
      });
    }
    A(t);
  }
}
function _t(t) {
  const e = window.getSelection();
  if (!(e != null && e.rangeCount) || !e.isCollapsed) return !1;
  const o = e.anchorNode;
  if (!o || o.nodeType !== Node.TEXT_NODE) return !1;
  const i = e.anchorOffset, s = o.data.slice(0, i).match(/(^|\s)@([^\s@]*)$/);
  if (!s) return !1;
  const n = i - s[2].length - 1;
  o.data = o.data.slice(0, n) + o.data.slice(i);
  const r = document.createElement("span");
  r.className = "folio-mention", r.dataset.mention = t.id, r.contentEditable = "false", r.textContent = `@${t.label}`;
  const l = document.createTextNode(" "), u = document.createRange();
  return u.setStart(o, n), u.collapse(!0), u.insertNode(r), r.after(l), u.setStartAfter(l), u.collapse(!0), e.removeAllRanges(), e.addRange(u), !0;
}
function Ot() {
  const t = window.getSelection();
  if (!(t != null && t.rangeCount) || !t.isCollapsed) return null;
  const e = t.anchorNode;
  if (!e || e.nodeType !== Node.TEXT_NODE) return null;
  const o = e.data.slice(0, t.anchorOffset).match(/(^|\s)@([^\s@]*)$/);
  return o ? o[2].toLowerCase() : null;
}
function S(t) {
  let e = p();
  if (!e || !t.contains(e)) return t.lastElementChild;
  for (; e.parentElement && e.parentElement !== t; ) e = e.parentElement;
  return e;
}
function U() {
  const t = window.getSelection();
  if (!(t != null && t.rangeCount)) return null;
  const e = t.getRangeAt(0), o = e.getClientRects();
  if (o.length) return o[0];
  const i = e.startContainer.nodeType === 1 ? e.startContainer : e.startContainer.parentElement;
  return (i == null ? void 0 : i.getBoundingClientRect()) || null;
}
function Nt(t) {
  const e = window.getSelection();
  if (!(e != null && e.rangeCount)) return null;
  const o = e.getRangeAt(0);
  return t.contains(o.startContainer) ? o.cloneRange() : null;
}
function Dt(t) {
  if (!t) return;
  const e = window.getSelection();
  e.removeAllRanges();
  try {
    e.addRange(t);
  } catch {
  }
}
function f(t, e = !1) {
  if (!t) return;
  const o = window.getSelection(), i = document.createRange();
  i.selectNodeContents(t), i.collapse(!e), o.removeAllRanges(), o.addRange(i);
}
function Rt(t) {
  var l, u;
  const e = p();
  if (!t || !e || !t.contains(e)) return { inside: !1 };
  const o = window.getSelection();
  let i = {};
  try {
    i = {
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      strike: document.queryCommandState("strikeThrough"),
      ul: document.queryCommandState("insertUnorderedList"),
      ol: document.queryCommandState("insertOrderedList")
    };
  } catch {
    i = {};
  }
  const a = b(e, "h1,h2,h3,h4,p,li,pre,blockquote"), s = (a == null ? void 0 : a.tagName.toLowerCase()) || "p", n = !!e.closest('ul[data-type="taskList"]'), r = e.closest('[style*="text-align"]');
  return {
    inside: !0,
    collapsed: o.isCollapsed,
    text: o.toString(),
    blockType: n ? "task" : wt.has(s) ? s : "p",
    ...i,
    ul: n ? !1 : !!i.ul,
    task: n,
    quote: !!e.closest("blockquote"),
    code: !!e.closest("pre"),
    inlineCode: !!e.closest("code") && !e.closest("pre"),
    link: !!e.closest("a"),
    table: !!e.closest("table"),
    figure: !!e.closest("figure.folio-figure"),
    embed: !!e.closest("figure.folio-embed"),
    callout: ((l = e.closest("aside.folio-callout")) == null ? void 0 : l.dataset.tone) || "",
    lang: ((u = e.closest("pre")) == null ? void 0 : u.dataset.lang) || "text",
    align: (r == null ? void 0 : r.style.textAlign) || "left"
  };
}
function It(t) {
  return kt(t);
}
function Bt(t) {
  const e = b(p(), "blockquote");
  if (e && t.contains(e)) {
    q(e);
    return;
  }
  z("blockquote");
}
function Vt(t) {
  document.execCommand("removeFormat"), document.execCommand("unlink");
  const e = b(p(), "h1,h2,h3,h4");
  e && t.contains(e) && z("p");
  const o = b(p(), "mark");
  o && t.contains(o) && q(o);
}
function Ut(t) {
  if (!t) return;
  const e = b(p(), "mark");
  if (e && e.dataset.color === t.name) {
    q(e);
    return;
  }
  if (e) {
    e.dataset.color = t.name, e.setAttribute("style", `background-color: ${t.color}`);
    return;
  }
  Z("mark", (o) => {
    o.dataset.color = t.name, o.setAttribute("style", `background-color: ${t.color}`);
  });
}
function Pt() {
  const t = b(p(), "code");
  if (t && !t.closest("pre")) {
    q(t);
    return;
  }
  Z("code");
}
function Ft(t, e) {
  const o = b(p(), "p,h1,h2,h3,h4,li,blockquote,td,th");
  !o || !t.contains(o) || (!e || e === "left" ? o.style.removeProperty("text-align") : o.style.textAlign = e);
}
function Wt(t, e) {
  const o = b(p(), "aside.folio-callout");
  o && t.contains(o) && (o.dataset.tone = e);
}
function zt(t, e) {
  const o = b(p(), "pre");
  o && t.contains(o) && (o.dataset.lang = e);
}
function Qt(t) {
  var o;
  const e = ((o = window.getSelection()) == null ? void 0 : o.toString()) || "";
  g(t, `<pre class="folio-code" data-lang="text"><code>${e ? _(e) : "<br>"}</code></pre>`);
}
function z(t) {
  const e = t.toUpperCase();
  document.execCommand("formatBlock", !1, e) || document.execCommand("formatBlock", !1, `<${t}>`);
}
function jt(t) {
  const e = b(p(), "h1,h2,h3,h4,p");
  return !e || !t.contains(e) ? "p" : e.tagName.toLowerCase();
}
function Z(t, e) {
  const o = window.getSelection();
  if (!(o != null && o.rangeCount) || o.isCollapsed) return;
  const i = o.getRangeAt(0), a = document.createElement(t);
  e == null || e(a);
  try {
    i.surroundContents(a);
  } catch {
    a.appendChild(i.extractContents()), i.insertNode(a);
  }
  o.removeAllRanges();
  const s = document.createRange();
  s.selectNodeContents(a), o.addRange(s);
}
function q(t) {
  const e = t.parentNode;
  if (e) {
    for (; t.firstChild; ) e.insertBefore(t.firstChild, t);
    t.remove();
  }
}
function tt(t) {
  const e = window.getSelection();
  if (!(e != null && e.rangeCount)) return;
  const o = e.getRangeAt(0);
  o.deleteContents();
  const i = document.createTextNode(t);
  o.insertNode(i), o.setStartAfter(i), o.collapse(!0), e.removeAllRanges(), e.addRange(o);
}
function Kt() {
  return `<ul data-type="taskList">${et()}</ul>`;
}
function et() {
  return '<li data-checked="false"><button type="button" class="folio-tick" contenteditable="false" aria-label="Cocher"></button><div><p><br></p></div></li>';
}
function Gt(t) {
  return `<aside class="folio-callout" data-tone="${["note", "tip", "warning"].includes(t) ? t : "note"}"><p><br></p></aside>`;
}
function Xt() {
  return `<table class="folio-table"><tbody>${`<tr>${"<td><p><br></p></td>".repeat(3)}</tr>`.repeat(3)}</tbody></table>`;
}
function W(t) {
  const e = document.createElement("template");
  return e.innerHTML = t.trim(), e.content.firstElementChild;
}
function b(t, e) {
  const o = (t == null ? void 0 : t.nodeType) === 1 ? t : t == null ? void 0 : t.parentElement;
  return (o == null ? void 0 : o.closest(e)) || null;
}
function p() {
  var e;
  const t = ((e = window.getSelection()) == null ? void 0 : e.anchorNode) || null;
  return t ? t.nodeType === Node.ELEMENT_NODE ? t : t.parentElement : null;
}
function Yt(t) {
  return t.textContent.replace(/\u00a0/g, "").trim() === "" && !t.querySelector("img,iframe,table,hr");
}
function _(t) {
  return String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function M(t) {
  return _(t).replaceAll('"', "&quot;");
}
const P = /* @__PURE__ */ new WeakMap(), Jt = [
  { name: "Encre", color: "#1f1a17" },
  { name: "Pierre", color: "#6b625b" },
  { name: "Cuivre", color: "#b85c38" },
  { name: "Lie-de-vin", color: "#8d3d55" },
  { name: "Forêt", color: "#2f6b4f" },
  { name: "Mer", color: "#2a5f78" }
], Zt = [
  { name: "sand", color: "#f3e2b8" },
  { name: "moss", color: "#d7ead8" },
  { name: "blush", color: "#f4d4d8" },
  { name: "sky", color: "#d5e4f5" },
  { name: "apricot", color: "#f8d7bf" }
], te = ["text", "html", "css", "javascript", "php", "twig", "json", "sql", "bash", "markdown"], ee = [
  { id: "p", feature: "slash", icon: "type", title: "slashText", hint: "slashTextHint", keys: "texte paragraph p" },
  { id: "h1", feature: "headings", icon: "type", title: "slashH1", hint: "slashH1Hint", keys: "titre h1 heading title" },
  { id: "h2", feature: "headings", icon: "type", title: "slashH2", hint: "slashH2Hint", keys: "sous-titre h2" },
  { id: "h3", feature: "headings", icon: "type", title: "slashH3", hint: "slashH3Hint", keys: "intertitre h3" },
  { id: "ul", feature: "ul", icon: "ul", title: "slashUl", hint: "slashUlHint", keys: "liste puces bullet" },
  { id: "ol", feature: "ol", icon: "ol", title: "slashOl", hint: "slashOlHint", keys: "liste numero etapes" },
  { id: "task", feature: "task", icon: "task", title: "slashTask", hint: "slashTaskHint", keys: "tache todo check" },
  { id: "quote", feature: "quote", icon: "quote", title: "slashQuote", hint: "slashQuoteHint", keys: "citation quote" },
  { id: "callout", feature: "callout", icon: "callout", title: "slashCallout", hint: "slashCalloutHint", keys: "encadre note warning" },
  { id: "codeBlock", feature: "codeBlock", icon: "code", title: "slashCode", hint: "slashCodeHint", keys: "code pre" },
  { id: "hr", feature: "hr", icon: "hr", title: "slashHr", hint: "slashHrHint", keys: "separateur hr ligne" },
  { id: "table", feature: "table", icon: "table", title: "slashTable", hint: "slashTableHint", keys: "tableau table" },
  { id: "image", feature: "image", icon: "image", title: "slashImage", hint: "slashImageHint", keys: "image photo" },
  { id: "video", feature: "video", icon: "video", title: "slashVideo", hint: "slashVideoHint", keys: "video youtube vimeo" }
], oe = ["bold", "italic", "underline", "link", "ul", "ol", "undo", "clear"], ie = ["bold", "italic", "underline", "strike", "code", "clear", "link", "headings", "ul", "ol", "task", "quote", "align", "image", "hr", "undo", "source", "fullscreen", "shortcuts", "slash"];
function h(t) {
  const e = t.$root || t;
  return P.has(e) || P.set(e, {}), P.get(e);
}
function F(t, e, o, i) {
  return {
    x: Math.min(Math.max(8, t), window.innerWidth - o - 8),
    y: Math.min(Math.max(8, e), window.innerHeight - i - 8)
  };
}
function ae() {
  return {
    icon: ct,
    config: {},
    features: ["*"],
    active: {},
    blockType: "p",
    blockMenu: !1,
    history: [],
    future: [],
    words: 0,
    chars: 0,
    minutes: 0,
    over: !1,
    source: !1,
    sourceText: "",
    fullscreen: !1,
    dark: !1,
    dragover: !1,
    dragging: !1,
    dropLine: 0,
    error: "",
    composing: !1,
    shortcuts: !1,
    bubble: { show: !1, x: 0, y: 0, flip: !1 },
    slash: { open: !1, query: "", x: 0, y: 0, index: 0 },
    mention: { open: !1, query: "", x: 0, y: 0, index: 0 },
    pop: { name: null, x: 0, y: 0 },
    link: { href: "", blank: !1, existing: !1 },
    image: { src: "", alt: "", width: "100", align: "center", name: "", existing: !1, decorative: !1, gallery: !1, layout: "grid", lightbox: !1, batchIndex: 0, batchTotal: 0 },
    video: { url: "" },
    handle: { show: !1, y: 0 },
    textColors: Jt,
    highlights: Zt,
    langs: te,
    // Déclarées ici : dans un x-data parent, Alpine range une propriété nouvelle sur la portée externe.
    canvas: null,
    input: null,
    _booted: !1,
    _applying: !1,
    _docClick: null,
    _errorTimer: null,
    _ignoreOutside: !1,
    _mq: null,
    _onScheme: null,
    _range: null,
    _raf: 0,
    _themeLock: !1,
    _timer: null,
    init() {
      var e;
      this.config = JSON.parse(this.$root.dataset.config || "{}"), this.features = se(this.config), this.dark = this.config.theme === "dark" || this.config.theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches, this.canvas = this.$refs.canvas, this.input = this.$root.querySelector("textarea.folio-sync");
      const t = ((e = this.input) == null ? void 0 : e.value) || "";
      t.trim() && (this.canvas.innerHTML = C(t)), this.config.readonly && this.canvas.setAttribute("contenteditable", "false"), A(this.canvas), this.history = [this.canvas.innerHTML], this._booted = !0, this.sync(), this.$root.folio = {
        getHTML: () => this.input.value,
        setHTML: (o) => this.setHTML(o),
        focus: () => this.canvas.focus()
      }, this._docClick = (o) => {
        this._ignoreOutside || o.target.closest(".folio-toolbar, .folio-menu, .folio-bubble, .folio-modal, .folio-affordance, .folio-pop, .folio-block-menu") || this.closeTransient();
      }, document.addEventListener("click", this._docClick), this._mq = window.matchMedia("(prefers-color-scheme: dark)"), this._onScheme = () => {
        !this._themeLock && this.config.theme === "auto" && (this.dark = this._mq.matches);
      }, this._mq.addEventListener("change", this._onScheme), this.$watch("fullscreen", (o) => document.documentElement.classList.toggle("folio-lock", o));
    },
    destroy() {
      var t;
      document.removeEventListener("click", this._docClick), (t = this._mq) == null || t.removeEventListener("change", this._onScheme), document.documentElement.classList.remove("folio-lock"), clearTimeout(this._timer), clearTimeout(this._errorTimer);
    },
    t(t) {
      return ut(this.config.locale || "fr", t);
    },
    featureOn(t) {
      return this.features.includes("*") || this.features.includes(t);
    },
    get canUndo() {
      return this.history.length > 1;
    },
    get canRedo() {
      return this.future.length > 0;
    },
    get blockLabel() {
      return this.t(`block_${this.blockType || "p"}`);
    },
    get blockOptions() {
      return ["p", "h1", "h2", "h3", "h4"].map((t) => ({ id: t, label: this.t(`block_${t}`) }));
    },
    get slashItems() {
      const t = this.slash.query;
      return ee.filter((e) => this.featureOn(e.feature) ? t ? `${this.t(e.title)} ${this.t(e.hint)} ${e.keys}`.toLowerCase().includes(t) : !0 : !1);
    },
    get mentionItems() {
      const t = this.mention.query;
      return (this.config.mentions || []).filter((e) => (e == null ? void 0 : e.label) && (!t || e.label.toLowerCase().includes(t))).slice(0, 6);
    },
    get shortcutRows() {
      const t = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl";
      return [
        ["bold", `${t} B`],
        ["italic", `${t} I`],
        ["underline", `${t} U`],
        ["strike", `${t} Shift X`],
        ["code", `${t} E`],
        ["link", `${t} K`],
        ["ul", `${t} Shift 8`],
        ["ol", `${t} Shift 7`],
        ["block_h1", `${t} Alt 1`],
        ["clear", `${t} \\`],
        ["undo", `${t} Z`],
        ["redo", `${t} Shift Z`],
        ["shortcuts", `${t} /`]
      ].map(([o, i]) => ({ label: this.t(o), keys: i }));
    },
    wordsLabel() {
      const t = this.config.locale === "en";
      return this.words === 1 ? t ? "word" : "mot" : t ? "words" : "mots";
    },
    charsLabel() {
      const t = this.config.locale === "en";
      return this.chars === 1 ? t ? "character" : "caractère" : t ? "characters" : "caractères";
    },
    onSelection() {
      this._raf || (this._raf = requestAnimationFrame(() => {
        this._raf = 0, this.source || this.refreshState();
      }));
    },
    prepareCanvas() {
      Y(this.canvas);
    },
    keepSelection(t) {
      t.target.closest("input, textarea, select, option, label") || t.preventDefault();
    },
    run(t, e) {
      if (!this.config.readonly) {
        if (t === "undo") return this.undo();
        if (t === "redo") return this.redo();
        if (t === "source") return this.toggleSource();
        if (t === "fullscreen") {
          this.fullscreen = !this.fullscreen;
          return;
        }
        if (t === "shortcuts") {
          this.shortcuts = !0;
          return;
        }
        if (t === "link") return this.openLink();
        if (t === "image") return this.openImage(this.canvas.querySelector("figure.folio-figure.is-selected"));
        if (t === "video") return this.openVideo();
        if (t === "color" || t === "highlight") return this.openPop(t);
        this.source || (this._applying = !0, this.commitHistory(), this.restoreSelection(), this.canvas.focus(), k(this.canvas, t, e), this._applying = !1, this.afterCommand());
      }
    },
    onKeydown(t) {
      if (this.config.readonly || this.source) return;
      if (this.slash.open && ["ArrowDown", "ArrowUp", "Enter", "Tab", "Escape"].includes(t.key)) {
        t.preventDefault(), t.key === "ArrowDown" ? this.moveMenu("slash", 1) : t.key === "ArrowUp" ? this.moveMenu("slash", -1) : t.key === "Escape" ? this.slash.open = !1 : this.applySlash(this.slashItems[this.slash.index]);
        return;
      }
      if (this.mention.open && ["ArrowDown", "ArrowUp", "Enter", "Tab", "Escape"].includes(t.key)) {
        t.preventDefault(), t.key === "ArrowDown" ? this.moveMenu("mention", 1) : t.key === "ArrowUp" ? this.moveMenu("mention", -1) : t.key === "Escape" ? this.mention.open = !1 : this.applyMention(this.mentionItems[this.mention.index]);
        return;
      }
      if (t.key === "Escape") {
        if (this.pop.name || this.blockMenu || this.shortcuts || this.slash.open) {
          this.closeTransient();
          return;
        }
        this.fullscreen && (this.fullscreen = !1);
        return;
      }
      if ((t.key === "Backspace" || t.key === "Delete") && this.canvas.querySelector("figure.is-selected")) {
        t.preventDefault(), this.deleteFigure();
        return;
      }
      if (t.key === "Enter" && !t.shiftKey && Tt(this.canvas, t)) {
        this.afterCommand();
        return;
      }
      if (t.key === "Tab" && At(this.canvas, t)) {
        this.afterCommand();
        return;
      }
      if (!(t.metaKey || t.ctrlKey) || t.isComposing) return;
      const o = t.key.toLowerCase(), i = { b: "bold", i: "italic", u: "underline", e: "code", k: "link" };
      if (i[o] && !t.altKey && !t.shiftKey) {
        t.preventDefault(), this.run(i[o]);
        return;
      }
      if (o === "x" && t.shiftKey) return this.shortcut(t, "strike");
      if (o === "7" && t.shiftKey) return this.shortcut(t, "ol");
      if (o === "8" && t.shiftKey) return this.shortcut(t, "ul");
      if (o === "z" && !t.shiftKey) {
        t.preventDefault(), this.undo();
        return;
      }
      if (o === "z" && t.shiftKey || o === "y") {
        t.preventDefault(), this.redo();
        return;
      }
      if (o === "\\") return this.shortcut(t, "clear");
      if (t.key === "/") {
        t.preventDefault(), this.shortcuts = !0;
        return;
      }
      t.altKey && ["0", "1", "2", "3"].includes(t.key) && (t.preventDefault(), this.run(t.key === "0" ? "p" : `h${t.key}`));
    },
    shortcut(t, e) {
      t.preventDefault(), this.run(e);
    },
    onKeyup(t) {
      t.key !== " " || this.config.readonly || this.source || Lt(this.canvas, this.config.typography !== !1, this.config.locale || "fr") && this.afterCommand();
    },
    onInput() {
      this._applying || this.composing || this.config.readonly || (Mt(this.canvas), this.touchSlash(), this.touchMention(), clearTimeout(this._timer), this._timer = setTimeout(() => this.commitHistory(), 350), this.sync());
    },
    onPaste(t) {
      if (this.config.readonly) return;
      const e = t.clipboardData;
      if (!e) return;
      const o = [...e.files].filter((s) => s.type.startsWith("image/"));
      if (o.length) {
        t.preventDefault(), this.queueFiles(o);
        return;
      }
      t.preventDefault();
      const i = e.getData("text/html"), a = e.getData("text/plain");
      if (this.commitHistory(), i) document.execCommand("insertHTML", !1, C(i));
      else {
        const s = w(a).split(/\n{2,}/).map((n) => `<p>${_(n).replaceAll(`
`, "<br>")}</p>`).join("");
        document.execCommand("insertHTML", !1, s || "<p><br></p>");
      }
      this.afterCommand();
    },
    onDrop(t) {
      this.dragover = !1;
      const e = [...t.dataTransfer.files].filter((o) => o.type.startsWith("image/"));
      e.length && this.queueFiles(e);
    },
    onCanvasClick(t) {
      const e = t.target.closest(".folio-tick");
      if (e && this.canvas.contains(e)) {
        t.preventDefault();
        const i = e.closest("li");
        this.commitHistory(), i.dataset.checked = i.dataset.checked === "true" ? "false" : "true", this.afterCommand();
        return;
      }
      this.canvas.querySelectorAll(".is-selected").forEach((i) => i.classList.remove("is-selected"));
      const o = t.target.closest("figure");
      o && this.canvas.contains(o) && (o.classList.add("is-selected"), o.classList.contains("folio-figure") && this.openImage(o));
    },
    onStageMove(t) {
      if (this.dragging || this.source || this.config.readonly || !this.featureOn("slash") || t.target.closest(".folio-affordance")) return;
      const e = [...this.canvas.children].find((i) => {
        const a = i.getBoundingClientRect();
        return t.clientY >= a.top - 4 && t.clientY <= a.bottom + 4;
      });
      if (!e) {
        this.handle.show = !1;
        return;
      }
      h(this).block = e;
      const o = this.$refs.stage.getBoundingClientRect();
      this.handle.y = e.getBoundingClientRect().top - o.top, this.handle.show = !0;
    },
    insertBelow() {
      const t = h(this).block;
      if (!t) return;
      const e = document.createElement("p");
      e.textContent = "/", t.after(e), this.canvas.focus(), f(e, !0), this.touchSlash(), this.sync();
    },
    startDrag() {
      const t = h(this).block;
      if (!t) return;
      this.dragging = !0, this.commitHistory();
      const e = (i) => {
        const a = [...this.canvas.children].find((r) => {
          if (r === t) return !1;
          const l = r.getBoundingClientRect();
          return i.clientY >= l.top && i.clientY <= l.bottom;
        });
        if (!a) return;
        h(this).target = a;
        const s = a.getBoundingClientRect(), n = this.$refs.stage.getBoundingClientRect();
        h(this).before = i.clientY < s.top + s.height / 2, this.dropLine = (h(this).before ? s.top : s.bottom) - n.top;
      }, o = () => {
        window.removeEventListener("pointermove", e), window.removeEventListener("pointerup", o);
        const i = h(this).target;
        i && i !== t && i.parentElement === this.canvas && (i[h(this).before ? "before" : "after"](t), this.afterCommand()), this.dragging = !1, this.handle.show = !1;
      };
      window.addEventListener("pointermove", e), window.addEventListener("pointerup", o);
    },
    onFile(t) {
      const e = [...t.target.files || []];
      if (t.target.value = "", !!e.length) {
        if (e.length === 1 && this.pop.name === "image" && !this.image.batchTotal) {
          h(this).file = e[0], this.image.name = e[0].name;
          return;
        }
        this.queueFiles(e);
      }
    },
    async queueFiles(t) {
      const e = [];
      for (const i of t) {
        const a = await this.upload(i);
        a && e.push({ src: a, name: i.name });
      }
      if (!e.length) return;
      const o = h(this);
      o.queue = e, o.accepted = [], o.layout = "grid", o.lightbox = !1, this.promptQueued();
    },
    promptQueued() {
      var s;
      const t = h(this), e = t.queue || [], o = e[0];
      if (!o) {
        this.flushQueued();
        return;
      }
      const i = ((s = t.accepted) == null ? void 0 : s.length) || 0, a = e.length + i;
      this.image = {
        src: o.src,
        alt: "",
        decorative: !1,
        width: "100",
        align: "center",
        name: o.name,
        existing: !1,
        gallery: a > 1,
        layout: t.layout === "slider" ? "slider" : "grid",
        lightbox: !!t.lightbox,
        batchIndex: i + 1,
        batchTotal: a
      }, h(this).file = null, this.error = "", this.openPop("image");
    },
    skipQueued() {
      var e, o;
      const t = h(this);
      (e = t.queue) == null || e.shift(), (o = t.queue) != null && o.length ? this.promptQueued() : this.flushQueued();
    },
    flushQueued() {
      const t = h(this), e = t.accepted || [], o = t.layout === "slider" ? "slider" : "grid", i = !!t.lightbox;
      if (t.queue = [], t.accepted = [], this.pop.name = null, !!e.length) {
        if (this.restoreSelection(), this.commitHistory(), e.length === 1) {
          const a = e[0], s = g(this.canvas, V({
            src: a.src,
            alt: a.alt,
            decorative: a.decorative,
            width: this.image.width,
            align: this.image.align
          }));
          s && (s.dataset.align = this.image.align || "center");
        } else {
          const a = e.map((s) => V({
            src: s.src,
            alt: s.alt,
            decorative: s.decorative
          })).join("");
          g(this.canvas, Ht(a, { layout: o, lightbox: i }));
        }
        this.afterCommand();
      }
    },
    async upload(t) {
      if (!t.type.startsWith("image/"))
        return this.fail(this.t("notImage")), null;
      if (!this.config.uploadUrl)
        return t.size > 15e5 ? (this.fail(this.t("tooHeavy")), null) : re(t);
      const e = new FormData();
      e.append(this.config.uploadField || "file", t);
      const o = { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" };
      this.config.csrfToken && (o["X-CSRF-TOKEN"] = this.config.csrfToken);
      try {
        const i = await fetch(this.config.uploadUrl, { method: "POST", body: e, headers: o });
        if (!i.ok) throw new Error("upload");
        if ((i.headers.get("content-type") || "").includes("json")) {
          const s = await i.json();
          return s.url || s.location || s.path || null;
        }
        return (await i.text()).trim() || null;
      } catch {
        return this.fail(this.t("uploadFailed")), null;
      }
    },
    openPop(t) {
      this.saveSelection();
      const e = (this.$refs.toolbar || this.$refs.shell).getBoundingClientRect(), o = F(e.left + 12, e.bottom + 8, 360, 280);
      this.pop = { name: t, x: o.x, y: o.y }, this._ignoreOutside = !0, setTimeout(() => {
        this._ignoreOutside = !1;
      }, 0);
    },
    openLink() {
      var o, i;
      const t = (o = document.getSelection()) == null ? void 0 : o.anchorNode, e = (i = (t == null ? void 0 : t.nodeType) === 1 ? t : t == null ? void 0 : t.parentElement) == null ? void 0 : i.closest("a");
      this.link = {
        href: (e == null ? void 0 : e.getAttribute("href")) || "",
        blank: (e == null ? void 0 : e.target) === "_blank",
        existing: !!e && this.canvas.contains(e)
      }, this.openPop("link");
    },
    confirmLink() {
      const t = ne(this.link.href);
      if (!t) {
        this.fail(this.t("badUrl"));
        return;
      }
      this.restoreSelection(), this.commitHistory(), this.canvas.focus(), St(t, this.link.blank), this.pop.name = null, this.afterCommand();
    },
    removeLink() {
      this.restoreSelection(), this.commitHistory(), this.canvas.focus(), k(this.canvas, "unlink"), this.pop.name = null, this.afterCommand();
    },
    openImage(t) {
      var n, r, l, u;
      if ((n = h(this).queue) != null && n.length) return;
      const e = (r = t == null ? void 0 : t.querySelector) == null ? void 0 : r.call(t, "img"), o = (e == null ? void 0 : e.getAttribute("src")) || "", i = (l = t == null ? void 0 : t.closest) == null ? void 0 : l.call(t, ".gallery"), a = (e == null ? void 0 : e.getAttribute("data-decorative")) === "true", s = ((u = e == null ? void 0 : e.style) == null ? void 0 : u.width) || "";
      this.image = {
        src: o.startsWith("data:") ? "" : o,
        alt: a ? "" : (e == null ? void 0 : e.getAttribute("alt")) || "",
        width: (s || (e == null ? void 0 : e.getAttribute("width")) || "100").replace("%", ""),
        align: (t == null ? void 0 : t.dataset.align) || "center",
        name: "",
        existing: !!e,
        decorative: a,
        gallery: !!i,
        layout: (i == null ? void 0 : i.dataset.layout) === "slider" ? "slider" : "grid",
        lightbox: (i == null ? void 0 : i.getAttribute("data-lightbox")) === "true",
        batchIndex: 0,
        batchTotal: 0
      }, h(this).file = null, this.openPop("image");
    },
    describedImage() {
      const t = !!this.image.decorative, e = t ? "" : w(this.image.alt.trim());
      return !t && e === "" ? (this.fail(this.t("altRequired")), null) : (this.error = "", { decorative: t, alt: e });
    },
    async confirmImage() {
      var s;
      const t = h(this);
      if ((s = t.queue) != null && s.length) {
        const n = this.describedImage();
        if (!n) return;
        t.layout = this.image.layout === "slider" ? "slider" : "grid", t.lightbox = !!this.image.lightbox, t.accepted.push({ src: this.image.src, alt: n.alt, decorative: n.decorative }), t.queue.shift(), t.queue.length ? this.promptQueued() : this.flushQueued();
        return;
      }
      const e = this.describedImage();
      if (!e) return;
      const o = t.file;
      let i = this.image.src.trim();
      o && (i = await this.upload(o) || "");
      const a = this.canvas.querySelector("figure.folio-figure.is-selected");
      if (!a && !i) {
        this.fail(this.t("badUrl"));
        return;
      }
      if (i && !i.startsWith("data:image/") && !/^(https?:\/\/|\/)/.test(i)) {
        this.fail(this.t("badUrl"));
        return;
      }
      if (this.restoreSelection(), this.commitHistory(), a) {
        const n = a.querySelector("img");
        i && n && (n.src = i), a.closest(".gallery") || (a.dataset.align = this.image.align || "center"), n && (n.alt = e.alt, e.decorative ? n.setAttribute("data-decorative", "true") : n.removeAttribute("data-decorative"), !a.closest(".gallery") && this.image.width && (n.style.width = `${this.image.width}%`));
        const r = a.closest(".gallery");
        r && (r.dataset.layout = this.image.layout === "slider" ? "slider" : "grid", this.image.lightbox ? r.setAttribute("data-lightbox", "true") : r.removeAttribute("data-lightbox"));
      } else {
        const n = g(this.canvas, V({
          src: i,
          alt: e.alt,
          decorative: e.decorative,
          width: this.image.width,
          align: this.image.align
        }));
        n && (n.dataset.align = this.image.align || "center");
      }
      t.file = null, this.pop.name = null, this.afterCommand();
    },
    deleteFigure() {
      this.commitHistory(), $t(this.canvas), this.pop.name = null, this.afterCommand();
    },
    openVideo() {
      this.video = { url: "" }, this.openPop("video");
    },
    confirmVideo() {
      const t = It(this.video.url);
      if (!t) {
        this.fail(this.t("badVideo"));
        return;
      }
      this.restoreSelection(), this.commitHistory(), g(this.canvas, Et(t)), this.pop.name = null, this.afterCommand();
    },
    applyColor(t) {
      this.restoreSelection(), this.commitHistory(), this.canvas.focus(), k(this.canvas, "color", t), this.pop.name = null, this.afterCommand();
    },
    applyHighlight(t) {
      this.restoreSelection(), this.commitHistory(), this.canvas.focus(), k(this.canvas, "highlight", t), this.pop.name = null, this.afterCommand();
    },
    setTone(t) {
      this.commitHistory(), k(this.canvas, "tone", t), this.afterCommand();
    },
    setLang(t) {
      this.commitHistory(), k(this.canvas, "lang", t.target.value), this.afterCommand();
    },
    table(t) {
      this.commitHistory(), qt(this.canvas, t), this.afterCommand();
    },
    toggleSource() {
      if (!this.source) {
        this.sourceText = ft(this.canvas.innerHTML), this.source = !0, this.bubble.show = !1, this.$nextTick(() => {
          var t;
          return (t = this.$refs.source) == null ? void 0 : t.focus();
        });
        return;
      }
      this.commitHistory(), this.canvas.innerHTML = C(this.sourceText) || "", A(this.canvas), this.source = !1, this.afterCommand();
    },
    toggleTheme() {
      this._themeLock = !0, this.dark = !this.dark;
    },
    applySlash(t) {
      if (!t) return;
      const e = h(this).slashBlock || S(this.canvas);
      if (this.slash.open = !1, this._ignoreOutside = !0, this._applying = !0, setTimeout(() => {
        this._ignoreOutside = !1;
      }, 0), e && /^\/[^\n]*$/.test(e.textContent.replace(/\u00a0/g, " ")) && (e.innerHTML = "<br>", f(e)), t.id === "image" || t.id === "video") {
        this._applying = !1, t.id === "image" ? this.openImage() : this.openVideo();
        return;
      }
      this.commitHistory(), k(this.canvas, t.id), this._applying = !1, this.slash.open = !1, this.afterCommand();
    },
    applyMention(t) {
      t && (this.mention.open = !1, this.commitHistory(), _t(t), this.afterCommand());
    },
    moveMenu(t, e) {
      const i = (t === "slash" ? this.slashItems : this.mentionItems).length - 1;
      i < 0 || (this[t].index = Math.min(i, Math.max(0, this[t].index + e)));
    },
    touchSlash() {
      if (!this.featureOn("slash")) {
        this.slash.open = !1;
        return;
      }
      const t = S(this.canvas);
      if (!t || t.tagName !== "P" || t.closest("pre, table")) {
        this.slash.open = !1;
        return;
      }
      const e = t.textContent.replace(/\u00a0/g, " ").match(/^\/([^\n]*)$/);
      if (!e) {
        this.slash.open = !1;
        return;
      }
      h(this).slashBlock = t;
      const o = U() || t.getBoundingClientRect(), i = F(o.left, o.bottom + 6, 292, 320);
      this.slash.query = e[1].trim().toLowerCase(), this.slash.index = 0, this.slash.x = i.x, this.slash.y = i.y, this.slash.open = !0;
    },
    touchMention() {
      var a;
      const t = this.config.mentions || [], e = Ot();
      if (!t.length || e === null || (a = S(this.canvas)) != null && a.closest("pre")) {
        this.mention.open = !1;
        return;
      }
      const o = U();
      if (!o) return;
      const i = F(o.left, o.bottom + 6, 292, 240);
      this.mention.query = e, this.mention.index = 0, this.mention.x = i.x, this.mention.y = i.y, this.mention.open = this.mentionItems.length > 0;
    },
    refreshState() {
      if (!this.canvas) return;
      const t = Rt(this.canvas);
      if (!t.inside) {
        this.bubble.show = !1;
        return;
      }
      this.blockType = t.blockType, this.active = {
        bold: !!t.bold,
        italic: !!t.italic,
        underline: !!t.underline,
        strike: !!t.strike,
        code: !!t.inlineCode,
        ul: !!t.ul,
        ol: !!t.ol,
        task: !!t.task,
        quote: !!t.quote,
        link: !!t.link,
        alignLeft: !t.align || t.align === "left" || t.align === "start",
        alignCenter: t.align === "center",
        alignRight: t.align === "right" || t.align === "end",
        alignJustify: t.align === "justify",
        table: !!t.table,
        figure: !!t.figure,
        codeBlock: !!t.code,
        callout: t.callout || "",
        lang: t.lang || "text"
      };
      const e = !t.collapsed && t.text.trim() && !t.code && !this.pop.name && !this.slash.open ? U() : null;
      if (!e) {
        this.bubble.show = !1;
        return;
      }
      this.bubble = {
        show: !0,
        x: e.left + e.width / 2,
        y: e.top,
        flip: e.top < 72
      };
    },
    setHTML(t) {
      this.commitHistory(), this.canvas.innerHTML = C(t) || "", A(this.canvas), this.afterCommand();
    },
    commitHistory() {
      clearTimeout(this._timer);
      const t = this.canvas.innerHTML;
      this.history.at(-1) !== t && (this.history.push(t), this.history.length > 150 && this.history.shift(), this.future = []);
    },
    undo() {
      clearTimeout(this._timer), this.commitHistory(), !(this.history.length < 2) && (this.future.push(this.history.pop()), this.canvas.innerHTML = this.history.at(-1), f(this.canvas, !0), this.sync(), this.refreshState());
    },
    redo() {
      if (clearTimeout(this._timer), !this.future.length) return;
      const t = this.future.pop();
      this.history.push(t), this.canvas.innerHTML = t, f(this.canvas, !0), this.sync(), this.refreshState();
    },
    afterCommand() {
      J(this.canvas), this.commitHistory(), this.sync(), this.refreshState();
    },
    sync() {
      var i;
      const t = C(this.canvas.innerHTML);
      this.input && (this.input.value = t);
      const e = this.canvas.innerText.replace(/\u00a0/g, " ").trim();
      this.words = e ? e.split(/\s+/).length : 0, this.chars = [...e].length, this.minutes = this.words ? Math.max(1, Math.round(this.words / 220)) : 0;
      const o = Number(this.config.maxLength || 0);
      this.over = o > 0 && this.chars > o, (i = this.input) == null || i.setCustomValidity(this.over ? this.t("tooLong") : ""), this.canvas.classList.toggle("is-empty", Ct(this.canvas)), this._booted && this.$root.dispatchEvent(new CustomEvent("folio:change", {
        bubbles: !0,
        detail: { html: t, text: e, words: this.words, characters: this.chars }
      }));
    },
    saveSelection() {
      this._range = Nt(this.canvas);
    },
    restoreSelection() {
      Dt(this._range);
    },
    closeTransient() {
      var e;
      const t = ((e = h(this).queue) == null ? void 0 : e.length) || 0;
      this.blockMenu = !1, this.pop.name = null, this.slash.open = !1, this.mention.open = !1, this.shortcuts = !1, t && (h(this).queue = [], this.flushQueued());
    },
    fail(t) {
      this.error = t, clearTimeout(this._errorTimer), this._errorTimer = setTimeout(() => {
        this.error === t && (this.error = "");
      }, 3200);
    }
  };
}
function se(t) {
  return Array.isArray(t.features) && t.features.length ? t.features : t.toolbar === "minimal" ? oe : t.toolbar === "standard" ? ie : ["*"];
}
function ne(t) {
  const e = (t || "").trim();
  return !e || /^(javascript|data|vbscript):/i.test(e) ? null : /^(https?:|mailto:|#|\/|\.\.\/|\.\/|\?)/i.test(e) ? e : /^[\w.-]+\.[a-z]{2,}(?:[/:?#].*)?$/i.test(e) ? `https://${e}` : null;
}
function re(t) {
  return new Promise((e, o) => {
    const i = new FileReader();
    i.onload = () => e(String(i.result || "")), i.onerror = () => o(i.error), i.readAsDataURL(t);
  });
}
const ot = () => (document.documentElement.lang || "").toLowerCase().startsWith("en") ? { close: "Close", prev: "Previous photo", next: "Next photo" } : { close: "Fermer", prev: "Photo précédente", next: "Photo suivante" };
let m, v = [], T = 0;
function le() {
  if (m) return m;
  const t = ot();
  return m = document.createElement("dialog"), m.className = "folio-lightbox", m.innerHTML = `<button type="button" class="folio-lightbox-nav is-prev" data-dir="-1" aria-label="${t.prev}"></button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="folio-lightbox-nav is-next" data-dir="1" aria-label="${t.next}"></button><button type="button" class="folio-lightbox-close" data-close aria-label="${t.close}"></button>`, m.addEventListener("click", (e) => {
    var i;
    if (e.target === m || e.target.closest("[data-close]")) {
      m.close();
      return;
    }
    const o = (i = e.target.closest("[data-dir]")) == null ? void 0 : i.dataset.dir;
    o && H(T + Number(o));
  }), m.addEventListener("keydown", (e) => {
    e.key === "ArrowRight" && H(T + 1), e.key === "ArrowLeft" && H(T - 1);
  }), document.body.append(m), m;
}
function H(t) {
  if (!v.length) return;
  T = (t + v.length) % v.length;
  const e = v[T].querySelector("img"), o = v[T].querySelector("figcaption"), i = m.querySelector("img"), a = m.querySelector("figcaption");
  i.src = (e == null ? void 0 : e.getAttribute("src")) || "", i.alt = (e == null ? void 0 : e.getAttribute("alt")) || "";
  const s = (o == null ? void 0 : o.textContent.trim()) || "";
  a.textContent = s, a.hidden = s === "", m.querySelectorAll("[data-dir]").forEach((n) => {
    n.hidden = v.length < 2;
  });
}
function ce(t, e) {
  v = [...t.querySelectorAll(":scope > figure")];
  const o = v.findIndex((a) => a.contains(e)), i = le();
  H(o < 0 ? 0 : o), i.open || i.showModal();
}
function ue(t) {
  var i;
  if ((i = t.parentElement) != null && i.classList.contains("folio-gallery-frame")) return;
  const e = document.createElement("div");
  e.className = "folio-gallery-frame";
  const o = ot();
  t.before(e), e.append(t);
  for (const [a, s, n] of [[-1, "is-prev", o.prev], [1, "is-next", o.next]]) {
    const r = document.createElement("button");
    r.type = "button", r.className = `folio-gallery-nav ${s}`, r.setAttribute("aria-label", n), r.addEventListener("click", () => {
      t.scrollBy({ left: t.clientWidth * a, behavior: "smooth" });
    }), e.append(r);
  }
}
function he(t = document) {
  t.querySelectorAll(".gallery").forEach((e) => {
    e.closest(".folio-canvas") || e.dataset.folioGallery !== "1" && (e.dataset.folioGallery = "1", e.dataset.layout === "slider" && ue(e), e.dataset.lightbox === "true" && e.addEventListener("click", (o) => {
      const i = o.target.closest("img");
      !i || !e.contains(i) || (o.preventDefault(), ce(e, i));
    }));
  });
}
function de() {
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
    <div class="folio-affordance" x-show="handle.show && !source && !config.readonly && featureOn('slash')" x-cloak :style="{ top: handle.y + 'px' }">
      <button type="button" class="folio-mini" @mousedown.prevent @click="insertBelow()" :aria-label="t('insert')"><span x-html="icon('plus')"></span></button>
      <button type="button" class="folio-mini" @pointerdown.prevent="startDrag($event)" :aria-label="t('drag')"><span x-html="icon('grip')"></span></button>
    </div>
    <div class="folio-drop-line" x-show="dragging" x-cloak :style="{ top: dropLine + 'px' }"></div>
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
  <div class="folio-bubble" :class="{ flip: bubble.flip }" :style="{ left: bubble.x + 'px', top: bubble.y + 'px' }" @mousedown.prevent>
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
  <div class="folio-menu" x-show="slash.open" x-cloak :class="{ dark: dark }" :style="{ left: slash.x + 'px', top: slash.y + 'px' }" @mousedown.prevent>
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
  <div class="folio-menu" x-show="mention.open" x-cloak :class="{ dark: dark }" :style="{ left: mention.x + 'px', top: mention.y + 'px' }" @mousedown.prevent>
    <template x-for="(item, index) in mentionItems" :key="item.id">
      <button type="button" :class="{ 'is-on': index === mention.index }" @click="applyMention(item)">
        <span class="folio-slash-icon" x-html="icon('type')"></span>
        <span><strong x-text="item.label"></strong><small x-text="t('mention')"></small></span>
      </button>
    </template>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'link'" x-cloak :class="{ dark: dark }" :style="{ left: pop.x + 'px', top: pop.y + 'px' }">
    <label class="folio-field"><span x-text="t('linkUrl')"></span><input type="url" x-model="link.href" @keydown.enter.prevent="confirmLink()"></label>
    <label class="folio-check"><input type="checkbox" x-model="link.blank"><span x-text="t('linkBlank')"></span></label>
    <div class="folio-actions">
      <button type="button" class="folio-primary" @click="confirmLink()" x-text="t('apply')"></button>
      <button type="button" class="folio-ghost" x-show="active.link" @click="removeLink()" x-text="t('remove')"></button>
    </div>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'image'" x-cloak :class="{ dark: dark }" :style="{ left: pop.x + 'px', top: pop.y + 'px' }">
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
  <div class="folio-pop" x-show="pop.name === 'video'" x-cloak :class="{ dark: dark }" :style="{ left: pop.x + 'px', top: pop.y + 'px' }">
    <label class="folio-field"><span x-text="t('videoUrl')"></span><input type="url" x-model="video.url" @keydown.enter.prevent="confirmVideo()"></label>
    <button type="button" class="folio-primary" @click="confirmVideo()" x-text="t('apply')"></button>
  </div>
</template>
<template x-teleport="body">
  <div class="folio-pop" x-show="pop.name === 'color' || pop.name === 'highlight'" x-cloak :class="{ dark: dark }" :style="{ left: pop.x + 'px', top: pop.y + 'px' }">
    <div class="folio-swatches" x-show="pop.name === 'color'">
      <template x-for="swatch in textColors" :key="swatch.name">
        <button type="button" class="folio-swatch" :style="{ background: swatch.color }" :aria-label="swatch.name" @click="applyColor(swatch.color)"></button>
      </template>
    </div>
    <div class="folio-swatches" x-show="pop.name === 'highlight'">
      <template x-for="swatch in highlights" :key="swatch.name">
        <button type="button" class="folio-swatch" :style="{ background: swatch.color }" :aria-label="swatch.name" @click="applyHighlight(swatch)"></button>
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
`;
}
const be = "1.0.0";
function pe(t) {
  if (t.querySelector(".folio-shell")) return;
  const e = t.querySelector("textarea");
  if (!e) return;
  const o = document.createElement("div");
  o.innerHTML = de();
  const i = o.querySelector(".folio-shell");
  for (e.classList.add("folio-sync"), e.setAttribute("aria-hidden", "true"), e.tabIndex = -1, i.prepend(e); o.firstChild; ) t.append(o.firstChild);
  t.setAttribute("x-data", "folioEditor()"), t.dataset.folioReady = "1";
}
function it(t = document) {
  t.querySelectorAll("[data-folio-root]:not([data-folio-ready])").forEach(pe);
}
let E = !1;
function fe(t = window.Alpine) {
  !t || E || (E = !0, t.data("folioEditor", ae));
}
function at(t) {
  window.Alpine && (fe(), it(), t && document.querySelectorAll("[data-folio-root]").forEach((e) => {
    e._x_dataStack || window.Alpine.initTree(e);
  }));
}
document.addEventListener("alpine:init", () => at(!1));
queueMicrotask(() => {
  window.Alpine && !E && at(!0);
});
function st() {
  !window.Alpine || !E || (it(), document.querySelectorAll("[data-folio-root]").forEach((t) => {
    t._x_dataStack || window.Alpine.initTree(t);
  }));
}
document.addEventListener("turbo:load", st);
document.addEventListener("turbo:render", st);
function $() {
  he(document);
}
document.addEventListener("folio:change", () => queueMicrotask($));
document.addEventListener("turbo:load", $);
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", $) : $();
document.addEventListener("selectionchange", () => {
  document.querySelectorAll("[data-folio-ready]").forEach((t) => {
    var e, o, i;
    (i = (o = (e = t._x_dataStack) == null ? void 0 : e[0]) == null ? void 0 : o.onSelection) == null || i.call(o);
  });
});
export {
  it as boot,
  fe as register,
  C as sanitize,
  be as version
};

<?php

declare(strict_types=1);

namespace Folio\Wysiwyg\Sanitizer;

/**
 * Nettoie le HTML produit par l'éditeur avant stockage.
 *
 * Ce n'est pas un parseur HTML complet : les balises et attributs hors liste
 * sont retirés, les iframes sont limitées à YouTube et Vimeo, et les styles
 * inline ne conservent que la couleur, le surlignage, l'alignement et la largeur.
 */
final class WysiwygSanitizer
{
    private const MAX_INPUT = 500_000;

    /** @var array<string, list<string>> */
    private const ALLOWED = [
        'p' => ['style'],
        'br' => [],
        'h1' => ['style'],
        'h2' => ['style'],
        'h3' => ['style'],
        'h4' => ['style'],
        'blockquote' => ['style'],
        'ul' => ['data-type'],
        'ol' => [],
        'li' => ['data-checked', 'style'],
        'strong' => [],
        'em' => [],
        'u' => [],
        's' => [],
        'a' => ['href', 'target', 'rel'],
        'code' => ['class'],
        'pre' => ['class', 'data-lang'],
        'hr' => [],
        'table' => ['class'],
        'thead' => [],
        'tbody' => [],
        'tr' => [],
        'th' => ['colspan', 'rowspan', 'style'],
        'td' => ['colspan', 'rowspan', 'style'],
        'img' => ['src', 'alt', 'width', 'height', 'style', 'data-decorative'],
        'figure' => ['class', 'data-align', 'contenteditable'],
        'figcaption' => ['data-placeholder'],
        'mark' => ['data-color', 'style'],
        'span' => ['class', 'style', 'data-mention'],
        'sub' => [],
        'sup' => [],
        'aside' => ['class', 'data-tone'],
        'div' => ['class', 'data-layout', 'data-lightbox'],
        'button' => ['type', 'class', 'contenteditable', 'aria-label'],
        'iframe' => ['src', 'title', 'allow', 'allowfullscreen', 'loading', 'referrerpolicy'],
    ];

    /** @var list<string> */
    private const DROP = [
        'script', 'style', 'noscript', 'object', 'embed', 'form', 'input', 'textarea',
        'select', 'option', 'meta', 'link', 'svg', 'math', 'iframe',
    ];

    public static function clean(?string $html): string
    {
        if ($html === null) {
            return '';
        }

        $html = trim($html);
        if ($html === '') {
            return '';
        }

        if (\strlen($html) > self::MAX_INPUT) {
            $html = substr($html, 0, self::MAX_INPUT);
        }

        $document = new \DOMDocument('1.0', 'UTF-8');
        $previous = libxml_use_internal_errors(true);
        $document->loadHTML('<?xml encoding="UTF-8"><body>'.$html.'</body>', LIBXML_HTML_NODEFDTD | LIBXML_NONET);
        libxml_clear_errors();
        libxml_use_internal_errors($previous);

        $body = $document->getElementsByTagName('body')->item(0);
        if (!$body instanceof \DOMElement) {
            return '';
        }

        foreach (iterator_to_array($body->childNodes) as $child) {
            if ($child instanceof \DOMElement) {
                self::sanitizeElement($child);
            } elseif ($child instanceof \DOMText) {
                $child->nodeValue = self::withoutEmDash($child->nodeValue);
            } else {
                $child->parentNode?->removeChild($child);
            }
        }

        $clean = trim(self::innerHtml($body));
        if (preg_match('#^(?:<p>(?:<br\s*/?>|&nbsp;|\s)*</p>\s*)+$#i', $clean) === 1) {
            return '';
        }

        return $clean;
    }

    private static function sanitizeElement(\DOMElement $element): void
    {
        $tag = strtolower($element->nodeName);

        if (\in_array($tag, self::DROP, true) && $tag !== 'iframe') {
            $element->parentNode?->removeChild($element);

            return;
        }

        if ($tag === 'font') {
            $color = trim($element->getAttribute('color'));
            $element = self::rename($element, 'span');
            if (self::isColor($color)) {
                $element->setAttribute('style', 'color: '.$color);
            }
            $tag = 'span';
        }

        $rename = ['b' => 'strong', 'i' => 'em', 'strike' => 's', 'del' => 's', 'h5' => 'h4', 'h6' => 'h4'];
        if (isset($rename[$tag])) {
            $element = self::rename($element, $rename[$tag]);
            $tag = $rename[$tag];
        }

        foreach (iterator_to_array($element->childNodes) as $child) {
            if ($child instanceof \DOMElement) {
                self::sanitizeElement($child);
            } elseif ($child instanceof \DOMText) {
                $child->nodeValue = self::withoutEmDash($child->nodeValue);
            } else {
                $child->parentNode?->removeChild($child);
            }
        }

        if (!isset(self::ALLOWED[$tag])) {
            self::unwrap($element);

            return;
        }

        if ($tag === 'div' && !self::isGallery($element) && self::parentTag($element) !== 'li') {
            $element = self::rename($element, 'p');
            $tag = 'p';
        }

        self::filterAttributes($element, $tag);

        if (self::shouldDrop($element, $tag)) {
            if ($tag === 'iframe' || $tag === 'button') {
                $element->parentNode?->removeChild($element);
            } else {
                self::unwrap($element);
            }

            return;
        }

        if ($tag === 'span' && $element->attributes->length === 0) {
            self::unwrap($element);
        }
    }

    private static function filterAttributes(\DOMElement $element, string $tag): void
    {
        $allowed = self::ALLOWED[$tag];
        foreach (iterator_to_array($element->attributes) as $attribute) {
            $name = strtolower($attribute->nodeName);
            if (!\in_array($name, $allowed, true) || str_starts_with($name, 'on')) {
                $element->removeAttribute($attribute->nodeName);
            }
        }

        match ($tag) {
            'a' => self::filterLink($element),
            'img' => self::filterImage($element),
            'iframe' => self::filterIframe($element),
            'span', 'mark' => self::filterStyle($element, $tag),
            'p', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'li', 'td', 'th' => self::filterAlign($element),
            'ul' => self::filterList($element),
            'li' => self::filterListItem($element),
            'pre' => self::filterCodeBlock($element),
            'code' => self::filterCode($element),
            'table' => self::keepClass($element, 'folio-table'),
            'figure' => self::filterFigure($element),
            'div' => self::filterDiv($element),
            'aside' => self::filterCallout($element),
            'button' => self::filterButton($element),
            'th', 'td' => self::filterSpan($element),
            'figcaption' => self::filterCaption($element),
            default => null,
        };
    }

    private static function filterLink(\DOMElement $element): void
    {
        $href = self::cleanHref($element->getAttribute('href'));
        if ($href === null) {
            $element->removeAttribute('href');

            return;
        }

        $element->setAttribute('href', $href);
        if ($element->getAttribute('target') === '_blank') {
            $element->setAttribute('target', '_blank');
            $element->setAttribute('rel', 'noopener noreferrer');
        } else {
            $element->removeAttribute('target');
            $element->removeAttribute('rel');
        }
    }

    private static function filterImage(\DOMElement $element): void
    {
        $src = self::cleanImageSrc($element->getAttribute('src'));
        if ($src === null) {
            $element->removeAttribute('src');

            return;
        }

        $element->setAttribute('src', $src);
        if ($element->getAttribute('data-decorative') === 'true') {
            $element->setAttribute('alt', '');
            $element->setAttribute('data-decorative', 'true');
        } else {
            $element->removeAttribute('data-decorative');
            $element->setAttribute('alt', self::plain($element->getAttribute('alt'), 300));
        }
        self::filterDimension($element, 'width');
        self::filterDimension($element, 'height');
        if ($element->hasAttribute('style')) {
            $style = self::cleanStyle($element->getAttribute('style'), ['width']);
            if ($style === null) {
                $element->removeAttribute('style');
            } else {
                $element->setAttribute('style', $style);
            }
        }
    }

    private static function filterIframe(\DOMElement $element): void
    {
        $src = self::cleanEmbedSrc($element->getAttribute('src'));
        if ($src === null) {
            $element->removeAttribute('src');

            return;
        }

        $title = self::plain($element->getAttribute('title'), 120);
        while ($element->attributes->length > 0) {
            $element->removeAttribute($element->attributes->item(0)->nodeName);
        }

        $element->setAttribute('src', $src);
        if ($title !== '') {
            $element->setAttribute('title', $title);
        }
        $element->setAttribute('loading', 'lazy');
        $element->setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        $element->setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        $element->setAttribute('allowfullscreen', 'allowfullscreen');
    }

    private static function filterAlign(\DOMElement $element): void
    {
        if (!$element->hasAttribute('style')) {
            return;
        }

        $style = self::cleanStyle($element->getAttribute('style'), ['text-align']);
        if ($style === null) {
            $element->removeAttribute('style');
        } else {
            $element->setAttribute('style', $style);
        }
    }

    private static function filterStyle(\DOMElement $element, string $tag): void
    {
        if ($element->hasAttribute('style')) {
            $style = self::cleanStyle($element->getAttribute('style'), $tag === 'mark' ? ['background-color'] : ['color', 'background-color']);
            if ($style === null) {
                $element->removeAttribute('style');
            } else {
                $element->setAttribute('style', $style);
            }
        }

        if ($tag === 'mark') {
            $color = strtolower($element->getAttribute('data-color'));
            if (!\in_array($color, ['sand', 'moss', 'blush', 'sky', 'apricot'], true)) {
                $element->removeAttribute('data-color');
            }
        }

        if ($tag === 'span') {
            $mention = $element->getAttribute('data-mention');
            if ($mention !== '' && preg_match('/^[\w-]{1,64}$/', $mention) !== 1) {
                $element->removeAttribute('data-mention');
            }
            self::keepClass($element, 'folio-mention');
            if ($element->getAttribute('class') !== 'folio-mention') {
                $element->removeAttribute('data-mention');
            }
        }
    }

    private static function filterList(\DOMElement $element): void
    {
        if ($element->getAttribute('data-type') !== 'taskList') {
            $element->removeAttribute('data-type');
        }
    }

    private static function filterListItem(\DOMElement $element): void
    {
        $parent = $element->parentNode;
        $isTask = $parent instanceof \DOMElement
            && strtolower($parent->nodeName) === 'ul'
            && $parent->getAttribute('data-type') === 'taskList';

        if (!$isTask) {
            $element->removeAttribute('data-checked');

            return;
        }

        $element->setAttribute('data-checked', $element->getAttribute('data-checked') === 'true' ? 'true' : 'false');
    }

    private static function filterCodeBlock(\DOMElement $element): void
    {
        self::keepClass($element, 'folio-code');
        $lang = strtolower($element->getAttribute('data-lang'));
        if (preg_match('/^[a-z0-9_+-]{1,20}$/', $lang) === 1) {
            $element->setAttribute('data-lang', $lang);
        } else {
            $element->removeAttribute('data-lang');
        }
    }

    private static function filterCode(\DOMElement $element): void
    {
        $class = $element->getAttribute('class');
        if (preg_match('/^language-[a-z0-9_+-]{1,20}$/', $class) !== 1) {
            $element->removeAttribute('class');
        }
    }

    private static function isGallery(\DOMElement $element): bool
    {
        $classes = preg_split('/\s+/', trim($element->getAttribute('class'))) ?: [];

        return \in_array('gallery', $classes, true);
    }

    private static function filterDiv(\DOMElement $element): void
    {
        if (!self::isGallery($element)) {
            $element->removeAttribute('class');
            $element->removeAttribute('data-layout');
            $element->removeAttribute('data-lightbox');

            return;
        }

        $element->setAttribute('class', 'gallery');
        $element->setAttribute('data-layout', $element->getAttribute('data-layout') === 'slider' ? 'slider' : 'grid');
        if ($element->getAttribute('data-lightbox') === 'true') {
            $element->setAttribute('data-lightbox', 'true');
        } else {
            $element->removeAttribute('data-lightbox');
        }

        foreach (iterator_to_array($element->childNodes) as $child) {
            if ($child instanceof \DOMElement && strtolower($child->nodeName) === 'figure' && $child->getElementsByTagName('img')->length > 0) {
                continue;
            }
            $element->removeChild($child);
        }
    }

    private static function filterFigure(\DOMElement $element): void
    {
        if ($element->getAttribute('class') === 'folio-embed') {
            if ($element->getAttribute('contenteditable') !== 'false') {
                $element->removeAttribute('contenteditable');
            }

            return;
        }

        self::keepClass($element, 'folio-figure');
        $element->removeAttribute('contenteditable');
        $align = $element->getAttribute('data-align');
        if (!\in_array($align, ['left', 'center', 'right'], true)) {
            $element->removeAttribute('data-align');
        }
    }

    private static function filterCallout(\DOMElement $element): void
    {
        self::keepClass($element, 'folio-callout');
        $tone = $element->getAttribute('data-tone');
        if (!\in_array($tone, ['note', 'tip', 'warning'], true)) {
            $element->setAttribute('data-tone', 'note');
        }
    }

    private static function filterButton(\DOMElement $element): void
    {
        self::keepClass($element, 'folio-tick');
        if ($element->getAttribute('class') !== 'folio-tick') {
            return;
        }

        $element->setAttribute('type', 'button');
        $element->setAttribute('contenteditable', 'false');
        $label = self::plain($element->getAttribute('aria-label'), 80);
        if ($label === '') {
            $element->removeAttribute('aria-label');
        } else {
            $element->setAttribute('aria-label', $label);
        }
    }

    private static function filterSpan(\DOMElement $element): void
    {
        foreach (['colspan', 'rowspan'] as $name) {
            $value = $element->getAttribute($name);
            if ($value === '') {
                continue;
            }
            if (preg_match('/^[1-9]\d{0,1}$/', $value) !== 1) {
                $element->removeAttribute($name);
            }
        }
    }

    private static function filterCaption(\DOMElement $element): void
    {
        $placeholder = self::plain($element->getAttribute('data-placeholder'), 80);
        if ($placeholder === '') {
            $element->removeAttribute('data-placeholder');
        } else {
            $element->setAttribute('data-placeholder', $placeholder);
        }
    }

    private static function filterDimension(\DOMElement $element, string $name): void
    {
        $value = $element->getAttribute($name);
        if ($value === '') {
            return;
        }
        if (preg_match('/^\d{1,4}(%|px)?$/', $value) !== 1) {
            $element->removeAttribute($name);
        }
    }

    private static function shouldDrop(\DOMElement $element, string $tag): bool
    {
        if ($tag === 'a' && !$element->hasAttribute('href')) {
            return true;
        }

        if ($tag === 'img' && !$element->hasAttribute('src')) {
            return true;
        }

        if ($tag === 'div' && $element->getAttribute('class') === 'gallery' && $element->getElementsByTagName('img')->length === 0) {
            return true;
        }

        if ($tag === 'iframe' && !$element->hasAttribute('src')) {
            return true;
        }

        if ($tag === 'button' && $element->getAttribute('class') !== 'folio-tick') {
            return true;
        }

        return false;
    }

    private static function cleanHref(string $href): ?string
    {
        $href = trim($href);
        if ($href === '' || preg_match('/[\x00-\x1f]/', $href) === 1) {
            return null;
        }

        if (preg_match('/^(javascript|data|vbscript):/i', $href) === 1) {
            return null;
        }

        if (str_starts_with($href, '#') || str_starts_with($href, '/') || str_starts_with($href, './') || str_starts_with($href, '../') || str_starts_with($href, '?')) {
            return $href;
        }

        if (preg_match('#^https?://#i', $href) === 1 || preg_match('#^mailto:#i', $href) === 1) {
            return $href;
        }

        return null;
    }

    private static function cleanImageSrc(string $src): ?string
    {
        $src = trim($src);
        if ($src === '' || preg_match('/[\x00-\x1f]/', $src) === 1) {
            return null;
        }

        if (preg_match('#^https?://#i', $src) === 1 || str_starts_with($src, '/')) {
            return $src;
        }

        if (\strlen($src) <= 2_500_000 && preg_match('#^data:image/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$#i', $src) === 1) {
            return preg_replace('/\s+/', '', $src) ?? $src;
        }

        return null;
    }

    private static function cleanEmbedSrc(string $src): ?string
    {
        $parts = parse_url(trim($src));
        if (!\is_array($parts) || ($parts['scheme'] ?? '') !== 'https' || !isset($parts['host'])) {
            return null;
        }

        $host = strtolower($parts['host']);
        $path = $parts['path'] ?? '';
        $allowed = [
            'www.youtube-nocookie.com' => '#^/embed/[\w-]{6,}$#',
            'www.youtube.com' => '#^/embed/[\w-]{6,}$#',
            'player.vimeo.com' => '#^/video/\d+$#',
        ];

        if (!isset($allowed[$host]) || preg_match($allowed[$host], $path) !== 1) {
            return null;
        }

        return 'https://'.$host.$path;
    }

    /**
     * @param list<string> $properties
     */
    private static function cleanStyle(string $style, array $properties): ?string
    {
        $kept = [];
        foreach (explode(';', $style) as $declaration) {
            if (!str_contains($declaration, ':')) {
                continue;
            }

            [$property, $value] = array_map(trim(...), explode(':', $declaration, 2));
            $property = strtolower($property);
            if (!\in_array($property, $properties, true)) {
                continue;
            }

            if (preg_match('/url\s*\(|expression|javascript|@import/i', $value) === 1) {
                continue;
            }

            if (\in_array($property, ['color', 'background-color'], true) && !self::isColor($value)) {
                continue;
            }

            if ($property === 'text-align' && !\in_array(strtolower($value), ['left', 'center', 'right', 'justify', 'start', 'end'], true)) {
                continue;
            }

            if ($property === 'width' && preg_match('/^\d{1,4}(\.\d+)?(px|%|rem|em)$/', $value) !== 1) {
                continue;
            }

            $kept[] = $property.': '.$value;
        }

        return $kept === [] ? null : implode('; ', $kept);
    }

    private static function isColor(string $value): bool
    {
        $value = strtolower(trim($value));
        if ($value === '') {
            return false;
        }

        if (preg_match('/^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/', $value) === 1) {
            return true;
        }

        if (preg_match('/^rgba?\(\s*(?:\d{1,3}\s*,\s*){2}\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/', $value) === 1) {
            return true;
        }

        return \in_array($value, ['black', 'white', 'inherit', 'currentcolor', 'transparent'], true);
    }

    private static function keepClass(\DOMElement $element, string $class): void
    {
        if ($element->getAttribute('class') !== $class) {
            $element->removeAttribute('class');
        }
    }

    private static function withoutEmDash(string $value): string
    {
        return str_replace("\u{2014}", '-', $value);
    }

    private static function plain(string $value, int $limit): string
    {
        $value = trim(preg_replace('/\s+/', ' ', self::withoutEmDash($value)) ?? '');
        if ($value === '') {
            return '';
        }

        if (mb_strlen($value) > $limit) {
            return mb_substr($value, 0, $limit);
        }

        return $value;
    }

    private static function parentTag(\DOMElement $element): string
    {
        $parent = $element->parentNode;

        return $parent instanceof \DOMElement ? strtolower($parent->nodeName) : '';
    }

    private static function rename(\DOMElement $element, string $tag): \DOMElement
    {
        $replacement = $element->ownerDocument->createElement($tag);
        foreach (iterator_to_array($element->attributes) as $attribute) {
            $replacement->setAttribute($attribute->nodeName, $attribute->nodeValue ?? '');
        }
        while ($element->firstChild) {
            $replacement->appendChild($element->firstChild);
        }
        $element->parentNode?->replaceChild($replacement, $element);

        return $replacement;
    }

    private static function unwrap(\DOMElement $element): void
    {
        $parent = $element->parentNode;
        if (!$parent instanceof \DOMNode) {
            return;
        }

        while ($element->firstChild) {
            $parent->insertBefore($element->firstChild, $element);
        }
        $parent->removeChild($element);
    }

    private static function innerHtml(\DOMNode $node): string
    {
        $html = '';
        foreach ($node->childNodes as $child) {
            $html .= $node->ownerDocument?->saveHTML($child) ?? '';
        }

        return $html;
    }
}

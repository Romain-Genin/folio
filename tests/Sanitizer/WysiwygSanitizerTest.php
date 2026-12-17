<?php

declare(strict_types=1);

namespace Folio\Wysiwyg\Tests\Sanitizer;

use Folio\Wysiwyg\Sanitizer\WysiwygSanitizer;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class WysiwygSanitizerTest extends TestCase
{
    public function testStripsScriptAndEventHandlers(): void
    {
        $clean = WysiwygSanitizer::clean('<p onclick="alert(1)">Bonjour</p><script>alert(1)</script>');

        self::assertSame('<p>Bonjour</p>', $clean);
    }

    public function testKeepsEditorialMarkupAndNormalizesInlineTags(): void
    {
        $clean = WysiwygSanitizer::clean('<h1>Titre</h1><p>Un <b>mot</b> <i>doux</i>.</p><blockquote><p>Citation</p></blockquote>');

        self::assertStringContainsString('<h1>Titre</h1>', $clean);
        self::assertStringContainsString('<strong>mot</strong>', $clean);
        self::assertStringContainsString('<em>doux</em>', $clean);
        self::assertStringContainsString('<blockquote><p>Citation</p></blockquote>', $clean);
    }

    public function testKeepsSafeYoutubeEmbedAndDropsOtherFrames(): void
    {
        $clean = WysiwygSanitizer::clean(
            '<figure class="folio-figure" data-align="center"><iframe src="https://www.youtube-nocookie.com/embed/dQw4w9wg" title="Clip"></iframe></figure>'
            .'<iframe src="https://evil.test/embed/player"></iframe>'
        );

        self::assertStringContainsString('https://www.youtube-nocookie.com/embed/dQw4w9wg', $clean);
        self::assertStringContainsString('referrerpolicy="strict-origin-when-cross-origin"', $clean);
        self::assertStringNotContainsString('evil.test', $clean);
    }

    public function testDropsDangerousUrlsAndKeepsRelativeLinks(): void
    {
        $clean = WysiwygSanitizer::clean('<p><a href="javascript:alert(1)">x</a> <a href="/articles/1">Lire</a> <a href="https://example.com" target="_blank">Site</a></p>');

        self::assertStringNotContainsString('javascript:', $clean);
        self::assertStringContainsString('<a href="/articles/1">Lire</a>', $clean);
        self::assertStringContainsString('rel="noopener noreferrer"', $clean);
        self::assertMatchesRegularExpression('#<p>x <a href="/articles/1">#', $clean);
    }

    public function testFiltersStylesAndKeepsAlignment(): void
    {
        $clean = WysiwygSanitizer::clean('<p style="text-align: center; background-image: url(javascript:alert(1))">Centré</p><mark data-color="sand" style="background-color: #f6e7b8">note</mark>');

        self::assertStringContainsString('text-align: center', $clean);
        self::assertStringNotContainsString('background-image', $clean);
        self::assertStringContainsString('data-color="sand"', $clean);
        self::assertStringContainsString('background-color: #f6e7b8', $clean);
    }

    public function testKeepsTaskListAndDropsForeignButtons(): void
    {
        $clean = WysiwygSanitizer::clean(
            '<ul data-type="taskList"><li data-checked="true"><button type="button" class="folio-tick" contenteditable="false" aria-label="Cocher"></button><div><p>Poster</p></div></li></ul>'
            .'<button onclick="alert(1)">Payer</button>'
        );

        self::assertStringContainsString('data-type="taskList"', $clean);
        self::assertStringContainsString('class="folio-tick"', $clean);
        self::assertStringContainsString('<p>Poster</p>', $clean);
        self::assertStringNotContainsString('Payer', $clean);
        self::assertStringNotContainsString('onclick', $clean);
    }

    public function testKeepsGalleryAndDecorativeAlt(): void
    {
        $clean = WysiwygSanitizer::clean(
            '<div class="gallery extra" data-layout="slider" data-lightbox="true" onclick="alert(1)">'
            .'<figure class="folio-figure"><img src="/uploads/a.jpg" alt="Le tombant"></figure>'
            .'<figure class="folio-figure"><img src="/uploads/b.jpg" alt="Ignoré" data-decorative="true"></figure>'
            .'<p>hors galerie</p>'
            .'</div>'
            .'<div class="note">Texte</div>'
            .'<div class="gallery" data-layout="javascript" data-lightbox="false"><figure class="folio-figure"><img src="/uploads/c.jpg" alt="Seule" data-decorative="yes"></figure></div>'
        );

        self::assertStringContainsString('<div class="gallery" data-layout="slider" data-lightbox="true">', $clean);
        self::assertStringContainsString('alt="Le tombant"', $clean);
        self::assertStringContainsString('alt="" data-decorative="true"', $clean);
        self::assertStringNotContainsString('Ignoré', $clean);
        self::assertStringNotContainsString('hors galerie', $clean);
        self::assertStringNotContainsString('onclick', $clean);
        self::assertStringContainsString('<p>Texte</p>', $clean);
        self::assertStringContainsString('data-layout="grid"', $clean);
        self::assertStringContainsString('alt="Seule"', $clean);
        self::assertStringNotContainsString('data-lightbox="false"', $clean);
        self::assertStringNotContainsString('data-decorative="yes"', $clean);
    }

    public function testDropsEmptyGallery(): void
    {
        self::assertSame('', WysiwygSanitizer::clean('<div class="gallery"><p>vide</p></div>'));
    }

    public function testReplacesEmDashInTextAndAttributes(): void
    {
        $dash = "\u{2014}";
        $clean = WysiwygSanitizer::clean('<p>Un '.$dash.' mot</p><img src="/a.jpg" alt="Photo '.$dash.' large">');

        self::assertSame('<p>Un - mot</p><img src="/a.jpg" alt="Photo - large">', $clean);
        self::assertStringNotContainsString($dash, $clean);
    }

    public function testPreservesUtf8AndClearsEmptyDocument(): void
    {
        self::assertStringContainsString('Éditorial', WysiwygSanitizer::clean('<p>Éditorial</p>'));
        self::assertSame('', WysiwygSanitizer::clean('<p><br></p>'));
        self::assertSame('', WysiwygSanitizer::clean('   '));
        self::assertSame('', WysiwygSanitizer::clean(null));
    }

    #[DataProvider('embedProvider')]
    public function testEmbedHosts(string $src, bool $kept): void
    {
        $clean = WysiwygSanitizer::clean('<iframe src="'.$src.'"></iframe>');

        if ($kept) {
            self::assertStringContainsString($src, $clean);
        } else {
            self::assertStringNotContainsString($src, $clean);
        }
    }

    public static function embedProvider(): iterable
    {
        yield 'vimeo' => ['https://player.vimeo.com/video/123456', true];
        yield 'youtube watch' => ['https://www.youtube.com/watch?v=dQw4w9wg', false];
        yield 'youtube embed' => ['https://www.youtube.com/embed/dQw4w9wg', true];
    }
}

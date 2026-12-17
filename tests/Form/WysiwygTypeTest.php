<?php

declare(strict_types=1);

namespace Folio\Wysiwyg\Tests\Form;

use Folio\Wysiwyg\Form\WysiwygType;
use Symfony\Component\Form\Test\TypeTestCase;

final class WysiwygTypeTest extends TypeTestCase
{
    public function testSubmitIsSanitized(): void
    {
        $form = $this->factory->create(WysiwygType::class);
        $form->submit('<p>Bonjour</p><script>alert(1)</script>');

        self::assertTrue($form->isValid());
        self::assertSame('<p>Bonjour</p>', $form->getData());
    }

    public function testSanitizeCanBeDisabled(): void
    {
        $form = $this->factory->create(WysiwygType::class, null, ['sanitize' => false]);
        $form->submit('<p onclick="x()">Bonjour</p>');

        self::assertSame('<p onclick="x()">Bonjour</p>', $form->getData());
    }

    public function testViewExposesEditorOptions(): void
    {
        $view = $this->factory->create(WysiwygType::class, '<p>Hi</p>', [
            'placeholder' => 'Écrire',
            'toolbar' => 'minimal',
            'upload_url' => '/media',
            'locale' => 'en',
        ])->createView();

        self::assertContains('folio_wysiwyg', $view->vars['block_prefixes']);
        self::assertSame('Écrire', $view->vars['folio_placeholder']);
        self::assertSame('minimal', $view->vars['folio_toolbar']);
        self::assertSame('/media', $view->vars['folio_upload_url']);
        self::assertSame('en', $view->vars['folio_locale']);
        self::assertSame('<p>Hi</p>', $view->vars['value']);
    }

    protected function getTypes(): array
    {
        return [new WysiwygType()];
    }
}

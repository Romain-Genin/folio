<?php

declare(strict_types=1);

namespace Folio\Wysiwyg\Tests\Bundle;

use Folio\Wysiwyg\FolioWysiwygBundle;
use Folio\Wysiwyg\Form\WysiwygType;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DependencyInjection\ContainerBuilder;

final class FolioWysiwygBundleTest extends TestCase
{
    public function testPathPointsAtResources(): void
    {
        $path = (new FolioWysiwygBundle())->getPath();

        self::assertFileExists($path.'/Resources/config/services.php');
        self::assertFileExists($path.'/Resources/views/form_theme.html.twig');
        self::assertDirectoryExists($path.'/Resources/public');
    }

    public function testExtensionLoadsTheFormType(): void
    {
        $bundle = new FolioWysiwygBundle();
        $container = new ContainerBuilder();
        $container->setParameter('kernel.environment', 'test');

        $bundle->getContainerExtension()->load([], $container);

        self::assertTrue($container->has(WysiwygType::class));
    }
}

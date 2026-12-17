<?php

declare(strict_types=1);

namespace Folio\Wysiwyg;

use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Loader\Configurator\ContainerConfigurator;
use Symfony\Component\HttpKernel\Bundle\AbstractBundle;

final class FolioWysiwygBundle extends AbstractBundle
{
    public function getPath(): string
    {
        // AbstractBundle remonte de deux dossiers et viserait la racine du paquet.
        // Les vues, le script et services.php sont dans ce dossier.
        return __DIR__;
    }

    public function loadExtension(array $config, ContainerConfigurator $container, ContainerBuilder $builder): void
    {
        $container->import(__DIR__.'/Resources/config/services.php');
    }

    public function prependExtension(ContainerConfigurator $container, ContainerBuilder $builder): void
    {
        if (!$builder->hasExtension('twig')) {
            return;
        }

        $builder->prependExtensionConfig('twig', [
            'form_themes' => ['@FolioWysiwyg/form_theme.html.twig'],
        ]);
    }
}

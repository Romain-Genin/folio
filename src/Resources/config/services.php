<?php

declare(strict_types=1);

use Folio\Wysiwyg\Form\WysiwygType;
use Symfony\Component\DependencyInjection\Loader\Configurator\ContainerConfigurator;

return static function (ContainerConfigurator $container): void {
    $services = $container->services()
        ->defaults()
        ->autowire()
        ->autoconfigure();

    $services->set(WysiwygType::class);
};

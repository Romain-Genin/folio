<?php

declare(strict_types=1);

namespace Folio\Wysiwyg\Form;

use Folio\Wysiwyg\Sanitizer\WysiwygSanitizer;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\CallbackTransformer;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\FormView;
use Symfony\Component\OptionsResolver\OptionsResolver;

/**
 * Champ de formulaire Symfony branché sur l'éditeur Folio.
 *
 * Le HTML soumis est nettoyé par défaut avant d'arriver au modèle.
 */
final class WysiwygType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        if (!$options['sanitize']) {
            return;
        }

        $builder->addModelTransformer(new CallbackTransformer(
            static fn (mixed $value): mixed => $value,
            static fn (mixed $value): mixed => \is_string($value) ? WysiwygSanitizer::clean($value) : $value,
        ));
    }

    public function buildView(FormView $view, FormInterface $form, array $options): void
    {
        $view->vars['folio_placeholder'] = $options['placeholder'];
        $view->vars['folio_toolbar'] = $options['toolbar'];
        $view->vars['folio_upload_url'] = $options['upload_url'];
        $view->vars['folio_upload_field'] = $options['upload_field'];
        $view->vars['folio_csrf_token'] = $options['csrf_token'];
        $view->vars['folio_min_height'] = $options['min_height'];
        $view->vars['folio_locale'] = $options['locale'];
        $view->vars['folio_theme'] = $options['theme'];
        $view->vars['folio_theme_toggle'] = $options['theme_toggle'];
        $view->vars['folio_mentions'] = array_values($options['mentions']);
        $view->vars['folio_max_length'] = $options['max_length'];
        $view->vars['folio_typography'] = $options['typography'];
        $view->vars['folio_readonly'] = $options['readonly'];
        $view->vars['folio_features'] = $options['features'];
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'placeholder' => 'Écrivez, ou tapez / pour insérer un bloc…',
            'toolbar' => 'full',
            'upload_url' => null,
            'upload_field' => 'file',
            'csrf_token' => null,
            'min_height' => 320,
            'locale' => 'fr',
            'theme' => 'light',
            'theme_toggle' => true,
            'mentions' => [],
            'max_length' => null,
            'typography' => true,
            'sanitize' => true,
            'readonly' => false,
            'features' => null,
            'empty_data' => '',
        ]);

        $resolver->setAllowedValues('toolbar', ['full', 'standard', 'minimal']);
        $resolver->setAllowedValues('locale', ['fr', 'en']);
        $resolver->setAllowedValues('theme', ['auto', 'light', 'dark']);
        $resolver->setAllowedTypes('upload_url', ['string', 'null']);
        $resolver->setAllowedTypes('upload_field', 'string');
        $resolver->setAllowedTypes('csrf_token', ['string', 'null']);
        $resolver->setAllowedTypes('min_height', 'int');
        $resolver->setAllowedTypes('mentions', 'array');
        $resolver->setAllowedTypes('max_length', ['int', 'null']);
        $resolver->setAllowedTypes('features', ['array', 'null']);
        $resolver->setAllowedTypes('typography', 'bool');
        $resolver->setAllowedTypes('sanitize', 'bool');
        $resolver->setAllowedTypes('readonly', 'bool');
        $resolver->setAllowedTypes('theme_toggle', 'bool');
    }

    public function getParent(): string
    {
        return TextareaType::class;
    }

    public function getBlockPrefix(): string
    {
        return 'folio_wysiwyg';
    }
}

# Folio

[![Packagist](https://img.shields.io/packagist/v/romain-genin/symfony-folio.svg)](https://packagist.org/packages/romain-genin/symfony-folio)

Éditeur WYSIWYG pour PHP et Symfony. L’interface est écrite avec Tailwind CSS 4 et Alpine.js : page crème, typographie serif, menu flottant à la sélection, commandes `/`, et une barre d’outils qui reste lisible.

Paquet : [packagist.org/packages/romain-genin/symfony-folio](https://packagist.org/packages/romain-genin/symfony-folio). Code source : [github.com/Romain-Genin/folio](https://github.com/Romain-Genin/folio).

Le paquet Composer livre le JavaScript et la CSS déjà compilés. Symfony n’a pas besoin de Node pour l’utiliser.

## Installation

```bash
composer require romain-genin/symfony-folio
```

Enregistrez le bundle si Flex ne le fait pas :

```php
// config/bundles.php
Folio\Wysiwyg\FolioWysiwygBundle::class => ['all' => true],
```

Publiez les fichiers :

```bash
php bin/console assets:install
```

Dans le layout, **avant** Alpine :

```twig
<link rel="stylesheet" href="{{ asset('bundles/foliowysiwyg/folio-editor.css') }}">
<script src="{{ asset('bundles/foliowysiwyg/folio-editor.js') }}" defer></script>
<script src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.9/dist/cdn.min.js" defer></script>
```

La feuille compilée ne contient pas le preflight Tailwind : elle ne réinitialise pas le CSS du site.

## Formulaire

```php
use Folio\Wysiwyg\Form\WysiwygType;

$builder->add('body', WysiwygType::class, [
    'label' => 'Texte',
    'placeholder' => 'Commencez le récit…',
    'toolbar' => 'full', // full | standard | minimal
    'upload_url' => $this->generateUrl('media_upload'),
    'csrf_token' => $this->container->get('security.csrf.token_manager')->getToken('folio')->getValue(),
    'mentions' => [
        ['id' => 'camille', 'label' => 'Camille'],
    ],
    'max_length' => 20000,
]);
```

Le HTML soumis est nettoyé avant d’arriver au modèle. Pour l’afficher :

```twig
<article class="folio-content">{{ article.body|raw }}</article>
```

`raw` est acceptable ici parce que `WysiwygType` ne conserve que des balises et des URL autorisées. Si vous passez `sanitize` à `false`, purifiez le HTML vous-même avant de l’afficher.

Sans formulaire, le même montage suffit :

```html
<div data-folio-root data-config='{"toolbar":"full","locale":"fr"}'>
    <textarea name="content"></textarea>
</div>
```

L’événement `folio:change` remonte avec `{ html, text, words, characters }`.

## Ce que l’éditeur sait faire

- Titres, gras, italique, souligné, barré, code, indice, exposant
- Couleur, surlignage, alignement, citation, encadré
- Listes à puces, numérotées et à cocher
- Liens, images, galeries, légendes, vidéos YouTube et Vimeo
- Tableaux : lignes, colonnes, en-tête
- Raccourcis Markdown (`#`, `-`, `1.`, `>`, ` ``` `), mentions `@`
- Menu `/`, menu flottant, glisser-déposer des blocs
- Annuler / rétablir, code HTML, plein écran, thème clair ou sombre
- Compteur de mots et de lecture

| Raccourci | Action |
| --- | --- |
| Ctrl/⌘ B, I, U | Gras, italique, souligné |
| Ctrl/⌘ E | Code |
| Ctrl/⌘ K | Lien |
| Ctrl/⌘ Shift 7 / 8 | Liste numérotée / à puces |
| Ctrl/⌘ Alt 1–3 | Titres |
| Ctrl/⌘ Z | Annuler |

## Images

Sans `upload_url`, une image de moins de 1,5 Mo est insérée en data URL. Avec une URL, Folio envoie le fichier en `POST` (champ `file`, ou `upload_field`) et attend `{ "url": "/uploads/photo.jpg" }`.

```php
#[Route('/media/folio', name: 'media_upload', methods: ['POST'])]
public function upload(Request $request): JsonResponse
{
    $file = $request->files->get('file');
    if (!$file instanceof UploadedFile || !str_starts_with((string) $file->getMimeType(), 'image/')) {
        return new JsonResponse(['error' => 'image'], 422);
    }

    $name = bin2hex(random_bytes(12)).'.'.$file->guessExtension();
    $file->move($this->getParameter('kernel.project_dir').'/public/uploads', $name);

    return new JsonResponse(['url' => '/uploads/'.$name]);
}
```

Ajoutez la vérification CSRF du projet avant d’enregistrer le fichier. Le jeton configuré dans `csrf_token` est envoyé dans l’en-tête `X-CSRF-TOKEN`.

Le texte alternatif est obligatoire. La case « Image décorative » le vide exprès (`alt=""` et `data-decorative="true"`) : l’image n’apporte rien au texte, et un lecteur d’écran l’ignore. Sans cette case, une description oubliée et une image décorative seraient identiques.

Plusieurs fichiers d’un coup (import, collage ou dépôt) forment un seul bloc. Une seule photo reste une figure.

```html
<div class="gallery" data-layout="grid">
  <figure class="folio-figure" data-align="center"><img src="/uploads/a.jpg" alt="Le tombant"><figcaption></figcaption></figure>
  <figure class="folio-figure" data-align="center"><img src="/uploads/b.jpg" alt="" data-decorative="true"><figcaption></figcaption></figure>
</div>
```

`data-layout="slider"` aligne les photos en défilement horizontal. `data-lightbox="true"` ouvre la photo en grand au clic sur la page publiée. Dans l’éditeur, le clic règle la photo. La grille et le défilement sont dans la feuille de style ; les flèches et la fenêtre demandent `folio-editor.js` sur la page qui affiche le HTML.

## Options du type

| Option | Défaut | Rôle |
| --- | --- | --- |
| `toolbar` | `full` | `full`, `standard` ou `minimal` |
| `features` | `null` | Liste explicite qui remplace le preset |
| `upload_url` | `null` | Point d’envoi des images |
| `theme` | `light` | `light`, `dark` ou `auto` |
| `locale` | `fr` | `fr` ou `en` |
| `mentions` | `[]` | `{id, label}` proposés après `@` |
| `max_length` | `null` | Avertit et invalide le champ au-delà |
| `typography` | `true` | `--` devient un tiret cadratin. `...` devient `…` dans tous les cas en français, et aussi dans les autres langues quand l’option est activée |
| `sanitize` | `true` | Nettoie le HTML à la soumission |
| `readonly` | `false` | Affiche le texte sans la barre |

`features` accepte : `bold`, `italic`, `underline`, `strike`, `code`, `script`, `clear`, `headings`, `color`, `highlight`, `align`, `ul`, `ol`, `task`, `indent`, `quote`, `callout`, `codeBlock`, `hr`, `link`, `image`, `video`, `table`, `undo`, `source`, `fullscreen`, `shortcuts`, `slash`.

## Sécurité

`Folio\Wysiwyg\Sanitizer\WysiwygSanitizer::clean()` retire scripts, gestionnaires d’événements et URL `javascript:`. Les iframes ne restent que pour `youtube.com`, `youtube-nocookie.com` et `player.vimeo.com`, sur leur chemin d’intégration. Ce n’est pas une raison d’afficher ensuite le HTML d’une autre source sans le repasser par le même filtre.

## Développement

```bash
npm install
npm run build
composer install
composer test
```

La démo statique est `demo/index.html`. Elle charge les fichiers compilés dans `src/Resources/public`.

Alpine a besoin de `unsafe-eval` si la page impose une Content-Security-Policy stricte. Le script Folio doit être exécuté avant Alpine.

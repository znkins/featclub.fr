# Architecture

Comment le site est fabriqué, de la donnée jusqu'au navigateur.

## Vue d'ensemble

Le dépôt contient les sources. À chaque push sur `main`, GitHub Pages lance
Jekyll, qui assemble les pages en HTML statique et les publie. Il n'y a ni
serveur applicatif, ni base de données, ni étape de build à entretenir.

```mermaid
flowchart LR
  D["_data/<br>studio, offres, cours,<br>avis, menu, images"] --> I
  I["_includes/<br>blocs réutilisés"] --> L
  P["pages/ et index.html<br>contenu de chaque page"] --> L
  L["_layouts/<br>gabarits"] --> J(("Jekyll<br>chez GitHub"))
  A["assets/<br>styles, script,<br>polices, photos"] --> J
  J --> S["Site statique<br>www.featclub.fr"]
```

Trois services extérieurs seulement, tous en lien ou chargés à la demande :

| Service | Rôle | Comment il est appelé |
| --- | --- | --- |
| bsport | achat des offres, planning, parrainage | liens sortants partout ; script chargé sur la seule page Small Group Training |
| Google Maps | itinéraire et carte | lien sortant ; la carte ne se charge qu'au clic |
| WhatsApp, Instagram, TidyCal | contact, groupe du Run Club, rendez-vous nutrition | liens sortants |

## Le trajet d'une page

Exemple avec `/pages/personal-training` :

1. `pages/personal-training.html` commence par un en-tête (entre deux lignes
   `---`) : adresse, titre, étiquette, chapeau, photo, boutons.
2. Faute de gabarit indiqué, la page reçoit `page` (réglage par défaut de
   `_config.yml`). `_layouts/page.html` dessine le haut de page à partir de
   l'en-tête : titre en autocollant, étiquette, chapeau, boutons, photo.
3. `page` s'emboîte dans `_layouts/default.html`, l'ossature commune :
   `<head>`, en-tête, contenu, pied de page, script.
4. Le corps de la page appelle des blocs : `{% include offres.html
   famille="pt" %}` parcourt `_data/offres.yml` et écrit une ligne de tarif par
   offre de cette famille.
5. Jekyll écrit `pages/personal-training.html` dans le site publié. GitHub
   Pages le sert aussi sans l'extension, d'où l'adresse
   `/pages/personal-training`.

## Les quatre gabarits

| Gabarit | Sert à | Particularité |
| --- | --- | --- |
| `default` | l'ossature de toutes les pages | utilisé directement par l'accueil et la page 404 |
| `page` | les pages courantes | lit l'en-tête de la page pour composer le haut de page |
| `texte` | les textes longs écrits en Markdown (CGV, mentions légales, suppression de compte, coordonnées) | colonne de lecture étroite ; `titres: simples` pour un document sans grandes parties |
| `redirection` | les anciennes adresses en double | page minimale qui renvoie vers `vers:` et n'est pas référencée |

## L'en-tête d'une page

| Clé | Rôle |
| --- | --- |
| `permalink` | l'adresse de la page, sans barre finale ni extension |
| `layout` | le gabarit, `page` par défaut |
| `title` | le titre affiché |
| `titre_coupe` | le même titre avec un `<br>` là où l'autocollant doit passer à la ligne |
| `titre_seo` | le titre de l'onglet et des résultats Google, complet |
| `description` | la description pour Google et les réseaux sociaux |
| `etiquette` | la petite étiquette verte sous l'autocollant |
| `chapeau` | la phrase d'introduction |
| `image`, `image_alt` | la photo du haut de page (nom dans `assets/img/`) et sa description |
| `actions` | la liste des boutons du haut de page (`titre`, `url`) ; le premier est plein, les suivants en contour |
| `titres: simples` | gabarit `texte` : titres sobres pour les articles numérotés |
| `vers` | gabarit `redirection` : la page de destination |
| `sitemap: false` | écarte la page du plan du site |
| `referencement: false` | demande aux moteurs de ne pas référencer la page |

## Les données

Tout ce qui change vit dans `_data/`, en YAML, et se lit dans les gabarits par
`site.data.<fichier>`.

- **`offres.yml` est la pièce centrale.** C'est une liste à plat. Chaque offre
  porte une `famille` (sgt, pt, pt-duo, run, nutrition) et un `genre` (essai,
  pack, abonnement-mensuel, abonnement-annuel, drop-in, accompagnement). Les
  pages ne listent pas les offres : elles demandent un filtre à
  `offres.html`. Une offre ajoutée apparaît donc partout où son filtre
  s'applique, et son prix n'existe qu'à un endroit.
- **`studio.yml`** alimente le pied de page, la page Contact, l'annonce et les
  données structurées de l'accueil.
- **`images.yml` est généré** par `tools/images.mjs` : il donne à `img.html`
  les dimensions et les largeurs disponibles de chaque photo.

## Les adresses

- Les adresses de l'ancien site sont conservées à l'identique. Un `permalink`
  sans barre finale produit un fichier `.html` que GitHub Pages sert sans
  extension.
- `_config.yml` ne fixe ni `url` ni `baseurl`. GitHub Pages les fournit :
  d'abord l'adresse de projet en `github.io`, puis le domaine une fois branché.
  C'est pourquoi **tous les liens internes passent par le filtre
  `relative_url`** : sans lui, un lien casse sur l'adresse provisoire.
- Les adresses absolues (lien canonique, image de partage, plan du site)
  utilisent `site.data.studio.site`, toujours le domaine officiel.
- Sur l'adresse en `github.io`, `head.html` ajoute `noindex` : l'aperçu ne
  concurrence pas le site officiel dans Google.

## La mise en forme

Une seule feuille, `assets/css/site.css`, en six sections : polices et
repères, base, structure, composants, blocs propres à une page, mouvement et
impression.

- **Repères** : couleurs, polices, tailles et espacements sont des variables
  déclarées en tête (`--orange`, `--vert`, `--taille-h1`, `--rythme`…).
- **Fluide plutôt que par paliers** : tailles et marges utilisent `clamp()` ;
  les grilles se replient seules (`auto-fit`). Les rares points de rupture
  sont en `rem`, le principal à 66 rem pour le menu.
- **Composants** : autocollant, bouton, vitrine, entrée de page, formats,
  cartes photo, tarifs, avis, coach, dépliant, question, carte, galerie.
- **Mouvement** : un seul, l'autocollant de l'accueil qui se pose, désactivé si
  l'utilisateur a demandé moins d'animations.

## Le script

`assets/js/site.js` fait deux choses : replier le menu sur petit écran et
charger la carte au clic. Un troisième comportement, le masquage de l'annonce
après sa date de fin, est une ligne placée dans `_includes/annonce.html` pour
agir avant l'affichage.

Le site est construit en amélioration progressive : `head.html` pose la classe
`js` sur `<html>`, et le CSS ne replie le menu que si elle est là. Sans
JavaScript, le menu est déplié et la carte remplacée par un lien.

## Les photos

`tools/images.mjs` convertit une photo en WebP à plusieurs largeurs
(`nom-640.webp`, `nom-1280.webp`…) et met à jour `_data/images.yml`.
`_includes/img.html` écrit alors une balise `<img>` avec `srcset`, `sizes`,
dimensions (pas de saut de mise en page) et chargement différé, sauf pour la
première photo visible, marquée `prioritaire`. Une photo déposée telle quelle
dans `assets/img/` fonctionne aussi, sans ces optimisations. La conversion
retire les métadonnées (lieu, appareil).

## Référencement et partage

Tout est dans `_includes/head.html` : titre, description, lien canonique,
balises Open Graph, icônes, préchargement des polices. L'accueil ajoute les
données structurées du studio (adresse, horaires) au format schema.org.
`sitemap.xml` et `robots.txt` sont de petits gabarits à la racine.

## Mise en ligne

Push sur `main`, puis GitHub Pages construit et publie en une minute environ.
Les réglages (domaine, HTTPS) sont dans Settings › Pages du dépôt ; la marche à
suivre pour brancher le domaine est dans le [README](../README.md).

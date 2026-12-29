# Fichiers

L'arborescence du dépôt et le contenu de chaque fichier.

## Arborescence

```
featclub.fr/
├── _config.yml            réglages de Jekyll
├── _data/                 le contenu qui change
├── _includes/             les blocs réutilisés
├── _layouts/              les gabarits de page
├── pages/                 une page par fichier
├── policies/              la page Coordonnées
├── index.html             l'accueil
├── 404.html               la page introuvable
├── robots.txt             consignes aux moteurs de recherche
├── sitemap.xml            plan du site pour les moteurs
├── assets/
│   ├── css/site.css       toute la mise en forme
│   ├── js/site.js         menu mobile, carte à la demande
│   ├── fonts/             polices et leurs licences
│   └── img/               photos, logo, image de partage
├── favicon.ico, favicon.svg, apple-touch-icon.png   icônes
├── tools/                 outil facultatif pour les photos
├── docs/                  cette documentation
└── README.md              mode d'emploi du site
```

`tools/`, `docs/` et `README.md` ne sont pas publiés.

## Racine

| Fichier | Contenu |
| --- | --- |
| `_config.yml` | langue, moteur Markdown, gabarit par défaut (`page`), dossiers écartés de la publication. Aucune adresse : GitHub Pages la fournit. |
| `index.html` | l'accueil : vitrine, présentation, les deux formats, manifeste, cartes « Découvrir », avis, accès au studio. |
| `404.html` | page affichée pour une adresse inconnue. |
| `robots.txt` | autorise l'exploration et indique le plan du site. |
| `sitemap.xml` | liste les pages qui ont un titre, sauf celles marquées `sitemap: false`. |
| `.gitignore` | écarte le site généré, les caches et `node_modules`. |

## `_data/` : le contenu qui change

| Fichier | Contenu | Utilisé par |
| --- | --- | --- |
| `studio.yml` | nom, adresse, liens Google Maps, e-mail, Instagram, horaires, annonce, liens WhatsApp, société, SIRET, hébergeur | pied de page, Contact, accueil, Coordonnées, `head.html` |
| `offres.yml` | toutes les offres : famille, genre, titre, prix, conditions, lien d'achat | `offres.html`, `formats.html` |
| `cours.yml` | les quatre cours du Small Group Training et leurs points forts | page Small Group Training |
| `avis.yml` | note Google, nombre d'avis, lien, extraits | `avis.html` |
| `menu.yml` | menu principal et liens d'information du pied de page | `entete.html`, `pied.html` |
| `images.yml` | dimensions et largeurs de chaque photo. **Généré**, ne pas modifier à la main. | `img.html` |

## `_layouts/` : les gabarits

| Fichier | Contenu |
| --- | --- |
| `default.html` | l'ossature : `<head>`, lien d'évitement, en-tête, `<main>`, pied de page, script. |
| `page.html` | le haut des pages courantes, composé à partir de l'en-tête de la page. |
| `texte.html` | une colonne de lecture pour les textes en Markdown. |
| `redirection.html` | page minimale qui renvoie vers une autre adresse. |

## `_includes/` : les blocs réutilisés

| Fichier | Contenu | Paramètres |
| --- | --- | --- |
| `head.html` | titre, description, référencement, partage, icônes, polices, feuille de style, données structurées de l'accueil | aucun |
| `entete.html` | annonce, logo, bouton Menu, navigation | aucun |
| `annonce.html` | le bandeau d'annonce et son masquage après la date de fin | aucun |
| `pied.html` | logo, adresse, horaires, contact, liens, mention légale | aucun |
| `marque.html` | le logo vectoriel, recolorable en CSS | aucun |
| `horaires.html` | la liste des horaires | aucun |
| `img.html` | une photo adaptée à l'écran | `src`, `alt`, `sizes`, `class`, `prioritaire` |
| `offres.html` | une liste de tarifs filtrée | `famille`, `genre`, `sauf`, `h` (niveau de titre) |
| `formats.html` | les deux cartes Personal Training et Small Group Training, avec le prix de la séance d'essai | aucun |
| `avis.html` | la section des avis Google | aucun |
| `contact.html` | le bloc « Une question ? » | `titre`, `texte`, `whatsapp` |
| `carte.html` | le bouton qui charge la carte Google Maps | aucun |

## `pages/` : les pages

| Fichier | Adresse | Contenu |
| --- | --- | --- |
| `qui-nous-sommes.html` | `/pages/qui-nous-sommes` | Le Studio : histoire, méthode, qualités travaillées, choix de la séance |
| `personal-training.html` | `/pages/personal-training` | le coach, l'approche fonctionnelle, les offres individuelles et duo |
| `small-group-training.html` | `/pages/small-group-training` | les cours, les offres, le planning et le parrainage bsport |
| `offres.html` | `/pages/offres` | tous les tarifs, regroupés par rubrique |
| `run-club.html` | `/pages/feat-run-club-courir-en-groupe-progresser-ensemble` | le Feat Run Club, son coach, l'offre Coaching Run |
| `events.html` | `/pages/events` | les événements et leurs photos |
| `contact.html` | `/pages/contact` | coordonnées, horaires, carte |
| `nutrition.html` | `/pages/nutrition` | le coaching nutrition ; page hors menu |
| `cgv.md` | `/pages/conditions-generales-de-vente-politique-de-remboursement` | conditions générales de vente |
| `mentions-legales.md` | `/pages/mentions-legales-et-politique-de-confidentialite` | mentions légales et politiques de confidentialité du site et de l'application |
| `suppression-de-compte.md` | `/pages/suppression-de-compte` | comment supprimer un compte MY FEAT TRAINING |
| `redirection-events.html` | `/pages/events-1` | renvoie vers Events |
| `redirection-offres-kids.html` | `/pages/offres-kids` | renvoie vers Offres |
| `redirection-studio.html` | `/pages/featclub-studio-de-coaching-sportif-a-boulogne-billancourt` | renvoie vers l'accueil |

`policies/contact-information.md` produit `/policies/contact-information`, la
page Coordonnées, à l'adresse qu'elle avait sur l'ancien site.

## `assets/`

| Fichier | Contenu |
| --- | --- |
| `css/site.css` | toute la mise en forme, en six sections commentées. |
| `js/site.js` | menu repliable et carte à la demande ; 35 lignes, aucune dépendance. |
| `fonts/league-spartan.woff2` | police du texte, à graisse variable. |
| `fonts/contrail-one.woff2` | police des titres. |
| `fonts/LICENCE-*.txt` | licences SIL Open Font License des deux polices. |
| `img/logo.svg` | le logo, appelé par `marque.html`. |
| `img/partage.jpg` | l'image affichée quand une page est partagée. |
| `img/<nom>-<largeur>.webp` | les photos, chacune en plusieurs largeurs. |

Les photos disponibles : `studio`, `studio-kettlebell`, `studio-miroir`,
`studio-rameur`, `seance-coach`, `groupe-studio`, `coach-simon`,
`coach-pierre-yves`, `coach-hava`, `run-club`, `run-depart`, `events-1km`,
`events-equipe`, `events-holi`, `events-nuit`, `events-we-run`, `nutrition`,
`back-to-basics`. Deux ne sont utilisées sur aucune page pour l'instant :
`studio-rameur` et `back-to-basics`.

## `tools/`

| Fichier | Contenu |
| --- | --- |
| `images.mjs` | convertit une photo en WebP à plusieurs largeurs et régénère `_data/images.yml`. |
| `package.json` | la seule dépendance de l'outil : `sharp`. Rien de cela n'est nécessaire pour publier le site. |

# featclub.fr

Le site de FEATCLUB, studio de coaching sportif à Boulogne-Billancourt : pages
statiques, hébergées gratuitement par GitHub Pages. Les réservations et les
paiements restent chez bsport, comme avant.

Il n'y a rien à installer ni à lancer pour le faire vivre : on modifie un
fichier sur GitHub, on enregistre, et le site se met à jour tout seul en une
minute environ.

## Modifier le site

Tout se fait depuis GitHub : ouvrir le fichier, cliquer sur le crayon,
modifier, puis « Commit changes ».

| Je veux… | Fichier à modifier |
| --- | --- |
| changer un prix, une condition, un lien d'achat, ajouter ou retirer une offre | `_data/offres.yml` |
| changer les horaires, l'adresse, l'e-mail, Instagram, les liens WhatsApp | `_data/studio.yml` |
| afficher, changer ou retirer le bandeau d'annonce en haut des pages | `_data/studio.yml`, rubrique `annonce` |
| modifier les cours du Small Group Training | `_data/cours.yml` |
| mettre à jour les avis Google (note, nombre, extraits) | `_data/avis.yml` |
| ajouter, retirer ou réordonner un lien de menu | `_data/menu.yml` |
| corriger le texte d'une page | le fichier de la page dans `pages/` (accueil : `index.html`) |
| modifier les CGV ou les mentions légales | `pages/cgv.md`, `pages/mentions-legales.md` |

Dans les fichiers `.yml`, l'alignement des lignes compte : garder les mêmes
retraits que les lignes voisines. Chaque fichier commence par un mode d'emploi.

Le bandeau d'annonce accepte une date de fin (`fin: 2027-01-01`) : passé ce
jour, il disparaît sans intervention. Pour le retirer tout de suite, vider
`texte`.

### Ajouter une offre

Copier un bloc voisin dans `_data/offres.yml` et l'adapter. La `famille` décide
de la page et de la couleur (menthe pour le Small Group Training, pêche pour le
Personal Training), le `genre` de la rubrique (essai, pack, abonnement…).
L'offre apparaît alors partout où sa rubrique est affichée.

### Ajouter une page

Créer un fichier dans `pages/` en copiant une page simple, par exemple
`pages/events.html`. L'en-tête entre les deux lignes `---` règle l'adresse
(`permalink`), le titre, l'étiquette, le chapeau, la photo et les boutons du
haut de page. Ajouter ensuite la page au menu dans `_data/menu.yml`.

La page Nutrition existe (`/pages/nutrition`) mais n'est dans aucun menu, comme
sur l'ancien site. Une ligne dans `_data/menu.yml` suffit pour l'afficher.

### Ajouter une photo

Le plus simple : déposer un fichier `.jpg` ou `.webp` de 1 600 px de large au
maximum dans `assets/img/`, puis l'appeler dans une page :

```liquid
{% include img.html src="ma-photo.jpg" alt="Ce que montre la photo" %}
```

Pour une photo plus légère, servie à la bonne taille selon l'écran, passer par
l'outil fourni (il faut Node.js) :

```sh
cd tools && npm install        # une seule fois
node images.mjs chemin/vers/photo.jpg ma-photo
```

L'outil crée `assets/img/ma-photo-640.webp`, `-1280.webp`, `-1920.webp` et met
à jour `_data/images.yml`. La photo s'appelle alors sans extension :
`src="ma-photo"`. Options : `--largeurs 480,960` et
`--rogner x,y,largeur,hauteur`.

## Comment c'est construit

Le site est généré par [Jekyll](https://jekyllrb.com), le moteur intégré à
GitHub Pages : aucune étape de construction à maintenir, aucune dépendance,
aucune extension. Le navigateur ne reçoit que du HTML, une feuille de style,
deux polices et un script de trente-cinq lignes.

```
_config.yml          réglages de Jekyll
_data/               le contenu qui change : studio, offres, cours, avis, menu
_includes/           les morceaux réutilisés (en-tête, pied de page, tarifs, avis…)
_layouts/            les gabarits : default (ossature), page, texte, redirection
pages/               une page par fichier
policies/            la page Coordonnées (adresse reprise de l'ancien site)
index.html           l'accueil
404.html             la page introuvable
assets/css/site.css  toute la mise en forme, commentée
assets/js/site.js    menu mobile et carte à la demande
assets/fonts/        League Spartan et Contrail One (licence OFL jointe)
assets/img/          photos et logo
tools/               outil facultatif de préparation des photos
```

Quelques choix à connaître :

- **Les adresses sont celles de l'ancien site** (`/pages/personal-training`,
  `/pages/offres`…) : les liens existants, le référencement et le lien vers la
  politique de confidentialité depuis l'application MY FEAT TRAINING continuent
  de fonctionner. Trois anciennes adresses en double redirigent vers la bonne
  page (`events-1`, `offres-kids`, la page d'atterrissage du studio).
- **Les prix sont du texte**, plus des images : lisibles par Google et par les
  lecteurs d'écran, et modifiables en une ligne.
- **Aucun cookie, aucun traceur.** La carte Google Maps ne se charge qu'au clic
  sur « Afficher la carte », donc pas de bandeau de consentement à prévoir.
  Seule la page Small Group Training charge un service tiers : le planning
  bsport.
- **Pas de formulaire de contact** : un site statique ne peut pas en recevoir
  sans service extérieur. Il est remplacé par l'e-mail, Instagram et WhatsApp.
- **Les mentions légales nomment GitHub comme hébergeur** (article 3), et la
  page Coordonnées aussi : c'est exact dès que le domaine est branché ici.
- **L'orange signe la marque, le vert porte les actions.** Les titres en
  « autocollant » reprennent les visuels du studio ; les boutons sont verts
  parce que le blanc sur orange n'est pas assez lisible en petit.

## Voir le site en local (facultatif)

Utile seulement pour travailler sur la mise en forme. Il faut Ruby.

```sh
gem install github-pages webrick   # une seule fois : le même Jekyll que GitHub
jekyll serve
```

Le site s'ouvre sur http://localhost:4000 et se recharge à chaque
modification.

## Mise en ligne

### 1. Publier à l'adresse provisoire

Dans le dépôt GitHub : **Settings › Pages › Build and deployment**, choisir
« Deploy from a branch », branche `main`, dossier `/ (root)`.

Le site est alors visible sur `https://znkins.github.io/featclub.fr/`. À cette
adresse il demande aux moteurs de recherche de ne pas le référencer : c'est un
aperçu, le site officiel reste l'ancien tant que le domaine n'est pas branché.

### 2. Brancher www.featclub.fr

À faire le jour où l'on veut remplacer l'ancien site.

1. Dans **Settings › Pages › Custom domain**, saisir `www.featclub.fr` et
   enregistrer. GitHub ajoute un fichier `CNAME` au dépôt.
2. Chez le gestionnaire du nom de domaine, remplacer les enregistrements qui
   pointent vers Shopify :

   | Type | Nom | Valeur |
   | --- | --- | --- |
   | CNAME | `www` | `znkins.github.io.` |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |

   Ne pas toucher aux enregistrements MX et TXT : ce sont ceux de la messagerie
   `hello@featclub.fr`.
3. Attendre la propagation (de quelques minutes à quelques heures), puis cocher
   **Enforce HTTPS** dans Settings › Pages.

`featclub.fr` sans `www` redirige alors vers `www.featclub.fr`. Le site détecte
seul son nouveau domaine : rien à changer dans les fichiers.

### 3. Après la bascule

- Vérifier que `https://www.featclub.fr/pages/mentions-legales-et-politique-de-confidentialite`
  s'affiche : l'application et sa fiche Play Store y renvoient.
- Dans la Google Search Console, déclarer `https://www.featclub.fr/sitemap.xml`.
- Une fois le nouveau site vérifié, Shopify ne sert plus au site : son abonnement peut être arrêté.

## Polices

League Spartan (The League of Moveable Type) et Contrail One (Sorkin Type) sont
distribuées sous licence SIL Open Font License 1.1. Les textes de licence sont
dans `assets/fonts/`.

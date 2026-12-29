# Principes

Le site vise le meilleur compromis entre simplicité, lisibilité, performance,
modernité et évolutivité, avec le moins de maintenance possible. Ce document
dit ce que cela veut dire ici, et comment s'en servir pour décider.

## Le compromis en une phrase

Un site de studio change peu, mais il doit rester juste, rapide et modifiable
par des non-développeurs pendant des années. On choisit donc toujours la
solution qui demande le moins d'entretien, tant qu'elle reste confortable à
lire et à faire évoluer.

## Les cinq critères, et ce qu'ils imposent

| Critère | Ce que ça veut dire ici | Conséquence concrète |
| --- | --- | --- |
| Simplicité | le moins de pièces possible | un générateur (Jekyll, celui de GitHub Pages), zéro extension, zéro étape de build, zéro dépendance à l'exécution |
| Lisibilité | on comprend un fichier sans connaître les autres | une page par fichier, une feuille de style commentée, des noms en français, un mode d'emploi en tête de chaque fichier de données |
| Performance | rapide sur un téléphone en 4G | HTML statique, une feuille de style, un script de 35 lignes, polices et images hébergées sur place, photos servies à la taille de l'écran |
| Modernité | les standards du web actuels, pas les modes | CSS natif (variables, grille, `clamp`), balises sémantiques, `<details>` plutôt qu'un script, aucun framework |
| Évolutivité | ajouter sans réécrire | le contenu qui change vit dans `_data/`, les blocs répétés dans `_includes/`, les gabarits dans `_layouts/` |

Le critère qui départage les quatre autres est la **maintenance** : entre deux
solutions, on garde celle qui ne demandera rien dans deux ans.

## Règles de décision

**Avant d'ajouter une dépendance, une extension ou un service tiers**, se
demander dans l'ordre :

1. Peut-on s'en passer ?
2. Le navigateur ou Jekyll le fait-il déjà ?
3. Vingt lignes écrites ici suffisent-elles ?
4. Sinon seulement, ajouter, et noter pourquoi dans ce dossier.

**Où ranger une nouveauté :**

| Si c'est… | Alors… |
| --- | --- |
| une information qui change (prix, horaire, lien, avis) | dans `_data/`, jamais en dur dans une page |
| un bloc utilisé sur plusieurs pages | un fichier dans `_includes/` |
| un bloc propre à une seule page | directement dans la page |
| une nouvelle forme de page entière | un gabarit dans `_layouts/` (rare : quatre suffisent aujourd'hui) |
| un style | dans `site.css`, à la bonne section ; pas de style dans le HTML |
| un comportement | d'abord en HTML et CSS ; en JavaScript seulement si c'est impossible autrement |

**Règle de trois** : on ne crée un bloc réutilisable qu'à la troisième
répétition. Avant, copier est plus lisible qu'abstraire.

## Ce qu'on ne fait pas, et pourquoi

- **Pas de framework ni de build JavaScript.** Ils vieillissent vite et
  demandent des mises à jour ; le site n'a aucune interaction qui les justifie.
- **Pas d'extension Jekyll.** Le site se construit ainsi à l'identique chez
  GitHub et en local, et ne casse pas quand une extension est abandonnée. Le
  plan du site et les balises de référencement sont écrits à la main : c'est
  quelques lignes.
- **Pas de texte dans les images.** Les prix, les titres et les étiquettes sont
  du vrai texte, lisible par Google et les lecteurs d'écran, modifiable sans
  logiciel de dessin.
- **Pas de cookie, pas de traceur, pas de police ou de script servi par un
  tiers.** Donc pas de bandeau de consentement et rien à déclarer. Seule
  exception : le planning bsport, sur une page.
- **Pas de changement d'adresse.** Les adresses `/pages/…` sont héritées de
  l'ancien site ; l'application MY FEAT TRAINING et Google y renvoient. Une
  page qui déménage laisse une redirection derrière elle.

## Conventions

- **Langue** : tout est en français, y compris les noms de fichiers, de
  classes CSS et de clés de données. Les propriétaires du site doivent pouvoir
  lire le dépôt.
- **Couleurs** : l'orange signe la marque (autocollants, accents), le vert
  porte les actions (boutons) et les grands aplats. Le blanc sur orange est
  réservé aux grands titres : en petit, il n'est pas assez lisible.
- **Formes** : les arrondis sont réservés aux autocollants et aux boutons ; le
  contenu (photos, tarifs, encadrés) reste à angles droits.
- **Codes couleur des formats** : menthe pour le Small Group Training, pêche
  pour le Personal Training, partout.
- **CSS** : classes en `bloc`, `bloc__element`, `bloc--variante`. Les valeurs
  communes sont des variables déclarées en tête de fichier ; on ne recopie pas
  un code couleur.
- **Texte venu des données** : toujours passé par le filtre `escape` dans les
  gabarits.
- **Commentaires** : ils expliquent pourquoi, pas quoi.

## Le plancher de qualité

Toute évolution doit garder ces acquis, mesurés à la livraison :

| Point | Niveau à tenir |
| --- | --- |
| Poids de l'accueil sur mobile | autour de 250 Ko, photos comprises |
| Lighthouse (performance, accessibilité, bonnes pratiques, référencement) | 100 sur l'accueil et les offres, en local |
| Accessibilité (axe, règles WCAG 2.2 AA) | aucun écart |
| Validation HTML | aucune erreur |
| Sans JavaScript | le site reste entièrement utilisable |
| Mobile | aucune barre de défilement horizontale à 390 px |

## Avant de pousser une modification

1. Regarder la page modifiée sur téléphone et sur ordinateur.
2. Naviguer au clavier : le focus doit rester visible partout.
3. Vérifier qu'une photo ajoutée a un texte alternatif (`alt`) qui la décrit,
   ou vide si elle est décorative.
4. Après le push, contrôler que le déploiement « pages build and deployment »
   est vert dans l'onglet Actions.

## Quand ce cadre ne suffira plus

Ces besoins sortent du périmètre actuel. Les solutions sont listées de la plus
légère à la plus lourde ; ne monter d'un cran que si le précédent ne suffit pas.

| Besoin | Piste |
| --- | --- |
| Un blog ou des actualités | les articles de Jekyll (`_posts/`), déjà inclus, sans rien installer |
| Un formulaire de contact | un service de formulaire externe ; c'est un tiers à déclarer dans la politique de confidentialité |
| Des en-têtes de sécurité, un dépôt privé | un autre hébergeur statique branché sur le même dépôt ; le site n'a rien à réécrire |
| Une modification sans passer par GitHub | une interface d'édition branchée sur le dépôt, qui écrit dans les mêmes fichiers |
| Une version en anglais | un dossier `en/` et des fichiers de données par langue ; à ne faire que s'il y a une vraie demande |

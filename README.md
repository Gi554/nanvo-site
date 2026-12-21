# Site de présentation de Nanvo

Une page, faite avec [Astro](https://astro.build), qui présente l'application et propose de la télécharger. Pas de compte ni de paiement ici.

## Travailler dessus

```sh
npm install
npm run dev        # voir le site pendant qu'on le modifie
npm run verifier   # contrôler les types
npm run build      # fabriquer le site dans dist/
```

## Où changer quoi

- Les questions et les trois étapes : `src/donnees/`
- Le nom de la société, l’e-mail de l’équipe et les durées des pages légales : `src/donnees/responsable.ts`. Avec `ADRESSE_SITE`, le site refuse d’être fabriqué tant qu’il en manque.
- Chaque partie de la page : `src/composants/`
- Les couleurs, polices et boutons de la charte : `src/styles/base.css`
- Les écrans de l'application : `src/images/ecrans/`
- Le film de quinze secondes : `video/film.html`. Ouvrir `video/film.html?jouer` pour le voir, `?jouer&haut` pour la version téléphone, puis suivre `video/rendre.cjs` pour refaire les fichiers de `public/film/`

## Réglages au moment de fabriquer le site

- `PUBLIC_LIEN_ANDROID` : le lien de téléchargement. Vide, la page écrit « Bientôt sur Android ».
- `ADRESSE_SITE` : l'adresse du site, pour l'image de partage sur les réseaux.

## Git

Une branche par fonctionnalité, une PR vers `dev`, fusion par commit de fusion, puis `dev` vers `main`.

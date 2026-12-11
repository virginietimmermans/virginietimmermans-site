# virginietimmermans.com

Site portfolio de Virginie Timmermans (Next.js), hébergé sur Vercel.

## Deux langues
- Français : virginietimmermans.com (`app/(fr)`)
- Anglais : virginietimmermans.com/en (`app/(en)/en`)
- Le petit drapeau du menu (`components/LangSwitch.jsx`) passe d'une langue à l'autre.

## Modifier le contenu
- Textes des sections, en français et en anglais : `content/home.js`
- Réalisations (galerie) : `components/projects.js` (la version anglaise de chaque projet est dans son bloc `en`)
- Mise en page de la page d'accueil : `components/Home.jsx`
- Couleurs : en haut de `app/globals.css` (variables `--blue`, `--yellow`, etc.)
- Photos : dossier `public/images`
- CV : `public/cv-virginie-timmermans.pdf` (français) et `public/cv-virginie-timmermans-en.pdf` (anglais) ; remplacer le fichier en gardant le même nom

## Lancer en local
npm install
npm run dev   → http://localhost:3000

## Mettre en ligne
Chaque modification envoyée sur GitHub (branche main) est publiée automatiquement par Vercel.

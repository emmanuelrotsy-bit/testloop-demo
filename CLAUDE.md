# CLAUDE.md

Site vitrine d'« Atelier Lumière », artisan luminaire. Application Vite + React + TypeScript, sans
routeur ni bibliothèque d'interface. Elle sert de projet de démonstration à TestLoop : les demandes
viennent de testeurs non techniques qui décrivent ce qu'ils voient à l'écran.

## Structure

- `src/App.tsx` : en-tête, navigation entre les pages (état local `page`, pas de routeur), pied de page.
- `src/pages/` : une page par fichier (`Home`, `Realisations`, `Contact`).
- `src/App.css` : tous les styles des pages, classes simples en kebab-case. `src/index.css` : base
  (police, couleurs du `:root`).

## Commandes

- `pnpm install`
- `pnpm dev` : dev server sur http://localhost:5173 (port fixe, écoute sur toutes les interfaces)
- `pnpm build` : vérification des types puis build ; doit passer avant de considérer un changement fini
- `pnpm lint` : oxlint

## Conventions

- Textes de l'interface en français, avec la typographie française (apostrophe ’, guillemets « »).
- Palette : texte `#2b2118`, fond `#fbf7f1`, accent `#c2611f`, bordures `#e6dccd`, texte secondaire
  `#6b5a48`. Réutiliser ces couleurs plutôt qu'en inventer.
- Changement minimal et ciblé sur ce que demande le testeur : ne pas refondre une page, ne pas ajouter
  de dépendance, ne pas toucher à la configuration (`vite.config.ts`, `tsconfig*`, `package.json`).
- Styles dans `src/App.css`, pas de style en ligne ni de CSS-in-JS.

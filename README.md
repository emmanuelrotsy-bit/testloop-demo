# testloop-demo

Petite application Vite + React utilisée comme projet de démonstration de TestLoop : un testeur y
demande des corrections depuis l'extension, Claude les fait dans une sandbox, le dev reçoit une PR
brouillon sur une branche `tester/*`.

Trois pages : Accueil, Réalisations (filtrables par catégorie) et Contact.

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # vérification de types et build
pnpm lint
```

La branche `main` est protégée : toute modification passe par une PR relue.

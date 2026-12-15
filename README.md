# testloop-demo

Petite application Vite + React utilisée comme projet de démonstration de TestLoop : un testeur y
demande des corrections depuis l'extension, Claude les fait dans une sandbox, le dev reçoit une PR
brouillon sur une branche `tester/*`.

Deux pages (Accueil, Contact) et quelques défauts volontaires à faire corriger :

- le titre de la page d'accueil est trop petit ;
- le bouton « Envoyer » du formulaire de contact est collé au champ Message ;
- le message d'erreur de l'e-mail est en anglais.

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # vérification de types et build
pnpm lint
```

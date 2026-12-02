# Jiro

Gestionnaire de tickets minimal façon Jira : un tableau à trois colonnes (To Do, In Progress, Done), création et édition de tickets. Sert de base aux démos d'une formation au développement avec des agents IA.

```
apps/
  web/      React + Vite + TanStack Router/Query + shadcn/ui
  api/      Hono (Node)
packages/
  db/             Tables Drizzle, connexion node:sqlite, migrations, seed (@jiro/db)
  schema/         Schémas zod dérivés des tables (@jiro/schema)
  oxlint-config/  Config oxlint partagée (@jiro/oxlint-config)
```

Voir aussi [GLOSSARY.md](GLOSSARY.md) et [docs/adr](docs/adr).

## Commandes

```sh
pnpm install
pnpm db:reset    # base locale remplie avec des tickets de démo
pnpm dev         # lance web (http://localhost:5173) et api en parallèle
pnpm test
pnpm build
pnpm typecheck
pnpm lint        # oxlint sur tous les paquets
pnpm db:generate # nouvelle migration après un changement de table
```

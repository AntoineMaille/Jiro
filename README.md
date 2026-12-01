# Jiro

Monorepo pnpm.

```
apps/
  web/      React + Vite + TypeScript
  api/      Hono (Node)
packages/
  schema/         Schémas zod partagés (@jiro/schema)
  oxlint-config/  Config oxlint partagée (@jiro/oxlint-config)
```

## Commandes

```sh
pnpm install
pnpm dev         # lance web et api en parallèle
pnpm build
pnpm typecheck
pnpm lint        # oxlint sur tous les paquets
```

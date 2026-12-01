# Jiro

Monorepo pnpm.

```
apps/
  web/      React + Vite + TypeScript
  api/      Hono (Node)
packages/
  schema/   Schémas zod partagés (@jiro/schema)
```

## Commandes

```sh
pnpm install
pnpm dev         # lance web et api en parallèle
pnpm build
pnpm typecheck
```

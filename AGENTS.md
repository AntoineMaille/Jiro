# Jiro

Gestionnaire de tickets minimal façon Jira, support de démos live. Code en anglais, docs en français.

## Commandes

```sh
pnpm install
pnpm db:reset    # supprime la base locale puis la remplit avec des tickets de démo
pnpm dev         # API sur :3000, web sur :5173 (proxy /api vers l'API)
pnpm test        # Vitest (apps/api)
pnpm typecheck
pnpm lint        # oxlint
pnpm db:generate # génère une migration après un changement de table
```

Vérifie `pnpm typecheck && pnpm lint && pnpm test` avant de considérer une tâche terminée.

## Structure

```
packages/db/      Tables Drizzle (point d'entrée « . », sûr pour le navigateur),
                  connexion node:sqlite + migrations (« ./client », Node seulement),
                  migrations/, seed
packages/schema/  Schémas zod dérivés des tables (drizzle-orm/zod) : contrat API ↔ web
apps/api/         Hono. createApp(db) dans src/app.ts, routes dans src/tickets.ts,
                  tests d'intégration via app.request() sur une base :memory:
apps/web/         React + TanStack Router (routes fichiers dans src/routes) + TanStack Query,
                  client RPC Hono typé (src/lib/api.ts), shadcn/ui (src/components/ui)
```

Pour ajouter un champ à un ticket : table dans `packages/db/src/index.ts`, `pnpm db:generate`, puis suivre les erreurs de typage jusqu'au front.

## Références

- `GLOSSARY.md` : vocabulaire du domaine. Utilise ces termes dans le code et les échanges.
- `docs/adr/` : décisions d'architecture. Lis-les avant de remettre un choix en cause.

## Agent skills

### Issue tracker

Les issues vivent dans les GitHub Issues de `AntoineMaille/Jiro`, via la CLI `gh`. Voir `docs/agents/issue-tracker.md`.

### Triage labels

Les cinq labels par défaut (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). Voir `docs/agents/triage-labels.md`.

### Domain docs

Single-context : `GLOSSARY.md` et `docs/adr/` à la racine. Voir `docs/agents/domain.md`.

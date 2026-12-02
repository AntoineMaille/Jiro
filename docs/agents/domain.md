# Docs de domaine

Comment les skills d'ingénierie lisent la documentation de domaine de ce repo pendant l'exploration du code.

## À lire avant d'explorer

- **`GLOSSARY.md`** à la racine du repo.
- **`docs/adr/`** : lis les ADR qui touchent la zone dans laquelle tu vas travailler.

Si l'un de ces fichiers manque, **continue sans rien dire**. Ne signale pas son absence et ne propose pas de le créer d'avance. Le skill `/domain-modeling` (atteint via `/grill-with-docs` et `/improve-codebase-architecture`) les crée au fil de l'eau, quand des termes ou des décisions sont tranchés.

## Organisation des fichiers

Repo single-context : un seul glossaire et un seul dossier d'ADR pour tout le monorepo.

```
/
├── GLOSSARY.md
├── docs/adr/
│   └── 0001-drizzle-rc-node-sqlite-paquet-db-partage.md
├── apps/
└── packages/
```

## Utilise le vocabulaire du glossaire

Quand ta production nomme un concept du domaine (titre d'issue, proposition de refactor, hypothèse, nom de test), emploie le terme défini dans `GLOSSARY.md`. Ne glisse pas vers les synonymes que le glossaire classe en « À éviter » (par exemple « Ticket », pas « Issue » ni « tâche »).

Si le concept dont tu as besoin n'est pas encore dans le glossaire, c'est un signal : soit tu inventes un vocabulaire que le projet n'utilise pas (reconsidère), soit il y a un vrai manque (note-le pour `/domain-modeling`).

## Signale les conflits avec une ADR

Si ta production contredit une ADR existante, dis-le explicitement au lieu de passer outre en silence :

> _Contredit l'ADR-0001 (Drizzle RC + node:sqlite dans un paquet db partagé), mais mérite d'être rouvert parce que…_

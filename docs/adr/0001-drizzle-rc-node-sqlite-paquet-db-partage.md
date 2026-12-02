# Drizzle 1.0 (release candidate) sur `node:sqlite`, tables dans un paquet `@jiro/db` partagé avec le front

Jiro est un support de démos live, pas un produit : on veut une installation qui marche partout sans compilation native. On utilise donc Drizzle 1.0 (release candidate) avec le driver `node:sqlite` intégré à Node, plutôt que Drizzle 0.x stable avec `better-sqlite3`. La pré-version est acceptée en connaissance de cause : ne pas « corriger » vers la version stable.

Les tables Drizzle vivent dans `@jiro/db`, et `@jiro/schema` en dérive les schémas zod (`drizzle-orm/zod`) qui servent de contrat à l'API et au front. Le front dépend donc indirectement des définitions de tables. C'est voulu : un champ ajouté à la table se propage jusqu'au typage du front. Pour que ce soit sûr côté navigateur, le point d'entrée principal de `@jiro/db` n'exporte que les tables ; tout ce qui touche à `node:sqlite` (connexion, migrations) est isolé dans `@jiro/db/client`.

## Considered Options

- **`better-sqlite3` + Drizzle stable** : plus mature, mais module natif à compiler ou télécharger selon la plateforme.
- **Schémas zod écrits à la main** dans `@jiro/schema`, indépendants de Drizzle : contrat découplé du stockage, mais double saisie à chaque champ.

# @jiro/oxlint-config

Config oxlint partagée.

- `base.json` : TypeScript (schema, api)
- `react.json` : base + règles React (web)

Dans un paquet, ajouter `"@jiro/oxlint-config": "workspace:*"` en devDependency et créer un `.oxlintrc.json` :

```json
{ "extends": ["./node_modules/@jiro/oxlint-config/base.json"] }
```

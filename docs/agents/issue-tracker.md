# Issue tracker : GitHub

Les issues et les specs de ce repo vivent dans les GitHub Issues de `AntoineMaille/Jiro`. Utilise la CLI `gh` pour toutes les opérations.

## Conventions

- **Créer une issue** : `gh issue create --title "..." --body "..."`. Utilise un heredoc pour un corps sur plusieurs lignes.
- **Lire une issue** : `gh issue view <number> --json number,title,body,labels,comments`.
- **Lister les issues** : `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'`, avec les filtres `--label` et `--state` adaptés.
- **Rattacher une issue à un parent (sous-issue)** : `gh issue create --parent <parent> ...`, ou `gh issue edit <parent> --add-sub-issue <child>` après coup (`gh` 2.94+). Avec un `gh` plus ancien : `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<child-db-id>` (identifiant de base de données, comme dans **Blocage** ci-dessous). Sans sous-issues, mets `Part of #<parent>` en tête du corps de l'enfant.
- **Blocage** : les **dépendances natives** de GitHub, la représentation canonique et visible dans l'interface. Ajoute un lien avec `gh issue create --blocked-by <n>,<n> ...` ou `gh issue edit <child> --add-blocked-by <blocker>` (`gh` 2.94+). Avec un `gh` plus ancien : `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`, où `<blocker-db-id>` est l'**identifiant de base de données** numérique du bloqueur (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`, _pas_ le `#number` ni le `node_id`). Sans dépendances disponibles, mets une ligne `Blocked by: #<n>, #<n>` en tête du corps de l'enfant. Une issue est débloquée quand tous ses bloqueurs sont fermés.
- **Compter les bloqueurs ouverts** : `gh api repos/<owner>/<repo>/issues/<n> --jq .issue_dependencies_summary.blocked_by` (bloqueurs ouverts seulement ; 0 veut dire qu'on peut commencer). `gh issue view <n> --json blockedBy` liste aussi les bloqueurs fermés, donc filtre : `--jq '[.blockedBy.nodes[] | select(.state == "OPEN")] | length'`.
- **Commenter une issue** : `gh issue comment <number> --body "..."`
- **Ajouter / retirer des labels** : `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **Fermer** : poste l'explication avec `gh issue comment <number> --body "..."`, puis `gh issue close <number>`. Sur une issue déjà fermée, `gh issue close --comment` ignore le commentaire et renvoie quand même 0.

`gh` déduit le repo de `git remote -v` quand il tourne dans le clone.

Ne crée des issues que dans `AntoineMaille/Jiro`. Avant le premier `gh issue create` d'une session, vérifie la cible avec `gh repo view --json nameWithOwner`.

## Pull requests as a triage surface

**PRs as a request surface: no.** _(Passe à `yes` si ce repo traite les PR externes comme des demandes de fonctionnalité ; `/triage` lit ce drapeau.)_

Avec `yes`, les PR passent par les mêmes labels et états que les issues, avec les équivalents `gh pr` :

- **Lire une PR** : `gh pr view <number>`, puis `gh pr view <number> --comments` (hors TTY, `--comments` n'affiche que les commentaires, pas le corps), et `gh pr diff <number>` pour le diff.
- **Lister les PR externes à trier** : `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- **Commenter / labelliser / fermer** : `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

GitHub partage la même numérotation entre issues et PR, donc un `#42` seul peut désigner l'une ou l'autre : essaie `gh pr view 42`, puis `gh issue view 42`.

## When a skill says "publish to the issue tracker"

Crée une GitHub issue.

## When a skill says "fetch the relevant ticket"

Lis-la comme dans **Lire une issue** ci-dessus.

## Wayfinding operations

Utilisé par `/wayfinder`. La **carte** est une issue unique, dont les **issues enfants** sont les tickets.

- **Carte** : une issue unique labellisée `wayfinder:map`, qui contient les sections Notes / Decisions-so-far / Fog. `gh issue create --label wayfinder:map`.
- **Ticket enfant** : une issue rattachée à la carte comme sous-issue GitHub (voir **Rattacher une issue à un parent**). Sans sous-issues, ajoute l'enfant à une task list dans le corps de la carte et mets `Part of #<map>` en tête du corps de l'enfant. Labels : `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Une fois pris, le ticket est assigné au dev qui le mène.
- **Blocage** : voir **Blocage** dans Conventions.
- **Requête de frontière** : liste les sous-issues ouvertes de la carte sans assigné et sans bloqueur ouvert, dans l'ordre de la carte ; la première gagne. `gh api --paginate repos/{owner}/{repo}/issues/<map>/sub_issues --jq '.[] | select(.state == "open" and (.assignees | length) == 0 and .issue_dependencies_summary.blocked_by == 0) | "#\(.number) \(.title)"'`. Sans sous-issues, lis les enfants dans la task list de la carte et écarte ceux qui ont un assigné ou une issue ouverte dans leur ligne `Blocked by`.
- **Prendre un ticket** : `gh issue edit <n> --add-assignee @me`, première écriture de la session.
- **Résoudre** : `gh issue comment <n> --body "<answer>"`, puis `gh issue close <n>`, puis ajoute un pointeur de contexte (résumé + lien) à la section Decisions-so-far de la carte.

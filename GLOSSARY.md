# Jiro

Un gestionnaire de tickets minimal façon Jira, qui sert de support aux démos live d'une formation au développement avec des agents IA.

## Langage

**Ticket** :
Une unité de travail à suivre, identifiée par sa **Clé de ticket** et placée dans un **Statut**.
_À éviter_ : Issue, work item, tâche, story

**Clé de ticket** :
L'identifiant lisible d'un **Ticket**, formé du préfixe `JIR` et d'un numéro séquentiel (`JIR-42`). Une clé n'est jamais réattribuée, même après la suppression de son **Ticket**.
_À éviter_ : ID, numéro

**Statut** :
L'étape d'avancement d'un **Ticket** : `To Do`, `In Progress` ou `Done`. Un **Ticket** peut passer de n'importe quel **Statut** à n'importe quel autre.
_À éviter_ : État, colonne, étape

**Priorité** :
L'importance relative d'un **Ticket**, parmi `Highest`, `High`, `Medium`, `Low` et `Lowest`. Un nouveau **Ticket** est en `Medium`. Le champ s'appelle `priority` dans le code.
_À éviter_ : Importance, urgence, sévérité

**Tableau** :
La vue des **Tickets** répartis en une colonne par **Statut**.
_À éviter_ : Board, kanban

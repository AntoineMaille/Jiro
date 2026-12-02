import { tickets } from "./index";
import { createDb } from "./client";

const db = createDb();

await db.insert(tickets).values([
  { title: "Afficher le tableau des tickets", status: "done" },
  { title: "Créer un ticket depuis le tableau", status: "done" },
  { title: "Changer le statut d'un ticket", status: "done" },
  {
    title: "Éditer le titre et la description",
    description: "Depuis la vue de détail, ouverte au clic sur une carte.",
    status: "in_progress",
  },
  { title: "Rendre le tableau lisible sur mobile", status: "in_progress" },
  {
    title: "Ajouter une priorité aux tickets",
    description: "Basse, moyenne, haute. Visible sur la carte.",
  },
  { title: "Assigner un ticket à quelqu'un" },
  { title: "Commenter un ticket" },
  { title: "Rechercher un ticket par titre" },
  {
    title: "Déplacer les cartes par glisser-déposer",
    description: "Entre colonnes et à l'intérieur d'une colonne.",
  },
]);

console.log("10 tickets créés.");

// Point d'entrée sans dépendance à Node : importable depuis le navigateur.
// La connexion à la base vit dans `@jiro/db/client`.
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const ticketStatuses = ["todo", "in_progress", "done"] as const;
export type TicketStatus = (typeof ticketStatuses)[number];

// Du plus haut au plus bas : c'est aussi l'ordre d'affichage.
export const ticketPriorities = ["highest", "high", "medium", "low", "lowest"] as const;
export type TicketPriority = (typeof ticketPriorities)[number];
export const defaultTicketPriority: TicketPriority = "medium";

const now = () => new Date().toISOString();

export const tickets = sqliteTable("tickets", {
  number: integer("number").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status", { enum: ticketStatuses }).notNull().default("todo"),
  priority: text("priority", { enum: ticketPriorities }).notNull().default(defaultTicketPriority),
  createdAt: text("created_at").notNull().$defaultFn(now),
  updatedAt: text("updated_at").notNull().$defaultFn(now).$onUpdateFn(now),
});

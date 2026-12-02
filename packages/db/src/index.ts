// Point d'entrée sans dépendance à Node : importable depuis le navigateur.
// La connexion à la base vit dans `@jiro/db/client`.
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const ticketStatuses = ["todo", "in_progress", "done"] as const;
export type TicketStatus = (typeof ticketStatuses)[number];

const now = () => new Date().toISOString();

export const tickets = sqliteTable("tickets", {
  number: integer("number").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status", { enum: ticketStatuses }).notNull().default("todo"),
  createdAt: text("created_at").notNull().$defaultFn(now),
  updatedAt: text("updated_at").notNull().$defaultFn(now).$onUpdateFn(now),
});

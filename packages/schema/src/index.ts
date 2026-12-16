// Contrat partagé entre apps/web et apps/api, dérivé des tables de @jiro/db.
import { ticketPriorities, tickets, ticketStatuses } from "@jiro/db";
import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-orm/zod";
import { z } from "zod";

export { z };
export {
  defaultTicketPriority,
  ticketPriorities,
  ticketStatuses,
  type TicketPriority,
  type TicketStatus,
} from "@jiro/db";

export const ticketStatusSchema = z.enum(ticketStatuses);

export const ticketStatusLabels = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
} as const satisfies Record<z.infer<typeof ticketStatusSchema>, string>;

export const ticketPrioritySchema = z.enum(ticketPriorities);

export const ticketPriorityLabels = {
  highest: "Highest",
  high: "High",
  medium: "Medium",
  low: "Low",
  lowest: "Lowest",
} as const satisfies Record<z.infer<typeof ticketPrioritySchema>, string>;

// Clé de ticket : `JIR-42`. Calculée à partir du numéro, jamais stockée.
export function toTicketKey(number: number): string {
  return `JIR-${number}`;
}

/** Renvoie le numéro d'une clé valide, `null` sinon. */
export function parseTicketKey(key: string): number | null {
  const match = /^JIR-([1-9]\d*)$/.exec(key);
  return match ? Number(match[1]) : null;
}

const refinements = {
  title: (s: z.ZodString) => s.trim().min(1).max(200),
  description: (s: z.ZodString) => s.max(10_000),
};

export const ticketSchema = createSelectSchema(tickets)
  .omit({ number: true })
  .extend({ key: z.string() });
export type Ticket = z.infer<typeof ticketSchema>;

export const createTicketSchema = createInsertSchema(tickets, refinements).omit({
  number: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});
export type CreateTicket = z.infer<typeof createTicketSchema>;

export const updateTicketSchema = createUpdateSchema(tickets, refinements).omit({
  number: true,
  createdAt: true,
  updatedAt: true,
});
export type UpdateTicket = z.infer<typeof updateTicketSchema>;

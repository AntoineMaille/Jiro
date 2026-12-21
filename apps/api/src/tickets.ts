import { zValidator } from "@hono/zod-validator";
import { tickets } from "@jiro/db";
import type { Db } from "@jiro/db/client";
import {
  createTicketSchema,
  parseTicketKey,
  toTicketKey,
  updateTicketSchema,
  type Ticket,
} from "@jiro/schema";
import { asc, eq } from "drizzle-orm";
import { Hono } from "hono";

type TicketRow = typeof tickets.$inferSelect;

function toTicket({ number, ...rest }: TicketRow): Ticket {
  return { key: toTicketKey(number), ...rest };
}

/** Une description vide est une description absente. */
function normalizeDescription(description: string | null | undefined) {
  return description || null;
}

const notFound = { error: "Ticket not found" } as const;

export function ticketsRoutes(db: Db) {
  return new Hono()
    .get("/", async (c) => {
      const rows = await db.select().from(tickets).orderBy(asc(tickets.number));
      return c.json(rows.map(toTicket));
    })

    .post("/", zValidator("json", createTicketSchema), async (c) => {
      const input = c.req.valid("json");
      const [row] = await db
        .insert(tickets)
        .values({ ...input, description: normalizeDescription(input.description) })
        .returning();
      return c.json(toTicket(row!), 201);
    })

    .get("/:key", async (c) => {
      const number = parseTicketKey(c.req.param("key"));
      if (number === null) return c.json(notFound, 404);

      const [row] = await db.select().from(tickets).where(eq(tickets.number, number));
      if (!row) return c.json(notFound, 404);
      return c.json(toTicket(row), 200);
    })

    .patch("/:key", zValidator("json", updateTicketSchema), async (c) => {
      const number = parseTicketKey(c.req.param("key"));
      if (number === null) return c.json(notFound, 404);

      const input = c.req.valid("json");
      // Un champ absent de la requête reste inchangé ; seule une description fournie est normalisée.
      const changes =
        input.description === undefined
          ? input
          : { ...input, description: normalizeDescription(input.description) };
      const [row] = await db
        .update(tickets)
        .set(changes)
        .where(eq(tickets.number, number))
        .returning();
      if (!row) return c.json(notFound, 404);
      return c.json(toTicket(row), 200);
    })

    .delete("/:key", async (c) => {
      const number = parseTicketKey(c.req.param("key"));
      if (number === null) return c.json(notFound, 404);

      const [row] = await db
        .delete(tickets)
        .where(eq(tickets.number, number))
        .returning({ number: tickets.number });
      if (!row) return c.json(notFound, 404);
      return c.body(null, 204);
    });
}

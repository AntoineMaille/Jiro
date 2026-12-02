import type { Db } from "@jiro/db/client";
import { Hono } from "hono";
import { ticketsRoutes } from "./tickets";

export function createApp(db: Db) {
  return new Hono().basePath("/api").route("/tickets", ticketsRoutes(db));
}

/** Type de l'API, consommé par le client RPC `hc` du front. */
export type AppType = ReturnType<typeof createApp>;

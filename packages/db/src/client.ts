// Réservé à Node : ouvre la base SQLite et applique les migrations.
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { drizzle, type NodeSQLiteDatabase } from "drizzle-orm/node-sqlite";
import { migrate } from "drizzle-orm/node-sqlite/migrator";

export type Db = NodeSQLiteDatabase;

const migrationsFolder = fileURLToPath(new URL("../migrations", import.meta.url));

// Sur Vercel, seul /tmp est inscriptible : la base y est éphémère (une par instance,
// perdue au redémarrage). Suffisant pour une démo, pas pour garder des données.
export const defaultDbPath =
  process.env.DATABASE_PATH ??
  (process.env.VERCEL
    ? "/tmp/jiro.db"
    : fileURLToPath(new URL("../data/jiro.db", import.meta.url)));

/** Ouvre la base (`":memory:"` pour les tests) et la met à jour. */
export function createDb(path: string = defaultDbPath): Db {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = drizzle(path);
  migrate(db, { migrationsFolder });
  return db;
}

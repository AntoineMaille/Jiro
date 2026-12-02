// Réservé à Node : ouvre la base SQLite et applique les migrations.
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { drizzle, type NodeSQLiteDatabase } from "drizzle-orm/node-sqlite";
import { migrate } from "drizzle-orm/node-sqlite/migrator";

export type Db = NodeSQLiteDatabase;

const migrationsFolder = fileURLToPath(new URL("../migrations", import.meta.url));

export const defaultDbPath =
  process.env.DATABASE_PATH ?? fileURLToPath(new URL("../data/jiro.db", import.meta.url));

/** Ouvre la base (`":memory:"` pour les tests) et la met à jour. */
export function createDb(path: string = defaultDbPath): Db {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = drizzle(path);
  migrate(db, { migrationsFolder });
  return db;
}

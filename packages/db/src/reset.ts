import { rmSync } from "node:fs";
import { defaultDbPath } from "./client";

for (const suffix of ["", "-wal", "-shm"]) rmSync(defaultDbPath + suffix, { force: true });
console.log(`Base supprimée : ${defaultDbPath}`);

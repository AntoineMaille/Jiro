import { createDb } from "@jiro/db/client";
import { createApp } from "./app";

// Point d'entrée Vercel (service « api ») : l'app Hono en export par défaut.
// En local, `src/node.ts` la sert avec @hono/node-server.
export default createApp(createDb());

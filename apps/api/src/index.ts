import { serve } from "@hono/node-server";
import { createDb } from "@jiro/db/client";
import { createApp } from "./app";

const app = createApp(createDb());

const port = Number(process.env.PORT ?? 3000);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});

import { serve } from "bun";
import { routes } from "./server/routes";

const isDev = process.env.NODE_ENV === "development";

const server = serve({
  routes,
  development: isDev,
});

console.log(`Listening on ${server.url}`);

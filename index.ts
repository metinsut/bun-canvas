import { routes } from "./server/routes";

const server = Bun.serve({
  port: 3001,
  routes: routes,
  development: {
    hmr: true,
    console: true,
  },
});

console.log(`🎮 Oyun sunucusu çalışıyor: ${server.url}`);

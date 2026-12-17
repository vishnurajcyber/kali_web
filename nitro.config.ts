import { defineConfig } from "nitro";

// Enables scanning of ./server (middleware etc.) without touching vite.config.ts
export default defineConfig({
  serverDir: "./server",
});

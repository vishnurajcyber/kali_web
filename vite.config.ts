import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

// Render (and most Node hosts) set PORT at runtime; Vite's own dev/preview
// servers fall back to sensible local defaults.
const PORT = Number(process.env.PORT) || 5173;

export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: true,
    port: PORT,
  },
  preview: {
    host: true,
    port: PORT,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    // Only needed for `vite build` (and `vite preview` of that build) — a
    // plain Node server preset that runs on Render or any other Node host.
    // Set NITRO_PRESET in the host's env vars to target a different platform.
    ...(command === "build" || isPreview
      ? [nitro({ preset: process.env.NITRO_PRESET || "node-server" })]
      : []),
    viteReact(),
  ],
}));

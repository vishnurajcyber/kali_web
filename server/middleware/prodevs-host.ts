import { defineHandler } from "nitro";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

// Serves the ProDevs landing page when the request arrives on the
// prodev.kaliyugaa.in host. All other hosts fall through to the main app.
const HOSTS = new Set(["prodev.kaliyugaa.in", "prodevs.kaliyugaa.in"]);
let cached: string | undefined;

async function page() {
  if (cached) return cached;
  const candidates = [
    resolve(process.cwd(), ".output/public/prodevs/index.html"),
    resolve(process.cwd(), "public/prodevs/index.html"),
  ];
  for (const file of candidates) {
    try {
      cached = await readFile(file, "utf8");
      return cached;
    } catch {}
  }
  return undefined;
}

export default defineHandler(async (event) => {
  const host = (event.req.headers.get("host") || "").split(":")[0].toLowerCase();
  if (!HOSTS.has(host)) return;

  const path = new URL(event.req.url).pathname;
  if (path !== "/" && path !== "/index.html") return; // let /prodevs/* assets etc. pass

  const html = await page();
  if (!html) return;
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
  });
});

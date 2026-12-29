// Assembles ./pages-front/dist: the entry Worker, its routing file and a copy of
// the static files of the last OpenNext build, so Pages serves those directly.
// Run after `opennextjs-cloudflare build`.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const assets = join(root, ".open-next", "assets");
const dist = join(root, "pages-front", "dist");
const staticDirs = ["_next/static", "bio", "cv", "productos", "pruebas", "og", "creditos", "projects"];

if (!existsSync(assets)) {
  throw new Error("Run `npm run cf:build` first: .open-next/assets is missing");
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const dir of staticDirs) {
  if (existsSync(join(assets, dir))) {
    cpSync(join(assets, dir), join(dist, dir), { recursive: true });
  }
}
cpSync(join(root, "pages-front", "src", "_worker.js"), join(dist, "_worker.js"));
cpSync(join(root, "pages-front", "src", "_routes.json"), join(dist, "_routes.json"));
cpSync(join(root, "pages-front", "src", "_headers"), join(dist, "_headers"));
console.log(`pages-front/dist ready (${staticDirs.join(", ")})`);

// Static build config for GitHub Pages (separate from vite.config.ts, which Lovable uses).
// Build with:  npm run build:github   (BASE_PATH = "/<repo-name>/" for project pages, "/" for user pages)
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      server: { entry: "server" },
      router: { basepath: base.replace(/\/$/, "") },
      spa: { enabled: true, prerender: { outputPath: "/index.html", crawlLinks: true } },
      pages: [{ path: "/" }, { path: "/track" }, { path: "/trust" }, { path: "/request" }, { path: "/portals" }, { path: "/login" }, { path: "/app" }],
    }),
    viteReact(),
    tailwindcss(),
  ],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
});

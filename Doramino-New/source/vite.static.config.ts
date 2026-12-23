// Static build of the landing page for GitHub Pages (doramino.io).
// Separate from vite.config.ts, which builds the Cloudflare worker version.
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  root: "static",
  publicDir: "../public",
  plugins: [react()],
  build: {
    outDir: "../dist-static",
    emptyOutDir: true,
    // Two pages: the landing page (prerendered by scripts/build-static.mjs) and the plain HTML guide.
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("static/index.html", import.meta.url)),
        guide: fileURLToPath(new URL("static/guides/remove-deepfake-ads-talent-agencies/index.html", import.meta.url)),
      },
    },
  },
});

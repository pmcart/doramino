// Static build of the landing page for GitHub Pages (doramino.io).
// Separate from vite.config.ts, which builds the Cloudflare worker version.
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  root: "static",
  publicDir: "../public",
  plugins: [react()],
  build: {
    outDir: "../dist-static",
    emptyOutDir: true,
  },
});

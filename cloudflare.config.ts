import { defineConfig } from "cf/config";

// Preview Worker on Cloudflare Workers Static Assets (no DNS/domain changes).
// Static site: the files are copied into ./dist, then: cf deploy ./dist
export default defineConfig({
  worker: {
    name: "javier-garcia-lacend-preview",
    compatibilityDate: "2026-12-24",
    assets: { notFoundHandling: "404-page" },
  },
});

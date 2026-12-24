import { defineConfig } from "cf/config";

// Production Worker on Cloudflare Workers Static Assets (no DNS/domain changes).
// Static site: the files are copied into ./dist, then: cf deploy ./dist
export default defineConfig({
  worker: {
    name: "javier-garcia-lacend",
    compatibilityDate: "2026-12-24",
    assets: { notFoundHandling: "404-page" },
  },
});

import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://freesilicon.org",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  // Keep even small script bundles external for script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});

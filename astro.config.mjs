import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL;

// Set SITE_URL at build time (https://your-domain) so canonical, Open Graph,
// JSON-LD and the sitemap use the real origin. Without it, those absolute
// URLs are omitted rather than pointed at a placeholder domain.
export default defineConfig({
  site,
  integrations: site ? [sitemap()] : [],
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  image: {
    layout: "constrained",
  },
});

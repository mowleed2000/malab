import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const pages = process.env.GITHUB_PAGES === "true";
const site = pages ? "https://mowleed2000.github.io" : process.env.SITE_URL;

export default defineConfig({
  site,
  base: pages ? "/malab-restaurant" : "/",
  integrations: site ? [sitemap()] : [],
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  image: {
    layout: "constrained",
  },
});

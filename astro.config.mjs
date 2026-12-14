// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://binghamfamilyclinic.org",

  output: "static",

  redirects: {
    "/about/leadership": "/about/board",
    "/about/key-contributors": "/about/key-staff",
  },

  integrations: [sitemap()],
});

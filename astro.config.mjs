// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// The repository is published under /The13r0ken on GitHub Pages.
export default defineConfig({
  site: "https://the13r0ken.github.io",
  base: "/The13r0ken",
  integrations: [mdx(), sitemap()],
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),
});

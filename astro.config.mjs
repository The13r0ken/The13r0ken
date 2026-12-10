// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Build a fully static site for GitHub Pages at /The13r0ken/.
export default defineConfig({
  site: "https://the13r0ken.github.io",
  base: "/The13r0ken",
  output: "static",
  integrations: [mdx(), sitemap()],
});

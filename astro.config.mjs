// @ts-check
import { defineConfig } from "astro/config";

// SITE sets the deploy origin. It defaults to textorhq.com.
export default defineConfig({
  site: process.env.SITE ?? "https://textorhq.com",
  trailingSlash: "always",
  build: { assets: "assets" },
  // Project pages moved out of the blog in the 2026-12 redesign.
  redirects: { "/blog/projects/[id]": "/projects/[id]" },
});

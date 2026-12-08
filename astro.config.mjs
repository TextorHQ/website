// @ts-check
import { defineConfig } from "astro/config";

// SITE sets the deploy origin. It defaults to textorhq.com.
export default defineConfig({
  site: process.env.SITE ?? "https://textorhq.com",
  trailingSlash: "always",
  build: { assets: "assets" },
});

// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import preact from "@astrojs/preact";

export default defineConfig({
  site: "https://jonang.in",
  output: "static",
  trailingSlash: "never",
  redirects: {
    "/about-us": "/monastery",
    "/jonang-doctrine": "/doctrine",
    "/jonang-doctrine/beginners-introduction": "/introduction",
    "/telemetry": "/stats",
    "/intelligence": "/stats",
  },
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()],
  },
});

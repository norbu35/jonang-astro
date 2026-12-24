// @ts-check
import { execSync } from "node:child_process";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import preact from "@astrojs/preact";

function resolveRelease() {
  const envRelease = process.env.PUBLIC_RELEASE || process.env.COMMIT_REF || process.env.DEPLOY_ID;
  if (envRelease) return envRelease.slice(0, 7);
  try {
    return execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "dev";
  }
}

export default defineConfig({
  site: "https://jonang.in",
  output: "static",
  trailingSlash: "never",
  // Astro 7's default ("jsx") drops the space where a line break sits next to an
  // inline element, which ran words together throughout the prose ("theKalachakra").
  compressHTML: true,
  build: {
    format: "file",
  },
  redirects: {
    "/about-us": "/monastery",
    "/jonang-doctrine": "/doctrine",
    "/jonang-doctrine/beginners-introduction": "/introduction",
    "/stats": "/",
    "/telemetry": "/",
    "/intelligence": "/",
  },
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()],
    define: {
      "import.meta.env.PUBLIC_RELEASE": JSON.stringify(resolveRelease()),
    },
  },
});

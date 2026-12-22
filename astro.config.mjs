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

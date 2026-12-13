// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

/**
 * Adds /dev/[dataset] (src/dev/dataset-page.astro) only for `astro dev`, so the
 * stress-test page and its fixtures never reach a production build.
 * @type {import("astro").AstroIntegration}
 */
const devDatasets = {
  name: "dev-datasets",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command !== "dev") return;
      injectRoute({ pattern: "/dev/[dataset]", entrypoint: "./src/dev/dataset-page.astro", prerender: true });
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://magnusgranno.com",
  // The portfolio has one HTML page, so its CSS can ship in the first response.
  build: { inlineStylesheets: "always" },
  integrations: [devDatasets],
  vite: {
    plugins: [tailwindcss()],
  },
});

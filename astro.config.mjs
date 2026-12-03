// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import netlify from "@astrojs/netlify";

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
  integrations: [devDatasets],
  vite: {
    plugins: [tailwindcss()],
  },

  adapter: netlify(),
});

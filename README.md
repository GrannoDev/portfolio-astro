# Magnus Granno Portfolio

Astro and Tailwind CSS build this portfolio as a static site.

## Local Development

Use the Node.js version in `.nvmrc` and the pnpm version in `package.json`.

```sh
pnpm install
pnpm dev
```

## Production Notes

- Canonical production URL: `https://magnusgranno.com/`
- For Netlify, use `pnpm build` as the build command and `dist/` as the publish directory. Astro optimizes images during the build.
- `public/_headers` sets long cache lifetimes only for files with content hashes under `/_astro/`.
- Astro generates `/sitemap.xml` from `src/pages/sitemap.xml.ts`. The other SEO assets are `public/robots.txt` and `public/og-image.png`.
- Core metadata and structured data inputs live in `src/data/site.ts`

## Scripts

- `pnpm dev` starts the local Astro dev server
- `pnpm check` checks the Astro and TypeScript files
- `pnpm build` builds the production site
- `pnpm preview` previews the production build locally

import type {APIRoute} from 'astro';
import {siteConfig} from '../data/site';

export const GET: APIRoute = () => {
  const manifest = {
    name: siteConfig.name,
    start_url: '/',
    background_color: siteConfig.themeColor,
    theme_color: siteConfig.themeColor,
    icons: [192, 512].map((size) => ({
      src: `/icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'any maskable',
    })),
  };
  return new Response(JSON.stringify(manifest), {
    headers: {'Content-Type': 'application/manifest+json'},
  });
};

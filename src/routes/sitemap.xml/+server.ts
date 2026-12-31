import { siteConfig } from '#lib/config.js';
import { docsNav, examples } from '#lib/navigation.js';

export const prerender = true;

export function GET() {
  const paths = [
    '/',
    ...[...docsNav, examples].flatMap(({ items }) => items.map(({ href }) => href)),
  ];
  const urls = paths.map((path) => `<url><loc>${siteConfig.url}${path}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'content-type': 'application/xml' } },
  );
}

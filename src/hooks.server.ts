import type { Handle } from '@sveltejs/kit/hooks';

// Fonts are not preloaded by default. This one is on every page, above the fold.
export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    preload: (asset) =>
      asset.type !== 'font' || asset.filename.endsWith('/jost-latin-wght-normal.woff2'),
  });

import type { PageLoad } from './$types';

// The example that shows before anything is pointed at.
export const load: PageLoad = async () => ({
  Calendar: (await import('./calendar/demo.svelte')).default,
});

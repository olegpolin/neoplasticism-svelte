<script lang="ts">
  import './layout.css';
  import { ModeWatcher } from 'mode-watcher';
  import { page } from '$app/state';
  import favicon from '#lib/assets/favicon.svg';
  import SiteFooter from '#lib/components/site-footer.svelte';
  import SiteHeader from '#lib/components/site-header.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  // The pages of the docs start with a long list of links. It is skipped too.
  const start = $derived(/^\/docs(?!\/components$)/.test(page.route.id ?? '') ? 'page' : 'content');
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher defaultMode="light" />

{#if page.route.id?.startsWith('/view')}
  <!-- A block on its own, with its own landmarks. -->
  {@render children()}
{:else}
  <a
    href="#{start}"
    class="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:tone-primary focus:p-4 focus:text-sm"
  >
    Skip to content
  </a>

  <div class="mx-auto flex min-h-svh max-w-400 flex-col px-3 md:px-6 xl:px-10">
    <SiteHeader />
    <main id="content" class="flex flex-1 flex-col">
      {@render children()}
    </main>
    <SiteFooter />
  </div>
{/if}

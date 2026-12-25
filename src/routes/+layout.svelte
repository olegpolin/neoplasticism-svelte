<script lang="ts">
  import './layout.css';
  import { ModeWatcher } from 'mode-watcher';
  import { page } from '$app/state';
  import favicon from '#lib/assets/favicon.svg';
  import SiteFooter from '#lib/components/site-footer.svelte';
  import SiteHeader from '#lib/components/site-header.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />

{#if page.route.id?.startsWith('/view')}
  <!-- A block on its own, with its own landmarks. -->
  {@render children()}
{:else}
  <a
    href="#content"
    class="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:tone-primary focus:p-4 focus:text-sm"
  >
    Skip to content
  </a>

  <!-- The width of every page. Header, page and footer each draw their own sides and bottom line. -->
  <div class="mx-auto flex min-h-svh max-w-420 flex-col px-4 md:px-6 xl:px-10">
    <SiteHeader />
    <main id="content" class="flex flex-1 flex-col">
      {@render children()}
    </main>
    <SiteFooter />
  </div>
{/if}

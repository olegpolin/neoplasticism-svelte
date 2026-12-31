<script lang="ts">
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
  import { page } from '$app/state';
  import DocsNav from '#lib/components/docs-nav.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<!-- The lines are the background showing through the gaps. Each page places its own planes. -->
<div
  class="grid flex-1 grid-cols-1 gap-0.75 bg-border lg:grid-cols-[16rem_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] xl:grid-cols-[16rem_minmax(0,1fr)_17rem]"
>
  {#if page.url.pathname.startsWith('/docs/components/')}
    <Button
      variant="outline"
      size="cell"
      class="justify-start bg-tint text-lg lg:items-end lg:py-6"
      href="/docs/components"
    >
      <ArrowLeftIcon class="lg:mb-1" /> Components
    </Button>
  {:else}
    <div class="bg-tint max-lg:hidden"></div>
  {/if}
  <div class="bg-card max-lg:hidden lg:row-span-2 lg:row-start-2">
    <!-- The room below makes up for the header, so that the last links can scroll into view under it. -->
    <nav
      aria-label="Docs"
      class="sticky top-14.75 h-[calc(100svh-3.6875rem)] scrollbar-thin overflow-y-auto pb-124"
    >
      <DocsNav />
    </nav>
  </div>
  {@render children()}
</div>

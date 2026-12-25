<script lang="ts">
  import DocsNav from '#lib/components/docs-nav.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<div class="grid flex-1 gap-0.75 border-x-3 border-b-3 bg-border lg:grid-cols-3 xl:grid-cols-4">
  <div class="bg-card max-lg:hidden">
    <nav aria-label="Docs" class="sticky top-14.75 h-[calc(100svh-3.6875rem)] overflow-y-auto pb-6">
      <DocsNav />
    </nav>
  </div>
  <div class="grid grid-cols-1 gap-0.75 lg:col-span-2 xl:col-span-3 xl:grid-cols-subgrid">
    {@render children()}
  </div>
</div>

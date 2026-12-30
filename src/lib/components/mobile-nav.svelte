<script lang="ts">
  import MenuIcon from '@lucide/svelte/icons/menu';
  import XIcon from '@lucide/svelte/icons/x';
  import DocsNav from '#lib/components/docs-nav.svelte';
  import { mainNav } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  let { current }: { current?: (typeof mainNav)[number] } = $props();

  let open = $state(false);
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="outline"
        size="cell"
        class="w-12 flex-none justify-center px-0 sm:w-14 lg:hidden"
        aria-label="Menu"
      >
        {#if open}<XIcon />{:else}<MenuIcon />{/if}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <!-- Covers the page below the header and shares the line between them. -->
  <Popover.Content
    customAnchor="header"
    sideOffset={-3}
    preventScroll
    aria-label="Menu"
    class="block h-(--bits-popover-content-available-height) w-(--bits-popover-anchor-width) overflow-y-auto border-0 border-t-3 border-border bg-card p-0 pb-6 lg:hidden"
    onclick={(e) => {
      if ((e.target as Element).closest('a')) open = false;
    }}
  >
    <nav aria-label="Menu">
      {#each mainNav as item (item.href)}
        <Button
          variant="outline"
          size="cell"
          class="flex border-b-3 border-border text-lg aria-[current]:tone-accent"
          href={item.href}
          aria-current={item === current ? 'true' : undefined}
        >
          {item.title}
        </Button>
      {/each}
      <DocsNav />
    </nav>
  </Popover.Content>
</Popover.Root>

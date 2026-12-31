<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import { Button } from '#lib/components/ui/button/index.js';
  import { CopyButton } from '#lib/components/ui/code-block/index.js';

  // Replaces every markdown code block. A block marked `run` also passes itself as `module`.
  let {
    code,
    title,
    module,
    children,
  }: { code: string; title?: string; module?: { default: Component }; children: Snippet } =
    $props();

  const Demo = $derived(module?.default);
  let expanded = $state(false);
</script>

{#snippet source()}
  <div class="flex">
    <div class="min-w-0 flex-1">
      {#if title}
        <p class="px-6 pt-4 font-mono text-xs text-muted-foreground">{title}</p>
      {/if}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div
        tabindex="0"
        class="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-6"
      >
        {@render children()}
      </div>
    </div>
    <CopyButton value={code} class="m-3" />
  </div>
{/snippet}

{#if Demo}
  <div data-slot="component-preview" class="cell flex flex-col gap-0.75 bg-border">
    <div class="flex min-h-72 items-center justify-center bg-background p-4 sm:p-10">
      <Demo />
    </div>
    <Button
      variant="outline"
      size="cell"
      class="flex-none"
      aria-expanded={expanded}
      onclick={() => (expanded = !expanded)}
    >
      View code
      {#if expanded}<MinusIcon />{:else}<PlusIcon />{/if}
    </Button>
    {#if expanded}<div class="bg-card">{@render source()}</div>{/if}
  </div>
{:else}
  <div data-slot="code-block" class="cell bg-tint">{@render source()}</div>
{/if}

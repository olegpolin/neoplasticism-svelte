<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import CopyButton from '#lib/components/copy-button.svelte';
  import { Button } from '#lib/components/ui/button/index.js';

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

{#if Demo}
  <div data-slot="component-preview" class="cell">
    <div class="flex min-h-72 items-center justify-center bg-background p-6 sm:p-10">
      <Demo />
    </div>
    <div class="flex flex-col gap-0.75 border-t-3 bg-border">
      <div class="flex gap-0.75">
        <Button
          variant="outline"
          size="cell"
          aria-expanded={expanded}
          onclick={() => (expanded = !expanded)}
        >
          View code
          {#if expanded}<MinusIcon />{:else}<PlusIcon />{/if}
        </Button>
        <CopyButton text={code} />
      </div>
      {#if expanded}{@render children()}{/if}
    </div>
  </div>
{:else}
  <figure data-slot="code-block" class="cell">
    {#if title}
      <figcaption class="border-b-3 px-6 py-3 font-mono text-xs">{title}</figcaption>
    {/if}
    <div class="flex gap-0.75 bg-border">
      {@render children()}
      <CopyButton text={code} />
    </div>
  </figure>
{/if}

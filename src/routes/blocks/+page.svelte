<script lang="ts">
  import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
  import Seo from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import type { PageProps } from './$types';
  import Block from './block.svelte';

  let { data }: PageProps = $props();

  const description = 'Whole pages composed of cells. Add one to your project and change it.';
</script>

<Seo title="Blocks" {description} />

<div class="grid flex-1 gap-0.75 border-x-3 border-b-3 bg-border">
  <div class="grid grid-cols-[4rem_1fr] gap-0.75 lg:grid-cols-4 lg:grid-rows-[1fr_auto]">
    <h1
      class="col-span-2 bg-card p-6 text-6xl/none font-medium tracking-tighter sm:text-8xl/none xl:text-[7.25rem]/none"
    >
      Blocks
    </h1>
    <div class="tone-primary max-lg:hidden"></div>
    <nav
      aria-label="Blocks"
      class="col-span-2 grid grid-cols-2 gap-0.75 max-lg:order-last lg:col-span-1 lg:row-span-2 lg:grid-cols-1"
    >
      {#each data.blocks as { name, title } (name)}
        <Button variant="outline" size="cell" href="#{name}">{title} <ArrowDownIcon /></Button>
      {/each}
    </nav>
    <div class="tone-destructive"></div>
    <p class="bg-card p-6 text-lg/7 text-balance lg:col-span-2">{description}</p>
  </div>
  {#each data.blocks as block (block.name)}
    <div class="h-16 bg-background"></div>
    <Block {...block} />
  {/each}
</div>

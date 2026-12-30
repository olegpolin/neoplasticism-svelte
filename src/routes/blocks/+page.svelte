<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import Seo from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import type { PageProps } from './$types';
  import Block from './block.svelte';

  let { data }: PageProps = $props();

  const description = 'Whole pages to start from. Add one to your project and change it.';
</script>

<Seo title="Blocks" {description} />

<div
  class="grid gap-0.75 bg-border lg:grid-cols-[minmax(0,1fr)_27%_11.5%] lg:grid-rows-[15rem_auto]"
>
  <h1
    class="flex items-end bg-card p-6 pt-20 text-[4rem]/none font-medium tracking-tighter sm:text-8xl/none lg:p-8 xl:text-9xl/[0.9]"
  >
    Blocks
  </h1>
  <p class="flex items-end tone-primary p-6 text-xl/8 text-pretty lg:col-span-2 lg:p-8">
    {description}
  </p>
  <nav aria-label="Blocks" class="flex flex-wrap items-center gap-x-6 bg-tint px-6 py-2 lg:px-8">
    {#each data.blocks as { name, title } (name)}
      <a
        href="#{name}"
        class="flex min-h-10 items-center underline-offset-4 hover:underline hover:decoration-2"
      >
        {title}
      </a>
    {/each}
  </nav>
  <div class="bg-card max-lg:hidden"></div>
  <!-- The shortest line is the heaviest. -->
  <Button
    size="cell"
    class="border-l-6 border-border bg-accent px-4 text-lg text-accent-foreground max-lg:hidden"
    href="/charts"
  >
    Charts <ArrowRightIcon class="size-5" />
  </Button>
</div>

<div class="flex flex-col gap-16 py-12 lg:py-16">
  {#each data.blocks as block (block.name)}
    <Block {...block} />
  {/each}
</div>

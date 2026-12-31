<script lang="ts">
  import type { Component } from 'svelte';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import InstallCommand from '#lib/components/install-command.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { loadSource } from '#lib/source.js';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const description =
    'Flat planes, straight lines and square bars. Copy a chart and put your own data in it.';

  const components = import.meta.glob<Component>('/src/lib/registry/charts/*.svelte', {
    import: 'default',
    eager: true,
  });

  const links = [
    { title: 'How to use them', href: '/docs/components/chart' },
    { title: 'Change the colors', href: '/docs/theming' },
  ];

  const wide = ['chart-area', 'chart-bar-stacked'];
</script>

<Seo title="Charts" {description} />

<div
  class="grid gap-0.75 bg-border lg:grid-cols-[minmax(0,1fr)_27%_11.5%] lg:grid-rows-[15rem_auto]"
>
  <h1
    class="flex items-end bg-card p-6 pt-20 text-[4rem]/none font-medium tracking-tighter sm:text-8xl/none lg:p-8 xl:text-9xl/[0.9]"
  >
    Charts
  </h1>
  <p class="flex items-end tone-accent p-6 text-xl/8 text-pretty lg:col-span-2 lg:p-8">
    {description}
  </p>
  <div class="flex flex-wrap items-center gap-x-6 bg-tint px-6 py-2 lg:px-8">
    {#each links as { title, href } (href)}
      <a
        {href}
        class="flex min-h-10 items-center gap-2 underline-offset-4 hover:underline hover:decoration-2"
      >
        {title}
        <ArrowRightIcon class="size-4" />
      </a>
    {/each}
  </div>
  <div class="bg-card max-lg:hidden"></div>
  <!-- The shortest line is the heaviest. -->
  <Button size="cell" class="border-l-6 border-border px-4 text-lg max-lg:hidden" href="/blocks">
    Blocks <ArrowRightIcon class="size-5" />
  </Button>
</div>

<div class="grid grid-cols-1 gap-x-8 gap-y-12 py-12 md:grid-cols-2 lg:py-16">
  {#each data.charts as { name, title, description, path } (name)}
    {const Chart = $derived(components[`/${path}`])}
    <section class={['flex min-w-0 flex-col', wide.includes(name) && 'md:col-span-2']}>
      <h2 class="sr-only">{title}</h2>
      <div class="grid grow"><Chart /></div>
      <Dialog.Root>
        <Dialog.Trigger>
          {#snippet child({ props })}
            <!-- Shares the last line of the card. -->
            <Button
              {...props}
              variant="outline"
              size="cell"
              class="flex-none border-3 border-t-0 border-border"
            >
              {title}
              <span class="flex items-center gap-2 font-normal">Get the code <PlusIcon /></span>
            </Button>
          {/snippet}
        </Dialog.Trigger>
        <!-- The lines of the parts in it take the color of the lines of the dialog. -->
        <Dialog.Content class="gap-0.75 bg-border p-0 [--border:var(--input)] sm:max-w-3xl">
          <Dialog.Header class="m-0 border-0 bg-card">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Description>{description}</Dialog.Description>
          </Dialog.Header>
          <InstallCommand {name} />
          {#await loadSource(path)}
            <!-- Keeps the dialog from growing once the code is there. -->
            <div class="h-svh bg-card"></div>
          {:then { code, lines }}
            <CodeBlock.Root class="border-0">
              <CodeBlock.Actions><CodeBlock.CopyButton value={code} /></CodeBlock.Actions>
              <CodeBlock.Content class="[tab-size:2]">
                {#each lines as line, i (i)}
                  <CodeBlock.Line code={line} />
                {/each}
              </CodeBlock.Content>
            </CodeBlock.Root>
          {/await}
        </Dialog.Content>
      </Dialog.Root>
    </section>
  {/each}
</div>

<script lang="ts">
  import type { Component } from 'svelte';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import CopyButton from '#lib/components/copy-button.svelte';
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

  // Every other chart takes one column.
  const widths: Record<string, string> = {
    'chart-area': 'md:col-span-2',
    'chart-line': 'md:col-span-2',
    'chart-heatmap': 'md:col-span-2',
    'chart-bar-stacked': 'md:col-span-2 xl:col-span-3',
  };

  const colors = [
    { name: 'chart-1', class: 'bg-chart-1' },
    { name: 'chart-2', class: 'bg-chart-2' },
    { name: 'chart-3', class: 'bg-chart-3' },
    { name: 'chart-4', class: 'bg-chart-4' },
    { name: 'chart-5', class: 'bg-chart-5' },
  ];
</script>

<Seo title="Charts" {description} />

<div class="grid flex-1 gap-0.75 border-x-3 border-b-3 bg-border md:grid-cols-2 xl:grid-cols-4">
  <header
    class="grid grid-cols-[1fr_2fr] grid-rows-[1fr_auto_auto] gap-0.75 sm:grid-cols-2 md:col-span-2"
  >
    <h1
      class="col-span-2 flex items-end bg-card p-6 text-7xl/none font-medium tracking-tighter sm:text-8xl/none"
    >
      Charts
    </h1>
    <div class="tone-destructive"></div>
    <p class="bg-card p-6 text-lg/7 text-pretty">{description}</p>
    <Button size="cell" href="/docs/components/chart" class="col-span-2">
      Read the docs <ArrowRightIcon />
    </Button>
  </header>

  {#each data.charts as { name, title, description, path } (name)}
    {const Chart = $derived(components[`/${path}`])}
    <section
      aria-label={title}
      class={[
        'flex min-w-0 flex-col gap-0.75 *:data-[slot=card]:grow *:data-[slot=card]:border-0',
        widths[name],
      ]}
    >
      <Chart />
      <Dialog.Root>
        <Dialog.Trigger>
          {#snippet child({ props })}
            <Button {...props} variant="outline" size="cell" class="flex-none">
              <span>Get the code <span class="sr-only">of {title}</span></span>
              <PlusIcon />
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
            <div class="flex min-w-0 gap-0.75">
              <CodeBlock.Root class="border-0">
                <CodeBlock.Content class="[tab-size:2]">
                  {#each lines as line, i (i)}
                    <CodeBlock.Line code={line} />
                  {/each}
                </CodeBlock.Content>
              </CodeBlock.Root>
              <CopyButton text={code} />
            </div>
          {/await}
        </Dialog.Content>
      </Dialog.Root>
    </section>
  {/each}

  <section aria-labelledby="colors" class="flex flex-col gap-0.75 md:col-span-2 xl:col-span-1">
    <div class="bg-card p-6">
      <h2 id="colors" class="text-lg/6 font-medium">Colors</h2>
      <p class="mt-1 text-sm text-muted-foreground">Change five variables, change every chart.</p>
    </div>
    <ul class="grid grow auto-rows-fr gap-0.75">
      {#each colors as color (color.name)}
        <li class="grid min-h-14 grid-cols-[1fr_2fr] gap-0.75 md:max-xl:grid-cols-2">
          <span class={color.class}></span>
          <span class="flex items-center bg-card px-6 font-mono text-xs">--{color.name}</span>
        </li>
      {/each}
    </ul>
    <Button variant="outline" size="cell" class="flex-none" href="/docs/theming">
      Theming <ArrowRightIcon />
    </Button>
  </section>
</div>

<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import InstallCommand from '#lib/components/install-command.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { loadSource } from '#lib/source.js';

  let {
    name,
    title,
    description,
    files,
  }: { name: string; title: string; description: string; files: string[] } = $props();

  const widths = { Desktop: '100%', Tablet: '768px', Phone: '375px' };
  let viewport = $state<keyof typeof widths>('Desktop');
  let expanded = $state(false);
</script>

<section aria-labelledby={name} class="grid grid-cols-1 gap-0.75 lg:grid-cols-2">
  <div class="bg-card p-6">
    <h2 id={name} class="scroll-mt-4 text-4xl font-medium tracking-tight">{title}</h2>
    <p class="mt-2 max-w-md text-lg/6 text-pretty">{description}</p>
  </div>
  <div class="flex min-w-0 flex-col gap-0.75">
    <div class="grid gap-0.75 lg:grid-cols-2">
      <ToggleGroup.Root
        type="single"
        bind:value={() => viewport, (value) => (viewport = value || viewport)}
        spacing={0.75}
        aria-label="Width of the preview"
        class="w-full max-lg:hidden"
      >
        {#each Object.keys(widths) as value (value)}
          <ToggleGroup.Item
            {value}
            class="h-14 flex-1 border-0 bg-card hover:bg-muted focus-visible:-outline-offset-6 focus-visible:outline-current"
          >
            {value}
          </ToggleGroup.Item>
        {/each}
      </ToggleGroup.Root>
      <Button variant="outline" size="cell" href="/view/{name}" target="_blank">
        Open full screen <ArrowUpRightIcon />
      </Button>
    </div>
    <InstallCommand {name} />
  </div>
  <div class="flex gap-0.75 lg:col-span-2">
    <iframe
      src="/view/{name}"
      title="{title} preview"
      loading="lazy"
      class="h-225 max-w-full bg-background"
      style:width={widths[viewport]}
    ></iframe>
    {#if viewport !== 'Desktop'}
      <div class="flex-1 bg-background"></div>
    {/if}
  </div>
  <Button
    variant="outline"
    size="cell"
    class="lg:col-span-2"
    aria-expanded={expanded}
    onclick={() => (expanded = !expanded)}
  >
    View code
    {#if expanded}<MinusIcon />{:else}<PlusIcon />{/if}
  </Button>
  {#if expanded}
    {#each files as path (path)}
      {#await loadSource(path) then { code, lines }}
        <CodeBlock.Root class="border-0 lg:col-span-2">
          <CodeBlock.Header>
            <CodeBlock.Title>{path.split('/').slice(-2).join('/')}</CodeBlock.Title>
            <CodeBlock.Actions><CodeBlock.CopyButton value={code} /></CodeBlock.Actions>
          </CodeBlock.Header>
          <CodeBlock.Content class="max-h-120">
            {#each lines as line, i (i)}
              <CodeBlock.Line code={line} />
            {/each}
          </CodeBlock.Content>
        </CodeBlock.Root>
      {/await}
    {/each}
  {/if}
</section>

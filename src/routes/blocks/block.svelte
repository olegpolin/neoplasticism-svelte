<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import MonitorIcon from '@lucide/svelte/icons/monitor';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import SmartphoneIcon from '@lucide/svelte/icons/smartphone';
  import TabletIcon from '@lucide/svelte/icons/tablet';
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

  const viewports = [
    { width: '100%', label: 'Desktop', Icon: MonitorIcon },
    { width: '768px', label: 'Tablet', Icon: TabletIcon },
    { width: '375px', label: 'Phone', Icon: SmartphoneIcon },
  ];
  let width = $state('100%');
  let expanded = $state(false);
</script>

<section aria-labelledby={name} class="grid grid-cols-1 gap-0.75 border-3 bg-border">
  <div class="grid gap-0.75 lg:grid-cols-[minmax(0,1fr)_calc(17rem-3px)]">
    <div class="bg-card p-6">
      <h2 id={name} class="scroll-mt-12 text-3xl font-medium tracking-tight">{title}</h2>
      <p class="mt-1 text-lg/7 text-pretty">{description}</p>
    </div>
    <div class="flex flex-col gap-0.75">
      <ToggleGroup.Root
        type="single"
        bind:value={() => width, (value) => (width = value || width)}
        spacing={0.75}
        aria-label="Width of the preview"
        class="w-full flex-1 max-lg:hidden"
      >
        {#each viewports as { width, label, Icon } (width)}
          <ToggleGroup.Item
            value={width}
            aria-label={label}
            title={label}
            class="h-full min-h-14 flex-1 border-0 bg-card hover:bg-muted focus-visible:-outline-offset-6 focus-visible:outline-current"
          >
            <Icon />
          </ToggleGroup.Item>
        {/each}
      </ToggleGroup.Root>
      <Button variant="outline" size="cell" href="/view/{name}" target="_blank">
        <span>Open full screen <span class="sr-only">{title}</span></span>
        <ArrowUpRightIcon />
      </Button>
    </div>
  </div>
  <InstallCommand {name} />
  <div class="flex gap-0.75">
    <iframe
      src="/view/{name}"
      title="{title} preview"
      loading="lazy"
      class="h-225 max-w-full bg-background"
      style:width
    ></iframe>
    {#if width !== '100%'}
      <div class="flex-1 bg-tint"></div>
    {/if}
  </div>
  <Button
    variant="outline"
    size="cell"
    aria-expanded={expanded}
    onclick={() => (expanded = !expanded)}
  >
    <span>View code <span class="sr-only">of {title}</span></span>
    {#if expanded}<MinusIcon />{:else}<PlusIcon />{/if}
  </Button>
  {#if expanded}
    {#each files as path (path)}
      {#await loadSource(path) then { code, lines }}
        <CodeBlock.Root class="border-0">
          <CodeBlock.Header>
            <CodeBlock.Title>{path.split('/').slice(-2).join('/')}</CodeBlock.Title>
            <CodeBlock.Actions><CodeBlock.CopyButton value={code} /></CodeBlock.Actions>
          </CodeBlock.Header>
          <CodeBlock.Content class="max-h-120 [tab-size:2]">
            {#each lines as line, i (i)}
              <CodeBlock.Line code={line} />
            {/each}
          </CodeBlock.Content>
        </CodeBlock.Root>
      {/await}
    {/each}
  {/if}
</section>

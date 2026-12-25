<script lang="ts" module>
  const runners = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bun x' };

  // Shared, so the choice is kept while navigating.
  let packageManager = $state('npm');
</script>

<script lang="ts">
  import CopyButton from '#lib/components/copy-button.svelte';
  import { siteConfig } from '#lib/config.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  let { name }: { name: string } = $props();

  const url = $derived(`${siteConfig.url}/r/${name}.json`);
</script>

<Tabs.Root
  bind:value={packageManager}
  data-slot="install-command"
  class="cell flex flex-col gap-0.75 bg-border"
>
  <Tabs.List class="grid grid-cols-4 gap-0.75 self-stretch border-0 bg-border *:h-14">
    {#each Object.keys(runners) as manager (manager)}
      <Tabs.Trigger value={manager}>
        {manager}
      </Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each Object.entries(runners) as [manager, runner] (manager)}
    {const command = $derived(`${runner} shadcn-svelte@latest add`)}
    <Tabs.Content value={manager} class="flex gap-0.75">
      <!-- The URL moves to its own line before it breaks. -->
      <pre
        class="min-w-0 flex-1 bg-card px-6 py-4 font-mono text-xs/6 wrap-anywhere whitespace-pre-wrap">{command} <span
          class="inline-block">{url}</span
        ></pre>
      <CopyButton text="{command} {url}" />
    </Tabs.Content>
  {/each}
</Tabs.Root>

<script lang="ts" module>
  const runners = { npm: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bun x' };

  // Shared, so the choice is kept while navigating.
  let packageManager = $state<keyof typeof runners>('npm');
</script>

<script lang="ts">
  import { siteConfig } from '#lib/config.js';
  import { CopyButton } from '#lib/components/ui/code-block/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  let { name }: { name: string } = $props();

  const command = $derived(`${runners[packageManager]} shadcn-svelte@latest add`);
  const url = $derived(`${siteConfig.url}/r/${name}.json`);
</script>

<div class="cell flex bg-card">
  <Tabs.Root bind:value={packageManager} class="min-w-0 flex-1 gap-0">
    <Tabs.List variant="line" aria-label="Package manager" class="px-6 pt-1.5">
      {#each Object.keys(runners) as manager (manager)}
        <Tabs.Trigger value={manager}>{manager}</Tabs.Trigger>
      {/each}
    </Tabs.List>
    <Tabs.Content value={packageManager}>
      <!-- The URL moves to its own line before it breaks, and then breaks before the name. -->
      <pre class="px-6 py-4 font-mono text-xs/6 wrap-anywhere whitespace-pre-wrap">{command} <span
          class="inline-block">{siteConfig.url}/r/<wbr />{name}.json</span
        ></pre>
      {#if name !== 'neoplasticism'}
        <p class="px-6 pb-4 text-sm text-muted-foreground">
          Needs
          <a
            href="/docs/installation#add-the-theme"
            class="underline underline-offset-4 hover:text-foreground"
          >
            the theme
          </a>.
        </p>
      {/if}
    </Tabs.Content>
  </Tabs.Root>
  <CopyButton
    value="{command} {url}"
    aria-label="Copy command"
    variant="default"
    size="cell"
    class="w-12 flex-none justify-center border-s-3 border-border px-0 sm:w-14"
  />
</div>

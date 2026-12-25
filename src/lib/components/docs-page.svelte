<script lang="ts" module>
  export { default as pre } from './code-block.svelte';
  export { default as table } from './docs-table.svelte';
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { PluginData } from 'mdsvex';
  import { page } from '$app/state';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import DocsToc from '#lib/components/docs-toc.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { siteConfig } from '#lib/config.js';
  import { docsNav } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';

  // Wraps every markdown page. The frontmatter is passed as props.
  let {
    title,
    description,
    doc,
    api,
    plugin_data,
    children,
  }: {
    title: string;
    description: string;
    doc?: string;
    api?: string;
    plugin_data?: PluginData;
    children: Snippet;
  } = $props();

  const pages = docsNav.flatMap((group) => group.items);
  const path = $derived(page.url.pathname);
  const next = $derived(pages[pages.findIndex(({ href }) => href === path) + 1]);
  const isGuide = $derived(!path.startsWith('/docs/components'));
  // These pages are recipes made of other components.
  const component = $derived(
    path.match(/^\/docs\/components\/(?!combobox|data-table|date-picker|typography)(.+)/)?.[1],
  );
  const headings = $derived(plugin_data?.toc?.headings ?? []);
  const links = $derived([
    { title: 'Docs', href: doc },
    { title: 'API reference', href: api },
    {
      title: 'Source',
      href: component && `${siteConfig.github}/tree/main/src/lib/registry/ui/${component}`,
    },
    { title: 'Edit this page', href: `${siteConfig.github}/edit/main/src/routes${path}/+page.md` },
  ]);
</script>

<Seo {title} {description} />

<article class="flex min-w-0 flex-col gap-0.75 xl:col-span-2">
  <header class={['p-6', isGuide ? 'tone-primary' : 'tone-destructive']}>
    <h1 class="text-4xl font-medium">{title}</h1>
    <p class="mt-2 max-w-xl text-lg/6 text-pretty">{description}</p>
  </header>
  <div class="typeset flex-1 bg-card">
    {@render children()}
  </div>
</article>
<aside class="bg-card">
  <div
    class="flex flex-col gap-0.75 bg-border xl:sticky xl:top-14.75 xl:h-[calc(100svh-3.6875rem)]"
  >
    <DocsToc {headings} />
    {#each links as { title, href } (title)}
      {#if href}
        <Button variant="outline" size="cell" class="flex-none" {href} target="_blank">
          {title}
          <ArrowUpRightIcon />
        </Button>
      {/if}
    {/each}
    {#if next}
      <Button
        variant={isGuide ? 'destructive' : 'default'}
        size="cell"
        class="h-40 min-h-28 flex-initial flex-col items-start p-6"
        href={next.href}
      >
        Next
        <span class="flex w-full items-center justify-between text-2xl">
          {next.title}
          <ArrowRightIcon />
        </span>
      </Button>
    {/if}
  </div>
</aside>

<script lang="ts" module>
  export { default as pre } from './code-block.svelte';
  export { default as table } from './docs-table.svelte';
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { PluginData } from 'mdsvex';
  import { page } from '$app/state';
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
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
  const index = $derived(pages.findIndex(({ href }) => href === path));
  const previous = $derived(pages[index - 1]);
  const next = $derived(pages[index + 1]);
  const isGuide = $derived(!path.startsWith('/docs/components'));
  // These pages are recipes made of other components.
  const component = $derived(
    path.match(/^\/docs\/components\/(?!combobox|data-table|date-picker|typography)(.+)/)?.[1],
  );
  const headings = $derived(plugin_data?.toc?.headings ?? []);
  const links = $derived([
    { title: 'Library docs', href: doc },
    { title: 'API reference', href: api },
    {
      title: 'Source',
      href: component && `${siteConfig.github}/tree/main/src/lib/registry/ui/${component}`,
    },
  ]);
  const edit = $derived(`${siteConfig.github}/edit/main/src/routes${path}/+page.md`);
</script>

<Seo {title} {description} />

{#snippet link(title: string, href: string)}
  <a
    {href}
    target="_blank"
    class="flex min-h-8 w-fit items-center gap-1.5 underline-offset-4 hover:underline hover:decoration-2"
  >
    {title}
    <ArrowUpRightIcon class="size-4" />
  </a>
{/snippet}

<header
  id="page"
  class={[
    'flex flex-col justify-end px-6 pt-14 pb-8 lg:col-start-2 lg:row-start-1 lg:min-h-72 lg:px-10',
    isGuide ? 'tone-primary' : 'tone-destructive',
  ]}
>
  <h1 class="text-5xl/none font-medium tracking-tighter text-balance sm:text-8xl/[0.9]">{title}</h1>
  <p class="mt-5 max-w-2xl text-xl/7 text-pretty">{description}</p>
</header>
<div class="flex flex-col lg:col-start-2 xl:col-start-3 xl:row-start-1">
  <ul
    class="flex flex-1 flex-wrap gap-x-6 bg-background px-6 py-3 lg:px-10 xl:flex-col xl:justify-end xl:px-6 xl:py-5"
  >
    {#each links as { title, href } (title)}
      {#if href}<li>{@render link(title, href)}</li>{/if}
    {/each}
    <li class="xl:hidden">{@render link('Edit this page', edit)}</li>
  </ul>
  <!-- The shortest line is the heaviest. -->
  <div class="flex h-16 items-center border-t-9 tone-accent px-6 max-xl:hidden">
    {@render link('Edit this page', edit)}
  </div>
</div>
<article class="flex min-w-0 flex-col gap-0.75 lg:col-start-2 xl:row-span-2 xl:row-start-2">
  <div class="typeset flex-1 bg-card">
    {@render children()}
  </div>
  <nav aria-label="Previous and next page" class="grid gap-0.75 sm:grid-cols-2">
    {#if previous}
      <Button
        variant="outline"
        size="cell"
        class="h-32 flex-col items-start p-6 text-2xl lg:px-10"
        href={previous.href}
      >
        <span class="flex items-center gap-2 text-sm"><ArrowLeftIcon /> Previous</span>
        {previous.title}
      </Button>
    {:else}
      <div class="bg-card max-sm:hidden"></div>
    {/if}
    {#if next}
      <Button
        size="cell"
        class="h-32 flex-col items-stretch p-6 text-2xl lg:px-10"
        href={next.href}
      >
        <span class="flex items-center justify-between text-sm">Next <ArrowRightIcon /></span>
        {next.title}
      </Button>
    {:else}
      <div class="bg-tint max-sm:hidden"></div>
    {/if}
  </nav>
</article>
<aside class="bg-card max-xl:hidden xl:col-start-3 xl:row-span-2 xl:row-start-2">
  <DocsToc {headings} />
</aside>

<script lang="ts">
  import type { TocHeading } from '@mdsvex/plugin-toc';

  let { headings }: { headings: TocHeading[] } = $props();

  let scrollY = $state(0);

  // The last heading above or in the top fifth of the window, or the last one at the end of the page.
  const active = $derived(
    scrollY > 0
      ? headings.findLast(
          ({ id }) =>
            document.getElementById(id)!.getBoundingClientRect().top < innerHeight / 5 ||
            scrollY + innerHeight >= document.documentElement.scrollHeight - 1,
        )
      : headings[0],
  );
</script>

<svelte:window bind:scrollY />

<nav aria-label="On this page" class="hidden min-h-0 flex-1 overflow-y-auto bg-card py-6 xl:block">
  {#if headings.length}
    <p class="mb-2 px-6 text-lg/6 font-medium">On this page</p>
    {#each headings as heading (heading.id)}
      <a
        href="#{heading.id}"
        aria-current={heading === active ? 'location' : undefined}
        {@attach heading === active && ((link) => link.scrollIntoView({ block: 'nearest' }))}
        class={[
          'flex min-h-8 scroll-my-16 items-center px-6 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 aria-[current]:font-medium aria-[current]:text-foreground',
          heading.depth > 2 && 'pl-10',
        ]}
      >
        {heading.text}
      </a>
    {/each}
  {/if}
</nav>

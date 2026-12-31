<script lang="ts">
  import type { TocHeading } from '@mdsvex/plugin-toc';

  let { headings }: { headings: TocHeading[] } = $props();

  let scrollY = $state(0);

  // The last heading above or in the top fifth of the window, or the last one at the end of the
  // page. The first one until then.
  const active = $derived(
    (scrollY > 0 &&
      headings.findLast(
        ({ id }) =>
          document.getElementById(id)!.getBoundingClientRect().top < innerHeight / 5 ||
          scrollY + innerHeight >= document.documentElement.scrollHeight - 1,
      )) ||
      headings[0],
  );

  // Keeps the active link in view. Unlike `scrollIntoView`, it never moves the window.
  function reveal(link: HTMLAnchorElement) {
    const nav = link.closest('nav')!;
    nav.scrollTop = link.offsetTop - nav.clientHeight / 2;
  }
</script>

<svelte:window bind:scrollY />

<nav
  aria-label="On this page"
  class="sticky top-14.75 max-h-[calc(100svh-3.6875rem)] scrollbar-thin overflow-y-auto py-6"
>
  {#if headings.length}
    <p class="mb-2 px-6 text-lg/6 font-medium">On this page</p>
    {#each headings as heading (heading.id)}
      <a
        href="#{heading.id}"
        aria-current={heading === active ? 'location' : undefined}
        {@attach heading === active && reveal}
        class={[
          'flex min-h-8 items-center px-6 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 aria-[current]:font-medium aria-[current]:text-foreground',
          heading.depth > 2 && 'pl-10',
        ]}
      >
        {heading.text}
      </a>
    {/each}
  {/if}
</nav>

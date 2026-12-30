<script lang="ts">
  import { page } from '$app/state';
  import { docsNav } from '#lib/navigation.js';

  // Brings the current page into view. Unlike `scrollIntoView`, it never moves the window.
  function reveal(link: HTMLAnchorElement) {
    const nav = link.closest('nav')!;
    const { top, bottom } = link.getBoundingClientRect();
    if (top < nav.getBoundingClientRect().top || bottom > innerHeight - 40) {
      // Three rows from the bottom. Every row and heading is a multiple of 32px tall, so none is cut off at the top.
      nav.scrollTop += Math.ceil((bottom + 96 - innerHeight) / 32) * 32;
    }
  }
</script>

{#each docsNav as group (group.title)}
  <p class="mt-6 mb-2 px-6 text-lg/8 font-medium">{group.title}</p>
  <ul aria-label={group.title} class="text-sm max-lg:columns-2 md:max-lg:columns-3">
    {#each group.items as { title, href } (href)}
      {const current = $derived(href === page.url.pathname)}
      <li class="break-inside-avoid">
        <a
          {href}
          aria-current={current ? 'page' : undefined}
          {@attach current && reveal}
          class="flex h-11 items-center px-6 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current aria-[current]:tone-accent aria-[current]:font-medium lg:h-8"
        >
          {title}
        </a>
      </li>
    {/each}
  </ul>
{/each}

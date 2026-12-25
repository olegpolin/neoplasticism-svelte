<script lang="ts">
  import { page } from '$app/state';
  import { docsNav } from '#lib/navigation.js';
</script>

{#each docsNav as group (group.title)}
  <p class="mt-6 mb-2 px-6 text-lg/6 font-medium">{group.title}</p>
  <ul class="text-sm max-lg:columns-2 md:max-lg:columns-3">
    {#each group.items as { title, href } (href)}
      {const current = $derived(href === page.url.pathname)}
      <li>
        <a
          {href}
          aria-current={current ? 'page' : undefined}
          {@attach current && ((link) => link.scrollIntoView({ block: 'nearest' }))}
          class="flex h-11 scroll-my-20 items-center px-6 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current aria-[current]:tone-accent aria-[current]:font-medium lg:h-8"
        >
          {title}
        </a>
      </li>
    {/each}
  </ul>
{/each}

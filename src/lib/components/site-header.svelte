<script lang="ts">
  import favicon from '#lib/assets/favicon.svg';
  import CommandMenu from '#lib/components/command-menu.svelte';
  import MobileNav from '#lib/components/mobile-nav.svelte';
  import ModeSwitcher from '#lib/components/mode-switcher.svelte';
  import { siteConfig } from '#lib/config.js';
  import { page } from '$app/state';
  import { mainNav } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const current = $derived(mainNav.findLast(({ href }) => page.url.pathname.startsWith(href)));
</script>

<header
  class="sticky top-0 z-40 flex gap-0.75 border-b-3 bg-border lg:grid lg:grid-cols-[16rem_1fr_auto] xl:grid-cols-[16rem_1fr_17rem]"
>
  <Button
    variant="outline"
    size="cell"
    class="min-w-0 justify-start gap-2.5 text-base max-[22rem]:px-4 max-[22rem]:leading-5 max-[22rem]:whitespace-normal"
    href="/"
  >
    <img src={favicon} alt="" class="size-5 max-[24rem]:hidden" />
    {siteConfig.name}
  </Button>
  <nav aria-label="Main" class="hidden bg-card lg:flex">
    {#each mainNav as item (item.href)}
      <!-- The lines beside the current page belong to it and to the link before it. -->
      <Button
        variant="outline"
        size="cell"
        class="flex-none border-r-3 border-transparent has-[+[aria-current]]:border-border aria-[current]:border-border aria-[current]:tone-accent"
        href={item.href}
        aria-current={item === current ? 'true' : undefined}
      >
        {item.title}
      </Button>
    {/each}
  </nav>
  <div class="flex gap-0.75">
    <CommandMenu />
    <Button
      variant="outline"
      size="cell"
      class="w-14 flex-none justify-center px-0 max-sm:hidden"
      href={siteConfig.github}
      target="_blank"
      aria-label="GitHub repository"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path
          d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2"
        />
      </svg>
    </Button>
    <ModeSwitcher />
    <MobileNav {current} />
  </div>
</header>

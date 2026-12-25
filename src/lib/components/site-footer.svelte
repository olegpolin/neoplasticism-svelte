<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import { siteConfig } from '#lib/config.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const links = [
    { title: 'Based on shadcn-svelte', href: 'https://shadcn-svelte.com' },
    { title: 'Built by Oleg Polin', href: 'https://olegpolin.com' },
    { title: 'GitHub', href: siteConfig.github },
  ];
</script>

<footer class="grid gap-0.75 border-x-3 border-b-3 bg-border sm:grid-cols-2 lg:grid-cols-4">
  {#each links as { title, href } (href)}
    <Button variant="outline" size="cell" {href} target="_blank">
      {title}
      <ArrowUpRightIcon />
    </Button>
  {/each}
  <div class="flex h-14 gap-0.75">
    <div class="flex-1 bg-destructive"></div>
    <div class="w-14 bg-accent"></div>
  </div>
</footer>

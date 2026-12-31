<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<HoverCard.Root openDelay={10} closeDelay={100}>
  <HoverCard.Trigger href="https://github.com/sveltejs" class={buttonVariants({ variant: 'link' })}>
    @sveltejs
  </HoverCard.Trigger>
  <HoverCard.Content class="divide-y-2 divide-input p-0">
    <div class="tone-accent p-4 font-medium">@sveltejs</div>
    <div class="p-4">
      <p>Cybernetically enhanced web apps, built with Svelte.</p>
      <p class="text-xs text-muted-foreground">Joined December 2021</p>
    </div>
  </HoverCard.Content>
</HoverCard.Root>

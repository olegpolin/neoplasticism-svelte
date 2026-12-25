---
title: Hover Card
description: For sighted users to preview content available behind a link.
doc: https://bits-ui.com/docs/components/link-preview
api: https://bits-ui.com/docs/components/link-preview#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<HoverCard.Root openDelay={10} closeDelay={100}>
  <HoverCard.Trigger href="https://github.com/sveltejs" class={buttonVariants({ variant: 'link' })}>@sveltejs</HoverCard.Trigger>
  <HoverCard.Content class="divide-y-2 divide-input p-0">
    <div class="tone-accent p-4 font-medium">@sveltejs</div>
    <div class="p-4">
      <p>Cybernetically enhanced web apps, built with Svelte.</p>
      <p class="text-xs text-muted-foreground">Joined December 2021</p>
    </div>
  </HoverCard.Content>
</HoverCard.Root>
```

## Installation

<InstallCommand name="hover-card" />

## Usage

```svelte
<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
</script>

<HoverCard.Root>
  <HoverCard.Trigger href="/">Hover</HoverCard.Trigger>
  <HoverCard.Content>SvelteKit - Web development, streamlined</HoverCard.Content>
</HoverCard.Root>
```

## Trigger Delays

Use `openDelay` and `closeDelay` on `HoverCard.Root` to control when the card opens and closes.

```svelte
<HoverCard.Root openDelay={100} closeDelay={200}>
  <HoverCard.Trigger href="/">Hover</HoverCard.Trigger>
  <HoverCard.Content>Content</HoverCard.Content>
</HoverCard.Root>
```

## Positioning

Use the `side` and `align` props on `HoverCard.Content` to control placement.

```svelte run
<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const sides = ['left', 'top', 'bottom', 'right'] as const;
</script>

<div class="flex flex-wrap justify-center gap-2">
  {#each sides as side (side)}
    <HoverCard.Root openDelay={100} closeDelay={100}>
      <HoverCard.Trigger
        href="#positioning"
        class={buttonVariants({ variant: 'outline', class: 'capitalize' })}
      >
        {side}
      </HoverCard.Trigger>
      <HoverCard.Content {side}>
        <h4 class="font-medium">Hover card</h4>
        <p class="text-muted-foreground">Appears on the {side} side of the trigger.</p>
      </HoverCard.Content>
    </HoverCard.Root>
  {/each}
</div>
```

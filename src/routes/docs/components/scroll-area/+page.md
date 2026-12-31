---
title: Scroll Area
group: Content
description: Augments native scroll functionality for custom, cross-browser styling.
doc: https://bits-ui.com/docs/components/scroll-area
api: https://bits-ui.com/docs/components/scroll-area#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run src="./demo.svelte"

```

## Installation

<InstallCommand name="scroll-area" />

## Usage

```svelte
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';
</script>

<ScrollArea class="h-50 w-80 border-3 bg-card">
  Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the
  place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but
  he couldn't seem to stop Jokester. And then, one day, the people of the kingdom discovered that
  the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started
  laughing, they couldn't stop.
</ScrollArea>
```

## Horizontal

Use `orientation="horizontal"` for horizontal scrolling.

```svelte run
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';

  const works = [
    { title: 'Composition I', tone: 'tone-destructive' },
    { title: 'Composition II', tone: 'bg-card' },
    { title: 'Composition III', tone: 'tone-primary' },
    { title: 'Composition IV', tone: 'tone-accent' },
  ];
</script>

<ScrollArea class="w-full max-w-96 border-3 bg-card" orientation="horizontal">
  <div class="mb-2.5 flex w-max divide-x-3 border-b-3">
    {#each works as work, i (work.title)}
      <figure class="flex aspect-3/4 w-40 flex-col justify-between p-4 {work.tone}">
        <span class="text-4xl font-medium">{i + 1}</span>
        <figcaption class="text-sm">{work.title}</figcaption>
      </figure>
    {/each}
  </div>
</ScrollArea>
```

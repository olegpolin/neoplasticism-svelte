---
title: Popover
group: Overlays
description: Displays rich content in a portal, triggered by a button.
doc: https://bits-ui.com/docs/components/popover
api: https://bits-ui.com/docs/components/popover#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run src="./demo.svelte"

```

## Installation

<InstallCommand name="popover" />

## Usage

```svelte
<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger>Open</Popover.Trigger>
  <Popover.Content aria-label="Example">Place content for the popover here.</Popover.Content>
</Popover.Root>
```

## Basic

A simple popover with a header, title, and description.

```svelte run
<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Popover.Root>
  <Popover.Trigger class={buttonVariants({ variant: 'outline', class: 'w-fit' })}>
    Open popover
  </Popover.Trigger>
  <Popover.Content align="start" aria-label="Dimensions">
    <Popover.Header>
      <Popover.Title>Dimensions</Popover.Title>
      <Popover.Description>Set the dimensions for the layer.</Popover.Description>
    </Popover.Header>
  </Popover.Content>
</Popover.Root>
```

## Align

Use the `align` prop on `Popover.Content` to control the horizontal alignment.

```svelte run
<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const alignments = ['start', 'center', 'end'] as const;
</script>

<div class="flex gap-6">
  {#each alignments as align (align)}
    <Popover.Root>
      <Popover.Trigger
        class={buttonVariants({ variant: 'outline', size: 'sm', class: 'capitalize' })}
      >
        {align}
      </Popover.Trigger>
      <Popover.Content {align} class="w-40" aria-label="Alignment">
        Aligned to {align}
      </Popover.Content>
    </Popover.Root>
  {/each}
</div>
```

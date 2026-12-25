---
title: Popover
description: Displays rich content in a portal, triggered by a button.
doc: https://bits-ui.com/docs/components/popover
api: https://bits-ui.com/docs/components/popover#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Popover.Root>
  <Popover.Trigger class={buttonVariants({ variant: 'outline' })}>Open popover</Popover.Trigger>
  <Popover.Content class="w-80">
    <Popover.Header>
      <Popover.Title>Dimensions</Popover.Title>
      <Popover.Description>Set the dimensions for the layer.</Popover.Description>
    </Popover.Header>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="width">Width</Label>
      <Input id="width" value="100%" class="col-span-2" />
    </div>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="maxWidth">Max. width</Label>
      <Input id="maxWidth" value="300px" class="col-span-2" />
    </div>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="height">Height</Label>
      <Input id="height" value="25px" class="col-span-2" />
    </div>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="maxHeight">Max. height</Label>
      <Input id="maxHeight" value="none" class="col-span-2" />
    </div>
  </Popover.Content>
</Popover.Root>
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
  <Popover.Content>Place content for the popover here.</Popover.Content>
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
  <Popover.Content align="start">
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
      <Popover.Content {align} class="w-40">Aligned to {align}</Popover.Content>
    </Popover.Root>
  {/each}
</div>
```

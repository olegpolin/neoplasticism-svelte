---
title: Slider
description: An input where the user selects a value from within a given range.
doc: https://bits-ui.com/docs/components/slider
api: https://bits-ui.com/docs/components/slider#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(75);
</script>

<Slider type="single" bind:value max={100} step={1} aria-label="Volume" class="w-full max-w-xs" />
```

## Installation

<InstallCommand name="slider" />

## Usage

```svelte
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
  let value = $state(33);
</script>

<Slider type="single" bind:value max={100} step={1} aria-label="Volume" />
```

## Range

Use `type="multiple"` with an array of two values for a range slider.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state([25, 50]);
</script>

<Slider type="multiple" bind:value max={100} step={5} aria-label="Price" class="w-full max-w-xs" />
```

## Multiple Thumbs

Use an array with multiple values for multiple thumbs.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state([10, 20, 70]);
</script>

<Slider type="multiple" bind:value max={100} step={10} aria-label="Break point" class="w-full max-w-xs" />
```

## Vertical

Use `orientation="vertical"` for a vertical slider.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let first = $state(50);
  let second = $state(25);
</script>

<div class="flex gap-8">
  <Slider
    type="single"
    bind:value={first}
    max={100}
    step={1}
    orientation="vertical"
    aria-label="Bass"
    class="h-40"
  />
  <Slider
    type="single"
    bind:value={second}
    max={100}
    step={1}
    orientation="vertical"
    aria-label="Treble"
    class="h-40"
  />
</div>
```

## Controlled

Use `bind:value` to read and set the value.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(250);
</script>

<Card.Root class="w-full max-w-xs">
  <Card.Header class="tone-primary">
    <Card.Title>Payout threshold</Card.Title>
    <Card.Description>Balance needed before money is sent.</Card.Description>
    <p class="mt-4 text-4xl font-medium">${value}</p>
  </Card.Header>
  <Card.Content>
    <Slider type="single" bind:value min={50} max={1000} step={10} aria-label="Payout threshold" />
    <div class="mt-1 flex justify-between text-xs text-muted-foreground">
      <span>$50</span>
      <span>$1,000</span>
    </div>
  </Card.Content>
</Card.Root>
```

## Disabled

Use the `disabled` prop to disable the slider.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(50);
</script>

<Slider type="single" bind:value max={100} step={1} disabled aria-label="Volume" class="w-full max-w-xs" />
```

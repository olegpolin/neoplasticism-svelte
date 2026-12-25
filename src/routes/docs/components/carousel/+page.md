---
title: Carousel
description: A carousel with motion and swipe built using Embla.
doc: https://www.embla-carousel.com/docs/v8/get-started/svelte
api: https://www.embla-carousel.com/docs/v8/api
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const tones = ['tone-primary', 'bg-card', 'tone-accent', 'bg-card', 'tone-destructive'];
</script>

<Carousel.Root class="w-full max-w-48 sm:max-w-xs">
  <Carousel.Content>
    {#each tones as tone, i (i)}
      <Carousel.Item>
        <div class="flex aspect-square items-end border-3 p-6 text-4xl font-medium {tone}">
          {i + 1}
        </div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

## About

The carousel component is built using the [Embla Carousel](https://www.embla-carousel.com/docs/v8/get-started/svelte) library.

## Installation

<InstallCommand name="carousel" />

## Usage

```svelte
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root>
  <Carousel.Content>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

## Sizes

Use a `basis-*` class on `Carousel.Item` to set the size of the items. Add breakpoints for a responsive size.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const tones = ['tone-primary', 'bg-card', 'tone-accent', 'bg-card', 'tone-destructive'];
</script>

<Carousel.Root opts={{ align: 'start' }} class="w-full max-w-48 sm:max-w-sm">
  <Carousel.Content>
    {#each tones as tone, i (i)}
      <Carousel.Item class="basis-1/2 lg:basis-1/3">
        <div class="flex aspect-square items-end border-3 p-4 text-2xl font-medium {tone}">
          {i + 1}
        </div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

```svelte
<!-- 33% of the carousel width. -->
<Carousel.Root>
  <Carousel.Content>
    <Carousel.Item class="basis-1/3">...</Carousel.Item>
    <Carousel.Item class="basis-1/3">...</Carousel.Item>
    <Carousel.Item class="basis-1/3">...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## Spacing

To set the spacing between the items, use a `ps-*` class on `Carousel.Item` and the matching negative `-ms-*` class on `Carousel.Content`.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const tones = ['tone-primary', 'bg-card', 'tone-accent', 'bg-card', 'tone-destructive'];
</script>

<Carousel.Root opts={{ align: 'start' }} class="w-full max-w-48 sm:max-w-sm">
  <Carousel.Content class="-ms-2">
    {#each tones as tone, i (i)}
      <Carousel.Item class="basis-1/2 ps-2 lg:basis-1/3">
        <div class="flex aspect-square items-end border-3 p-4 text-2xl font-medium {tone}">
          {i + 1}
        </div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

```svelte
<Carousel.Root>
  <Carousel.Content class="-ms-4">
    <Carousel.Item class="ps-4">...</Carousel.Item>
    <Carousel.Item class="ps-4">...</Carousel.Item>
    <Carousel.Item class="ps-4">...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## Orientation

Use the `orientation` prop to set the orientation of the carousel.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const tones = ['tone-primary', 'bg-card', 'tone-accent', 'bg-card', 'tone-destructive'];
</script>

<Carousel.Root opts={{ align: 'start' }} orientation="vertical" class="my-12 w-full max-w-xs">
  <Carousel.Content class="h-64">
    {#each tones as tone, i (i)}
      <Carousel.Item class="basis-1/2">
        <div class="flex h-full items-end border-3 p-4 text-2xl font-medium {tone}">{i + 1}</div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

## Options

You can pass options to the carousel using the `opts` prop. See the [Embla Carousel docs](https://www.embla-carousel.com/docs/v8/api/options) for more information.

```svelte
<Carousel.Root
  opts={{
    align: 'start',
    loop: true
  }}
>
  <Carousel.Content>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## API

Use the `setApi` prop to get the carousel API, for example to show the current slide. In this example the buttons are cells of a card: `size="cell"` fills the footer and `static` puts them in the flow.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
  import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';

  const tones = ['tone-primary', 'bg-card', 'tone-accent', 'bg-card', 'tone-destructive'];

  let api = $state<CarouselAPI>();
  let current = $state(1);
  const count = $derived(api ? api.scrollSnapList().length : 0);

  function setApi(emblaApi: CarouselAPI | undefined) {
    api = emblaApi;
    api?.on('select', () => (current = (api?.selectedScrollSnap() ?? 0) + 1));
  }
</script>

<Carousel.Root {setApi} class="w-full max-w-xs">
  <Card.Root>
    <Carousel.Content class="ms-0">
      {#each tones as tone, i (i)}
        <Carousel.Item class="ps-0">
          <div class="flex aspect-square items-end p-6 text-4xl font-medium {tone}">{i + 1}</div>
        </Carousel.Item>
      {/each}
    </Carousel.Content>
    <Card.Footer>
      <Carousel.Previous size="cell" class="static my-0" />
      <Carousel.Next size="cell" class="static my-0 justify-end" />
    </Card.Footer>
    <Card.Footer class="text-muted-foreground">Slide {current} of {count}</Card.Footer>
  </Card.Root>
</Carousel.Root>
```

## Events

You can listen to events using the api instance from `setApi`.

```svelte
<script lang="ts">
  import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';

  function setApi(api: CarouselAPI | undefined) {
    api?.on('select', () => {
      // Do something on select.
    });
  }
</script>

<Carousel.Root {setApi}>
  <!-- ... -->
</Carousel.Root>
```

See the [Embla Carousel docs](https://www.embla-carousel.com/docs/v8/api/events) for more information on using events.

## Plugins

Use the `plugins` prop to add Embla plugins. Each plugin is a separate package, such as `embla-carousel-autoplay`.

```svelte
<script lang="ts">
  import Autoplay from 'embla-carousel-autoplay';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root
  plugins={[
    Autoplay({
      delay: 2000
    })
  ]}
>
  <!-- ... -->
</Carousel.Root>
```

See the [Embla Carousel docs](https://www.embla-carousel.com/docs/v8/plugins) for more information on using plugins.

---
title: Spinner
description: An indicator that can be used to show a loading state.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Item.Root variant="outline" class="max-w-xs">
  <Item.Media>
    <Spinner />
  </Item.Media>
  <Item.Content>
    <Item.Title>Processing payment</Item.Title>
  </Item.Content>
  <Item.Content class="flex-none">
    <span class="tabular-nums">$100.00</span>
  </Item.Content>
</Item.Root>
```

## Installation

<InstallCommand name="spinner" />

## Usage

```svelte
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Spinner />
```

## Customization

You can replace the default spinner with any icon by editing the `Spinner` component.

```svelte run
<script lang="ts">
  import LoaderIcon from '@lucide/svelte/icons/loader';
</script>

<LoaderIcon
  role="status"
  aria-label="Loading"
  class="size-4 animate-[spin_1s_steps(8)_infinite] motion-reduce:animate-pulse"
/>
```

```svelte title="components/ui/spinner/spinner.svelte"
<script lang="ts">
  import LoaderIcon from '@lucide/svelte/icons/loader';
  import { cn } from '#lib/utils.js';
  import type { SVGAttributes } from 'svelte/elements';

  let { class: className, ...restProps }: SVGAttributes<SVGSVGElement> = $props();
</script>

<LoaderIcon
  role="status"
  aria-label="Loading"
  class={cn(
    'size-4 animate-[spin_1s_steps(8)_infinite] motion-reduce:animate-pulse',
    className
  )}
  {...restProps}
/>
```

## Size

Use the `size-*` utility class to change the size of the spinner.

```svelte run
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex items-center gap-6">
  <Spinner class="size-3" />
  <Spinner class="size-4" />
  <Spinner class="size-6" />
  <Spinner class="size-8" />
</div>
```

## Button

Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-4">
  <Button disabled size="sm">
    <Spinner data-icon="inline-start" />
    Loading
  </Button>
  <Button variant="outline" disabled size="sm">
    <Spinner data-icon="inline-start" />
    Please wait
  </Button>
  <Button variant="secondary" disabled size="sm">
    <Spinner data-icon="inline-start" />
    Processing
  </Button>
</div>
```

## Badge

Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex items-center gap-4">
  <Badge>
    <Spinner data-icon="inline-start" />
    Syncing
  </Badge>
  <Badge variant="secondary">
    <Spinner data-icon="inline-start" />
    Updating
  </Badge>
  <Badge variant="outline">
    <Spinner data-icon="inline-start" />
    Processing
  </Badge>
</div>
```

## Input Group

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Send a message..." disabled />
    <InputGroup.Addon align="inline-end">
      <Spinner />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Textarea placeholder="Send a message..." disabled />
    <InputGroup.Addon align="block-end">
      <Spinner /> Validating...
      <InputGroup.Button class="ms-auto" variant="default" disabled>
        <ArrowUpIcon />
        <span class="sr-only">Send</span>
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Empty

```svelte run
<script lang="ts">
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header>
    <Empty.Media variant="icon">
      <Spinner class="size-5" />
    </Empty.Media>
    <Empty.Title>Building your site</Empty.Title>
    <Empty.Description>This takes about a minute. You can leave this page.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button variant="outline" size="cell">Cancel</Button>
  </Empty.Content>
</Empty.Root>
```

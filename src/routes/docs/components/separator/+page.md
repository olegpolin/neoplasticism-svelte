---
title: Separator
description: Visually or semantically separates content.
doc: https://bits-ui.com/docs/components/separator
api: https://bits-ui.com/docs/components/separator#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Content class="flex flex-col gap-4">
    <div>
      <p class="text-lg/6 font-medium">Neoplasticism</p>
      <p class="text-muted-foreground">Components for Svelte</p>
    </div>
    <Separator />
    <p>Copy the code, change it, make it yours.</p>
  </Card.Content>
</Card.Root>
```

A separator is a thin line inside one cell. The thick lines between cells come from the components themselves.

## Installation

<InstallCommand name="separator" />

## Usage

```svelte
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Separator />
```

## Vertical

Use `orientation="vertical"` for a vertical separator.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex h-5 items-center gap-4 text-sm">
  <div>Blog</div>
  <Separator orientation="vertical" />
  <div>Docs</div>
  <Separator orientation="vertical" />
  <div>Source</div>
</div>
```

## Menu

Vertical separators between menu items with descriptions.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex items-center gap-2 text-sm md:gap-4">
  <div class="flex flex-col gap-1">
    <span class="font-medium">Settings</span>
    <span class="text-xs text-muted-foreground">Manage preferences</span>
  </div>
  <Separator orientation="vertical" />
  <div class="flex flex-col gap-1">
    <span class="font-medium">Account</span>
    <span class="text-xs text-muted-foreground">Profile & security</span>
  </div>
  <Separator orientation="vertical" class="hidden md:block" />
  <div class="hidden flex-col gap-1 md:flex">
    <span class="font-medium">Help</span>
    <span class="text-xs text-muted-foreground">Support & docs</span>
  </div>
</div>
```

## List

Horizontal separators between list items.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-2 text-sm">
  <dl class="flex items-center justify-between">
    <dt>Seats</dt>
    <dd class="text-muted-foreground">5 of 8</dd>
  </dl>
  <Separator />
  <dl class="flex items-center justify-between">
    <dt>Storage</dt>
    <dd class="text-muted-foreground">62%</dd>
  </dl>
  <Separator />
  <dl class="flex items-center justify-between">
    <dt>Next invoice</dt>
    <dd class="text-muted-foreground">January 1</dd>
  </dl>
</div>
```

## API Reference

See the [Bits UI Separator](https://bits-ui.com/docs/components/separator#api-reference) documentation.

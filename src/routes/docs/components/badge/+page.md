---
title: Badge
description: Displays a badge or a component that looks like a badge.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex w-full flex-wrap justify-center gap-2">
  <Badge>Badge</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="accent">Accent</Badge>
  <Badge variant="destructive">Destructive</Badge>
  <Badge variant="outline">Outline</Badge>
</div>
```

## Installation

<InstallCommand name="badge" />

## Usage

```svelte
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge variant="default | secondary | accent | destructive | outline | ghost | link">Badge</Badge>
```

## Variants

Use the `variant` prop to change the variant of the badge. `accent` is an addition to shadcn-svelte: use it for what is current or pending.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap gap-2">
  <Badge>Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="accent">Accent</Badge>
  <Badge variant="destructive">Destructive</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="ghost">Ghost</Badge>
</div>
```

## With Icon

You can render an icon inside the badge. Use `data-icon="inline-start"` to render the icon on the left and `data-icon="inline-end"` to render the icon on the right.

```svelte run
<script lang="ts">
  import BadgeCheckIcon from '@lucide/svelte/icons/badge-check';
  import BookmarkIcon from '@lucide/svelte/icons/bookmark';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap gap-2">
  <Badge variant="secondary">
    <BadgeCheckIcon data-icon="inline-start" />
    Verified
  </Badge>
  <Badge variant="outline">
    Bookmark
    <BookmarkIcon data-icon="inline-end" />
  </Badge>
</div>
```

## With Spinner

You can render a spinner inside the badge. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` prop to the spinner.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex flex-wrap gap-2">
  <Badge variant="destructive">
    <Spinner data-icon="inline-start" />
    Deleting
  </Badge>
  <Badge variant="secondary">
    Generating
    <Spinner data-icon="inline-end" />
  </Badge>
</div>
```

## Link

Use the `href` prop to render a link as a badge.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge href="#link">
  Open link <ArrowUpRightIcon data-icon="inline-end" />
</Badge>
```

## Custom Colors

You can customize the colors of a badge by adding custom classes to the `Badge` component. Flat colors with enough contrast fit the other variants best, such as the ink and the chart colors of the theme.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap gap-2">
  <Badge class="bg-foreground text-background">Ink</Badge>
  <Badge class="bg-chart-4 text-black">Gray</Badge>
  <Badge class="border-primary-ink bg-card text-primary-ink">Blue line</Badge>
  <Badge class="border-destructive-ink bg-card text-destructive-ink">Red line</Badge>
</div>
```

---
title: Button
description: Displays a button or a component that looks like a button.
api: https://bits-ui.com/docs/components/button#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button>Save changes</Button>
  <Button variant="outline">Cancel</Button>
  <Button variant="outline" size="icon" aria-label="Upload">
    <ArrowUpIcon />
  </Button>
</div>
```

## Installation

<InstallCommand name="button" />

## Usage

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="outline">Button</Button>
```

## Variants

Use the `variant` prop to change the look of the button.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Button>Default</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="destructive">Destructive</Button>
  <Button variant="link">Link</Button>
</div>
```

## Size

Use the `size` prop to change the size of the button. Each size also has an icon version, and [`cell`](#cell) fills a cell of a card.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="grid grid-cols-2 gap-6 sm:flex sm:items-center">
  <div class="flex items-center gap-2">
    <Button size="xs" variant="outline">Extra small</Button>
    <Button size="icon-xs" aria-label="Submit" variant="outline">
      <ArrowUpRightIcon />
    </Button>
  </div>
  <div class="flex items-center gap-2">
    <Button size="sm" variant="outline">Small</Button>
    <Button size="icon-sm" aria-label="Submit" variant="outline">
      <ArrowUpRightIcon />
    </Button>
  </div>
  <div class="flex items-center gap-2">
    <Button variant="outline">Default</Button>
    <Button size="icon" aria-label="Submit" variant="outline">
      <ArrowUpRightIcon />
    </Button>
  </div>
  <div class="flex items-center gap-2">
    <Button variant="outline" size="lg">Large</Button>
    <Button size="icon-lg" aria-label="Submit" variant="outline">
      <ArrowUpRightIcon />
    </Button>
  </div>
</div>
```

## Icon

Use an `icon` size for a button with only an icon, and add an `aria-label`.

```svelte run
<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="outline" size="icon" aria-label="Add">
  <PlusIcon />
</Button>
```

## With Icon

Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the icon for the correct spacing.

```svelte run
<script lang="ts">
  import GitBranchIcon from '@lucide/svelte/icons/git-branch';
  import GitForkIcon from '@lucide/svelte/icons/git-fork';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex gap-2">
  <Button variant="outline">
    <GitBranchIcon data-icon="inline-start" /> New branch
  </Button>
  <Button variant="outline">
    Fork
    <GitForkIcon data-icon="inline-end" />
  </Button>
</div>
```

## Cell

Use `size="cell"` in the footer of a card, dialog or sheet. The buttons fill the footer and share the lines of the surface. Use `outline` for the white ones: `ghost` has no fill of its own.

```svelte run
<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Release 2.1</Card.Title>
    <Card.Description>Three changes are ready to publish.</Card.Description>
  </Card.Header>
  <Card.Footer>
    <Button variant="outline" size="cell">Review</Button>
    <Button size="cell">Publish <ArrowRightIcon /></Button>
  </Card.Footer>
</Card.Root>
```

## On Color

Outline and secondary buttons keep their own fill, so they also work in a colored cell.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Content class="flex gap-2 tone-primary">
    <Button variant="outline">Resume</Button>
    <Button variant="ghost">Skip</Button>
  </Card.Content>
  <Card.Content class="flex gap-2 tone-accent">
    <Button>Upgrade</Button>
    <Button variant="ghost">Later</Button>
  </Card.Content>
  <Card.Content class="flex gap-2 tone-destructive">
    <Button variant="outline">Retry</Button>
    <Button variant="ghost">Dismiss</Button>
  </Card.Content>
</Card.Root>
```

## Spinner

Render a `<Spinner />` component inside the button to show a loading state. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the spinner for the correct spacing.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex gap-2">
  <Button variant="outline" disabled>
    <Spinner data-icon="inline-start" />
    Generating
  </Button>
  <Button variant="secondary" disabled>
    Downloading
    <Spinner data-icon="inline-end" />
  </Button>
</div>
```

## Button Group

Use [Button Group](/docs/components/button-group) to join related buttons.

```svelte run
<script lang="ts">
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root aria-label="Message actions">
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
  <Button variant="outline">Snooze</Button>
</ButtonGroup.Root>
```

## As Link

Pass an `href` prop to `<Button />` to render it as an `<a>` element that looks like a button. You can also use the `buttonVariants` helper to make any other element look like a button.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button href="/docs" variant="secondary" size="sm">Read the docs</Button>
```

## Cursor

Buttons use the default cursor, as in Tailwind CSS v4. To show a pointer instead, add this to your CSS file:

```css title="src/routes/layout.css"
@layer base {
  button:not(:disabled),
  [role='button']:not(:disabled) {
    cursor: pointer;
  }
}
```

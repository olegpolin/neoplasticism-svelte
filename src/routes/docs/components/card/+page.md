---
title: Card
description: Displays a card with header, content, and footer.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header class="tone-accent">
    <Card.Title>Payout threshold</Card.Title>
    <Card.Description>Balance needed before money is sent.</Card.Description>
    <p class="mt-3 text-4xl font-medium">$250</p>
  </Card.Header>
  <Card.Content>
    <Field.Field>
      <Field.Label for="new-threshold">New threshold</Field.Label>
      <Input id="new-threshold" inputmode="decimal" placeholder="$50 to $1,000" />
    </Field.Field>
  </Card.Content>
  <Card.Footer>
    <Button variant="outline" size="cell">Reset</Button>
    <Button size="cell">Save</Button>
  </Card.Footer>
</Card.Root>
```

## Installation

<InstallCommand name="card" />

## Usage

```svelte
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
    <Card.Description>Card Description</Card.Description>
    <Card.Action>Card Action</Card.Action>
  </Card.Header>
  <Card.Content>
    <p>Card Content</p>
  </Card.Content>
  <Card.Footer>
    <p>Card Footer</p>
  </Card.Footer>
</Card.Root>
```

Each part is a cell. The card draws the lines between its direct children, so you can leave parts out or add your own.

## Footer

Buttons with `size="cell"` fill the footer and share it equally. Any other content keeps the padding of the card.

```svelte run
<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="grid w-full gap-6 sm:grid-cols-2">
  <Card.Root>
    <Card.Header>
      <Card.Title>Release 2.1</Card.Title>
      <Card.Description>
        Twelve components, a new dark theme and faster installs. Read the notes before you update.
      </Card.Description>
    </Card.Header>
    <Card.Footer>
      <Button size="cell">Update now <ArrowRightIcon /></Button>
    </Card.Footer>
  </Card.Root>
  <Card.Root>
    <Card.Header>
      <Card.Title>Backups</Card.Title>
      <Card.Description>Saved every night at 2:00 AM.</Card.Description>
    </Card.Header>
    <Card.Footer class="justify-between gap-4 text-muted-foreground">
      Last saved today
      <Button variant="outline" size="sm">Restore</Button>
    </Card.Footer>
  </Card.Root>
</div>
```

## Color

Add `tone-primary`, `tone-accent` or `tone-destructive` to a part to fill it with a color. Its description and focus rings follow the color of the text.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="grid w-full gap-6 sm:grid-cols-2">
  <Card.Root>
    <Card.Header class="tone-primary">
      <Card.Title>Uploading catalog</Card.Title>
      <Card.Description>8 of 12 files</Card.Description>
    </Card.Header>
    <Card.Content>Keep this page open until the last file is saved.</Card.Content>
    <Card.Footer>
      <Button variant="outline" size="cell">Cancel</Button>
    </Card.Footer>
  </Card.Root>
  <Card.Root>
    <Card.Header class="tone-destructive">
      <Card.Title>Payment failed</Card.Title>
      <Card.Description>Your card was declined.</Card.Description>
    </Card.Header>
    <Card.Content>Update it by Friday to keep your plan.</Card.Content>
    <Card.Footer>
      <Button size="cell">Update card</Button>
    </Card.Footer>
  </Card.Root>
</div>
```

## Split Cells

To divide a cell, make it a grid on the color of the lines. The gap between the cells becomes the line.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root class="w-full max-w-md">
  <Card.Header>
    <Card.Title>Contribution history</Card.Title>
    <Card.Description>January to June</Card.Description>
  </Card.Header>
  <Card.Content class="grid grid-cols-2 gap-0.75 bg-border p-0">
    <div class="bg-card p-(--card-spacing)">
      <p class="text-3xl font-medium tabular-nums">1,374</p>
      <p>In total</p>
    </div>
    <div class="tone-accent p-(--card-spacing)">
      <p class="text-3xl font-medium tabular-nums">+26%</p>
      <p>June on May</p>
    </div>
  </Card.Content>
</Card.Root>
```

## Size

Use the `size="sm"` prop to set the size of the card to small. The small size variant uses smaller spacing.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root size="sm" class="w-full max-w-xs">
  <Card.Header>
    <Card.Title>Scheduled reports</Card.Title>
    <Card.Description>Weekly snapshots, sent on Monday.</Card.Description>
  </Card.Header>
  <Card.Content>Charts, tables and key figures for the people you choose.</Card.Content>
  <Card.Footer>
    <Button variant="outline" size="cell">Preview</Button>
    <Button size="cell">Set up</Button>
  </Card.Footer>
</Card.Root>
```

## Spacing

In addition to the `size` prop, you can use the `--card-spacing` CSS variable to control the padding of every cell.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const spacingOptions = [16, 20, 24, 32];

  let spacing = $state('24');
</script>

<div class="grid w-full max-w-sm justify-items-center gap-6">
  <ToggleGroup.Root type="single" bind:value={spacing} variant="outline" aria-label="Spacing">
    {#each spacingOptions as option (option)}
      <ToggleGroup.Item value={String(option)}>{option}px</ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>
  <Card.Root class="w-full" style="--card-spacing: {spacing || 24}px">
    <Card.Header>
      <Card.Title>Studio Utrecht</Card.Title>
      <Card.Description>Shown on invoices and receipts.</Card.Description>
    </Card.Header>
    <Card.Content>Invoices go to hello@example.com on the first of the month.</Card.Content>
    <Card.Footer>
      <Button size="cell">Edit workspace</Button>
    </Card.Footer>
  </Card.Root>
</div>
```

Use negative margins with `-mx-(--card-spacing)` to make content go edge to edge while keeping it aligned with the card inset. If the content fills the whole cell, set `p-0` on `Card.Content` instead.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Terms of service</Card.Title>
    <Card.Description>Review the terms before you accept them.</Card.Description>
  </Card.Header>
  <Card.Content class="flex flex-col gap-4">
    <p>These terms cover your use of the workspace.</p>
    <p class="-mx-(--card-spacing) bg-muted px-(--card-spacing) py-4">
      You are responsible for what you upload, and for who can view or edit it.
    </p>
    <p>We tell your administrators before a change affects your work.</p>
  </Card.Content>
  <Card.Footer>
    <Button variant="outline" size="cell">Decline</Button>
    <Button size="cell">Accept</Button>
  </Card.Footer>
</Card.Root>
```

## Image

Add an image before the card header to create a card with an image.

```svelte run
<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  // An inline placeholder, so the example needs no remote file.
  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 72"><path d="M0 0h128v72H0z"/><path fill="#fff" d="M0 0h31v21H0zM0 22h31v27H0zM32 50h71v22H32zM104 62h24v10h-24z"/><path fill="#d8120b" d="M32 0h96v49H32z"/><path fill="#1b3a98" d="M0 50h31v22H0z"/><path fill="#f7c600" d="M104 50h24v11h-24z"/></svg>'
    );
</script>

<Card.Root class="w-full max-w-sm">
  <img src={image} alt="Event cover" class="aspect-video w-full object-cover" />
  <Card.Header>
    <Card.Action>
      <Badge variant="secondary">Featured</Badge>
    </Card.Action>
    <Card.Title>Design systems meetup</Card.Title>
    <Card.Description>Component APIs, accessibility and shipping faster.</Card.Description>
  </Card.Header>
  <Card.Footer>
    <Button size="cell">View event <ArrowRightIcon /></Button>
  </Card.Footer>
</Card.Root>
```

---
title: Sheet
description: Extends the Dialog component to display content that complements the main content of the screen.
doc: https://bits-ui.com/docs/components/dialog
api: https://bits-ui.com/docs/components/dialog#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'outline' })}>Open</Sheet.Trigger>
  <Sheet.Content side="right">
    <Sheet.Header>
      <Sheet.Title>Edit profile</Sheet.Title>
      <Sheet.Description>
        Make changes to your profile here. Click save when you're done.
      </Sheet.Description>
    </Sheet.Header>
    <div class="grid flex-1 content-start gap-6 overflow-y-auto p-6">
      <div class="grid gap-2">
        <Label for="sheet-demo-name">Name</Label>
        <Input id="sheet-demo-name" value="Truus Hofman" />
      </div>
      <div class="grid gap-2">
        <Label for="sheet-demo-username">Username</Label>
        <Input id="sheet-demo-username" value="@truus" />
      </div>
    </div>
    <Sheet.Footer>
      <Sheet.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Sheet.Close>
      <Button type="submit">Save changes</Button>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet.Root>
```

## Installation

<InstallCommand name="sheet" />

## Usage

```svelte
<script lang="ts">
  import * as Sheet from '#lib/components/ui/sheet/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger>Open</Sheet.Trigger>
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Are you absolutely sure?</Sheet.Title>
      <Sheet.Description>
        This action cannot be undone. This will permanently delete your account and remove your data
        from our servers.
      </Sheet.Description>
    </Sheet.Header>
  </Sheet.Content>
</Sheet.Root>
```

## Side

Use the `side` prop on `Sheet.Content` to set the edge of the screen where the sheet appears. Values are `top`, `right`, `bottom`, or `left`.

```svelte run
<script lang="ts">
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';

  const SHEET_SIDES = ['top', 'right', 'bottom', 'left'] as const;

  const updates = [
    ['Vera commented on Homepage', '10 min'],
    ['Bart uploaded 12 images', '25 min'],
    ['Truus approved the spring catalog', '1 h'],
    ['Milan joined the team', '3 h'],
    ['Invoice INV004 was paid', '5 h'],
    ['Release 2.1 went live', '1 d'],
    ['Vera renamed Archive to Library', '2 d'],
    ['Bart closed 8 issues', '3 d'],
    ['Backup finished', '4 d'],
    ['Truus created the project', '6 d']
  ];
</script>

<div class="flex flex-wrap gap-2">
  {#each SHEET_SIDES as side (side)}
    <Sheet.Root>
      <Sheet.Trigger class={buttonVariants({ variant: 'outline', class: 'capitalize' })}>
        {side}
      </Sheet.Trigger>
      <Sheet.Content {side} class="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]">
        <Sheet.Header>
          <Sheet.Title>Updates</Sheet.Title>
          <Sheet.Description>Everything that changed this week.</Sheet.Description>
        </Sheet.Header>
        <ul class="flex-1 overflow-y-auto px-6 py-3">
          {#each updates as [title, time] (title)}
            <li class="flex justify-between gap-4 border-foreground/15 py-3 not-last:border-b">
              {title}
              <span class="shrink-0 text-muted-foreground">{time}</span>
            </li>
          {/each}
        </ul>
        <Sheet.Footer>
          <Sheet.Close class={buttonVariants({ variant: 'outline' })}>Close</Sheet.Close>
          <Button>Mark all as read</Button>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet.Root>
  {/each}
</div>
```

## No Close Button

Use `showCloseButton={false}` on `Sheet.Content` to hide the close button.

```svelte run
<script lang="ts">
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'outline' })}>Open sheet</Sheet.Trigger>
  <Sheet.Content showCloseButton={false}>
    <Sheet.Header>
      <Sheet.Title>Keyboard shortcuts</Sheet.Title>
      <Sheet.Description>Click outside or press Escape to close.</Sheet.Description>
    </Sheet.Header>
  </Sheet.Content>
</Sheet.Root>
```

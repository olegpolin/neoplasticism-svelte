---
title: Tabs
description: A set of layered sections of content—known as tab panels—that are displayed one at a time.
doc: https://bits-ui.com/docs/components/tabs
api: https://bits-ui.com/docs/components/tabs#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const tabs = [
    {
      title: 'Releases',
      rows: [
        ['2.1', 'Today'],
        ['2.0', 'December 3'],
        ['1.9', 'October 14']
      ]
    },
    {
      title: 'Files',
      rows: [
        ['catalog.pdf', '4 MB'],
        ['cover.png', '1 MB'],
        ['prices.csv', '12 KB']
      ]
    },
    {
      title: 'Usage',
      rows: [
        ['Storage', '62%'],
        ['Requests', '18%'],
        ['Seats', '5 of 8']
      ]
    }
  ];
</script>

<Card.Root class="w-full max-w-md">
  <Tabs.Root value="Releases">
    <Tabs.List>
      {#each tabs as { title } (title)}
        <Tabs.Trigger value={title}>{title}</Tabs.Trigger>
      {/each}
    </Tabs.List>
    {#each tabs as { title, rows } (title)}
      <Tabs.Content value={title}>
        <dl class="divide-y divide-foreground/15 px-6 py-4">
          {#each rows as [name, value] (name)}
            <div class="flex h-10 items-center justify-between">
              <dt>{name}</dt>
              <dd class="text-muted-foreground">{value}</dd>
            </div>
          {/each}
        </dl>
      </Tabs.Content>
    {/each}
  </Tabs.Root>
</Card.Root>
```

Placed directly in a `Card.Root`, the tabs become cells of the card. Anywhere else they are a small control with its own outline.

## Installation

<InstallCommand name="tabs" />

## Usage

```svelte
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="account">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="password">Password</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="account">Make changes to your account here.</Tabs.Content>
  <Tabs.Content value="password">Change your password here.</Tabs.Content>
</Tabs.Root>
```

## Line

Use the `variant="line"` prop on `Tabs.List` for a line style.

```svelte run
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="overview">
  <Tabs.List variant="line">
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
    <Tabs.Trigger value="reports">Reports</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">12 active projects, 3 pending tasks.</Tabs.Content>
  <Tabs.Content value="analytics">Page views are up 25% on last month.</Tabs.Content>
  <Tabs.Content value="reports">5 reports are ready to export.</Tabs.Content>
</Tabs.Root>
```

## Vertical

Use `orientation="vertical"` for vertical tabs.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Card.Root class="w-full max-w-md">
  <Tabs.Root value="account" orientation="vertical">
    <Tabs.List>
      <Tabs.Trigger value="account">Account</Tabs.Trigger>
      <Tabs.Trigger value="password">Password</Tabs.Trigger>
      <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="account" class="p-6">Change your name and email.</Tabs.Content>
    <Tabs.Content value="password" class="p-6">Last changed in October.</Tabs.Content>
    <Tabs.Content value="billing" class="p-6">Next invoice on January 1.</Tabs.Content>
  </Tabs.Root>
</Card.Root>
```

## Disabled

```svelte run
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="home">
  <Tabs.List>
    <Tabs.Trigger value="home">Home</Tabs.Trigger>
    <Tabs.Trigger value="settings" disabled>Disabled</Tabs.Trigger>
  </Tabs.List>
</Tabs.Root>
```

## Icons

```svelte run
<script lang="ts">
  import AppWindowIcon from '@lucide/svelte/icons/app-window';
  import CodeIcon from '@lucide/svelte/icons/code';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="preview">
  <Tabs.List>
    <Tabs.Trigger value="preview">
      <AppWindowIcon />
      Preview
    </Tabs.Trigger>
    <Tabs.Trigger value="code">
      <CodeIcon />
      Code
    </Tabs.Trigger>
  </Tabs.List>
</Tabs.Root>
```

---
title: Empty
description: Use the Empty component to display an empty state.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import FolderIcon from '@lucide/svelte/icons/folder';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header>
    <Empty.Media variant="icon">
      <FolderIcon />
    </Empty.Media>
    <Empty.Title>No projects yet</Empty.Title>
    <Empty.Description>Create your first project, or import one you already have.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button variant="outline" size="cell">Import</Button>
    <Button size="cell">Create <ArrowRightIcon /></Button>
  </Empty.Content>
</Empty.Root>
```

## Installation

<InstallCommand name="empty" />

## Usage

```svelte
<script lang="ts">
  import * as Empty from '#lib/components/ui/empty/index.js';
  import FolderIcon from '@lucide/svelte/icons/folder';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root>
  <Empty.Header>
    <Empty.Media variant="icon">
      <FolderIcon />
    </Empty.Media>
    <Empty.Title>No data</Empty.Title>
    <Empty.Description>No data found</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button size="cell">Add data</Button>
  </Empty.Content>
</Empty.Root>
```

Buttons with `size="cell"` fill `Empty.Content`. Anything else in it gets padding.

## Background

Use the `tone-*` utilities to fill the header with a color.

```svelte run
<script lang="ts">
  import BellIcon from '@lucide/svelte/icons/bell';
  import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header class="tone-accent">
    <Empty.Media variant="icon" class="bg-card text-card-foreground">
      <BellIcon />
    </Empty.Media>
    <Empty.Title>You're all caught up</Empty.Title>
    <Empty.Description>New notifications will appear here.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button variant="outline" size="cell">Refresh <RefreshCwIcon /></Button>
  </Empty.Content>
</Empty.Root>
```

## Avatar

Use the `Empty.Media` component to display an avatar in the empty state.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header>
    <Empty.Media>
      <Avatar.Root size="lg">
        <Avatar.Fallback>TH</Avatar.Fallback>
      </Avatar.Root>
    </Empty.Media>
    <Empty.Title>Truus is offline</Empty.Title>
    <Empty.Description>Leave a message and they'll see it when they're back.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button size="cell">Leave a message</Button>
  </Empty.Content>
</Empty.Root>
```

## Avatar Group

Use the `Empty.Media` component to display an avatar group in the empty state.

```svelte run
<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header>
    <Empty.Media>
      <Avatar.Group>
        <Avatar.Root size="lg">
          <Avatar.Fallback>TH</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="lg">
          <Avatar.Fallback>BS</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="lg">
          <Avatar.Fallback>VL</Avatar.Fallback>
        </Avatar.Root>
      </Avatar.Group>
    </Empty.Media>
    <Empty.Title>No one here yet</Empty.Title>
    <Empty.Description>Invite your team to work on this project together.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button size="cell">Invite people <PlusIcon /></Button>
  </Empty.Content>
</Empty.Root>
```

## Input Group

You can add an `InputGroup` component to the `Empty.Content` component.

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header>
    <Empty.Title>Page not found</Empty.Title>
    <Empty.Description>It may have moved. Try searching for it below.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <InputGroup.Root>
      <InputGroup.Input placeholder="Search pages" aria-label="Search pages" />
      <InputGroup.Addon>
        <SearchIcon />
      </InputGroup.Addon>
      <InputGroup.Addon align="inline-end">
        <Kbd.Root>/</Kbd.Root>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Empty.Description>Need help? <a href="#top">Contact support</a></Empty.Description>
  </Empty.Content>
</Empty.Root>
```

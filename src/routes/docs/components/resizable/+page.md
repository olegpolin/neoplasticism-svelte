---
title: Resizable
description: Accessible resizable panel groups and layouts with keyboard support.
doc: https://www.paneforge.com
api: https://www.paneforge.com/docs/components/pane-group
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal" class="max-w-sm border-3 bg-card">
  <Resizable.Pane defaultSize={50}>
    <div class="flex h-72 items-center justify-center p-6">
      <span class="font-medium">One</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle aria-label="Resize" withHandle />
  <Resizable.Pane defaultSize={50}>
    <Resizable.PaneGroup direction="vertical">
      <Resizable.Pane defaultSize={35}>
        <div class="flex h-full items-center justify-center tone-accent p-6">
          <span class="font-medium">Two</span>
        </div>
      </Resizable.Pane>
      <Resizable.Handle aria-label="Resize" withHandle />
      <Resizable.Pane defaultSize={65}>
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-medium">Three</span>
        </div>
      </Resizable.Pane>
    </Resizable.PaneGroup>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

## About

The `Resizable` component is built on top of [PaneForge](https://github.com/svecosystem/paneforge) by [Huntabyte](https://github.com/huntabyte). Visit the [PaneForge documentation](https://paneforge.com) for all the available props and abilities of the `Resizable` component.

## Installation

<InstallCommand name="resizable" />

## Usage

```svelte
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal">
  <Resizable.Pane>One</Resizable.Pane>
  <Resizable.Handle aria-label="Resize" />
  <Resizable.Pane>Two</Resizable.Pane>
</Resizable.PaneGroup>
```

## Vertical

Use `direction="vertical"` for vertical resizing.

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="vertical" class="min-h-50 max-w-sm border-3 bg-card">
  <Resizable.Pane defaultSize={35}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-medium">Header</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle aria-label="Resize" />
  <Resizable.Pane defaultSize={65}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-medium">Content</span>
    </div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

## Handle

Use the `withHandle` prop on `Resizable.Handle` to show a visible handle.

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal" class="min-h-50 max-w-sm border-3 bg-card">
  <Resizable.Pane defaultSize={35}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-medium">Sidebar</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle aria-label="Resize" withHandle />
  <Resizable.Pane defaultSize={65}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-medium">Content</span>
    </div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

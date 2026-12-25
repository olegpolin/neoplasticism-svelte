---
title: Sonner
description: An opinionated toast component for Svelte.
doc: https://svelte-sonner.vercel.app/
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
  import { Toaster } from '#lib/components/ui/sonner/index.js';
</script>

<Toaster />

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="outline"
  onclick={() =>
    toast('Event has been created', {
      description: 'Sunday, December 3 at 9:00 AM',
      action: {
        label: 'Undo',
        onClick: () => console.info('Undo')
      }
    })}
>
  Show toast
</Button>
```

## About

Sonner is provided by [svelte-sonner](https://svelte-sonner.vercel.app/), a Svelte port of [Sonner](https://sonner.emilkowal.ski/).

## Installation

<InstallCommand name="sonner" />

The component uses [mode-watcher](https://github.com/svecosystem/mode-watcher) to follow the active light or dark theme. See [Dark Mode](/docs/dark-mode) to set it up, or pass your own `theme` prop to `Toaster`.

## Usage

Add `Toaster` once, in your root layout:

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import { Toaster } from '#lib/components/ui/sonner/index.js';

  let { children } = $props();
</script>

<Toaster />
{@render children()}
```

Then call `toast` from anywhere in your app:

```svelte
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button onclick={() => toast('Hello world')}>Show toast</Button>
```

## Types

Use a method such as `toast.success` for each type. `toast.promise` shows a loading state until the promise settles.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap gap-2">
  <Button variant="outline" onclick={() => toast('Event has been created')}>Default</Button>
  <Button variant="outline" onclick={() => toast.success('Event has been created')}>Success</Button>
  <Button
    variant="outline"
    onclick={() => toast.info('Be at the area 10 minutes before the event time')}
  >
    Info
  </Button>
  <Button
    variant="outline"
    onclick={() => toast.warning('Event start time cannot be earlier than 8 AM')}
  >
    Warning
  </Button>
  <Button variant="outline" onclick={() => toast.error('Event has not been created')}>Error</Button>
  <Button
    variant="outline"
    onclick={() => {
      toast.promise<{ name: string }>(
        () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Event' }), 2000)),
        {
          loading: 'Loading...',
          success: (data) => `${data.name} has been created`,
          error: 'Error'
        }
      );
    }}
  >
    Promise
  </Button>
</div>
```

## Description

Pass a `description` for a second line of text.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  onclick={() =>
    toast('Event has been created', {
      description: 'Monday, January 3 at 6:00 PM'
    })}
  variant="outline"
>
  Show toast
</Button>
```

## Close Button

Set `closeButton` on `Toaster` or on a single toast to add a cell that dismisses it.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="outline"
  onclick={() =>
    toast.success('Link copied', { description: 'It works for 7 days.', closeButton: true })}
>
  Show toast
</Button>
```

## Position

Use the `position` prop to change the position of the toast.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';

  const positions = [
    { label: 'Top left', value: 'top-left' },
    { label: 'Top center', value: 'top-center' },
    { label: 'Top right', value: 'top-right' },
    { label: 'Bottom left', value: 'bottom-left' },
    { label: 'Bottom center', value: 'bottom-center' },
    { label: 'Bottom right', value: 'bottom-right' }
  ] as const;
</script>

<div class="flex flex-wrap justify-center gap-2">
  {#each positions as position (position.value)}
    <Button
      variant="outline"
      onclick={() => toast('Event has been created', { position: position.value })}
    >
      {position.label}
    </Button>
  {/each}
</div>
```

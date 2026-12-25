---
title: Dark Mode
description: Follow the system setting and let people switch.
---

The theme has colors for both modes. Dark mode is on when the `html` element has the class `dark`. The [mode-watcher](https://mode-watcher.sveco.dev) package sets it for you.

## Install mode-watcher

```
npm install mode-watcher
```

## Add it to your layout

`ModeWatcher` follows the system setting until someone picks a mode, and remembers that choice.

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import { ModeWatcher } from 'mode-watcher';

  let { children } = $props();
</script>

<ModeWatcher />
{@render children()}
```

## Add a toggle

```svelte run
<script lang="ts">
  import MoonIcon from '@lucide/svelte/icons/moon';
  import SunIcon from '@lucide/svelte/icons/sun';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="outline" size="icon" aria-label="Toggle theme" onclick={toggleMode}>
  <SunIcon class="dark:hidden" />
  <MoonIcon class="hidden dark:block" />
</Button>
```

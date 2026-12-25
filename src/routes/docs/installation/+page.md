---
title: Installation
description: Set up a project, add the theme, then add components.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

## Create a project

Skip this step if you already have a SvelteKit project with Tailwind CSS.

```
npx sv create my-app
cd my-app
npx sv add tailwindcss
```

## Set up shadcn-svelte

Run `init` in your project and accept the defaults:

```
npx shadcn-svelte@latest init --preset b0
```

## Add the theme

The theme holds the colors, the fonts and a few base styles. Every component builds on it, so add it first:

<InstallCommand name="neoplasticism" />

The CLI asks before it changes your stylesheet. It replaces the color variables and installs two fonts, [Jost](https://fontsource.org/fonts/jost) and [Martian Mono](https://fontsource.org/fonts/martian-mono).

## Add components

Every component page shows its own command. This one adds the button:

<InstallCommand name="button" />

The packages and other components it needs are installed too. Then import it:

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button>Save changes</Button>
```

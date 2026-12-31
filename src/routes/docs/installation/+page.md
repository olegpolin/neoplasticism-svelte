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
```

Pick the minimal template, TypeScript and the `tailwindcss` add-on. Then open the folder:

```
cd my-app
```

## Set up shadcn-svelte

Run `init` in your project and accept the defaults. `b0` is the default preset.

```
npx shadcn-svelte@latest init --preset b0
```

## Add the theme

The theme holds the colors, the fonts and a few base styles. Every component builds on it, so add it first:

<InstallCommand name="neoplasticism" />

The CLI asks before it changes your stylesheet. It replaces the color variables and installs two fonts, [Jost](https://fontsource.org/fonts/jost) and [Martian Mono](https://fontsource.org/fonts/martian-mono). You can then delete the line that imports Inter, the font that `init` added.

## Add components

Every component page shows its own command. This one adds the button:

<InstallCommand name="button" />

The packages and other components it needs are installed too. The CLI asks before it replaces a component that you already have. Then import it:

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button>Save changes</Button>
```

`#lib` is the import alias of a new SvelteKit project. If yours uses `$lib`, the CLI changes the imports in the components. Change them in the examples that you copy.

The examples on a component page often use other components too. Add each of those from its own page.

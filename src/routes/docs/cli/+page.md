---
title: CLI
description: Add components and get updates with the shadcn-svelte CLI.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

There is nothing to install. Run the commands in the folder of your project.

## init

Sets up a project. It installs the packages, adds the `cn` helper and creates the color variables.

```
npx shadcn-svelte@latest init --preset b0
```

## add

Adds a component, or the theme, from its URL. The files go into your `ui` folder.

<InstallCommand name="button" />

You can add more than one at once by listing their URLs.

## Update a component

Run `add` again. The CLI asks before it replaces a file that you already have. Commit your work first, so that you can compare the new version with your own changes.

See the [shadcn-svelte CLI docs](https://shadcn-svelte.com/docs/cli) for all commands and options.

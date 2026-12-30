---
title: Navigation Menu
group: Navigation
description: A collection of links for navigating websites.
doc: https://bits-ui.com/docs/components/navigation-menu
api: https://bits-ui.com/docs/components/navigation-menu#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run src="./demo.svelte"

```

## Installation

<InstallCommand name="navigation-menu" />

## Usage

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Item One</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link>Link</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Link Component

Use the `href` prop on `NavigationMenu.Link` to render a link. You can style it like a trigger with `navigationMenuTriggerStyle()`.

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
  import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
</script>

<NavigationMenu.Item>
  <NavigationMenu.Link href="/docs" class={[navigationMenuTriggerStyle(), 'max-sm:px-2']}>
    Documentation
  </NavigationMenu.Link>
</NavigationMenu.Item>
```

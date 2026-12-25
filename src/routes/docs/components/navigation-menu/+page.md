---
title: Navigation Menu
description: A collection of links for navigating websites.
doc: https://bits-ui.com/docs/components/navigation-menu
api: https://bits-ui.com/docs/components/navigation-menu#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import CircleAlertIcon from '@lucide/svelte/icons/circle-alert';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import CircleDashedIcon from '@lucide/svelte/icons/circle-dashed';
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
  import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';

  const components: { title: string; href: string; description: string }[] = [
    {
      title: 'Alert Dialog',
      href: '/docs/components/alert-dialog',
      description:
        'A modal dialog that interrupts the user with important content and expects a response.'
    },
    {
      title: 'Hover Card',
      href: '/docs/components/hover-card',
      description: 'For sighted users to preview content available behind a link.'
    },
    {
      title: 'Progress',
      href: '/docs/components/progress',
      description:
        'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.'
    },
    {
      title: 'Scroll Area',
      href: '/docs/components/scroll-area',
      description: 'Augments native scroll functionality for custom, cross-browser styling.'
    },
    {
      title: 'Tabs',
      href: '/docs/components/tabs',
      description:
        'A set of layered sections of content—known as tab panels—that are displayed one at a time.'
    },
    {
      title: 'Tooltip',
      href: '/docs/components/tooltip',
      description:
        'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.'
    }
  ];
</script>

{#snippet ListItem({ title, content, href }: { title: string; content: string; href: string })}
  <li class="bg-popover">
    <NavigationMenu.Link {href} class="h-full flex-col items-start gap-0 p-4">
      <div class="font-medium">{title}</div>
      <div class="line-clamp-2 text-muted-foreground">{content}</div>
    </NavigationMenu.Link>
  </li>
{/snippet}

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger class="max-sm:px-2">Getting started</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="grid gap-0.5 bg-input md:w-125 md:grid-cols-2">
          <li class="md:row-span-3">
            <NavigationMenu.Link href="/" class="tone-primary h-full flex-col items-start justify-end gap-0 p-4">
              <div class="text-lg/6 font-medium">neoplasticism-svelte</div>
              <div class="text-muted-foreground">Components drawn from De Stijl.</div>
            </NavigationMenu.Link>
          </li>
          {@render ListItem({
            href: '/docs',
            title: 'Introduction',
            content: 'Reusable components built with Tailwind CSS.'
          })}
          {@render ListItem({
            href: '/docs/installation',
            title: 'Installation',
            content: 'How to install dependencies and structure your app.'
          })}
          {@render ListItem({
            href: '/docs/components/typography',
            title: 'Typography',
            content: 'Styles for headings, paragraphs and lists.'
          })}
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item class="hidden md:flex">
      <NavigationMenu.Trigger class="max-sm:px-2">Components</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="grid gap-0.5 bg-input md:w-125 md:grid-cols-2 lg:w-150">
          {#each components as component (component.title)}
            {@render ListItem({
              href: component.href,
              title: component.title,
              content: component.description
            })}
          {/each}
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>With icon</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="grid gap-0.5 bg-input md:w-125 md:grid-cols-3">
          <li class="bg-popover">
            <NavigationMenu.Link href="#top" class="p-4">
              <CircleAlertIcon />
              Backlog
            </NavigationMenu.Link>
          </li>
          <li class="bg-popover">
            <NavigationMenu.Link href="#top" class="p-4">
              <CircleDashedIcon />
              To do
            </NavigationMenu.Link>
          </li>
          <li class="bg-popover">
            <NavigationMenu.Link href="#top" class="p-4">
              <CircleCheckIcon />
              Done
            </NavigationMenu.Link>
          </li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="/docs" class={[navigationMenuTriggerStyle(), 'max-sm:px-2']}>
        Docs
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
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

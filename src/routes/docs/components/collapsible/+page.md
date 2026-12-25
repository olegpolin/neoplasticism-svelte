---
title: Collapsible
description: An interactive component which expands/collapses a panel.
doc: https://bits-ui.com/docs/components/collapsible
api: https://bits-ui.com/docs/components/collapsible#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Order 4189</Card.Title>
    <Card.Description>Shipped on December 21</Card.Description>
  </Card.Header>
  <Collapsible.Root>
    <Collapsible.Trigger>
      {#snippet child({ props })}
        <Button
          {...props}
          variant="ghost"
          size="cell"
          class="w-full aria-expanded:not-hover:bg-transparent"
        >
          Details
          <PlusIcon class="group-aria-expanded/button:hidden" />
          <MinusIcon class="hidden group-aria-expanded/button:block" />
        </Button>
      {/snippet}
    </Collapsible.Trigger>
    <Collapsible.Content class="divide-y-3 border-t-3">
      <Card.Content>
        <p class="font-medium">Address</p>
        <p class="text-muted-foreground">Oudegracht 112, Utrecht</p>
      </Card.Content>
      <Card.Content>
        <p class="font-medium">Items</p>
        <p class="text-muted-foreground">2 chairs, 1 lamp</p>
      </Card.Content>
    </Collapsible.Content>
  </Collapsible.Root>
</Card.Root>
```

## Installation

<InstallCommand name="collapsible" />

## Usage

```svelte
<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
</script>

<Collapsible.Root>
  <Collapsible.Trigger>Can I use this in my project?</Collapsible.Trigger>
  <Collapsible.Content>
    Yes. Free to use for personal and commercial projects. No attribution required.
  </Collapsible.Content>
</Collapsible.Root>
```

## Controlled State

Use `bind:open` to control the state.

```svelte
<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';

  let open = $state(false);
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>Toggle</Collapsible.Trigger>
  <Collapsible.Content>Content</Collapsible.Content>
</Collapsible.Root>
```

## Basic

```svelte run
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Collapsible.Root class="w-full max-w-xs">
  <Collapsible.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline" class="w-full justify-between">
        Product details
        <PlusIcon class="group-aria-expanded/button:hidden" />
        <MinusIcon class="hidden group-aria-expanded/button:block" />
      </Button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Content class="px-4 pt-3 text-sm">
    Oak, oiled by hand. 60 by 60 by 75 cm.
  </Collapsible.Content>
</Collapsible.Root>
```

## Settings Panel

Use a trigger button to reveal additional settings.

```svelte run
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  let isOpen = $state(false);
</script>

<Card.Root class="mx-auto w-full max-w-xs" size="sm">
  <Card.Header>
    <Card.Title>Padding</Card.Title>
    <Card.Description>Set the space inside the element.</Card.Description>
  </Card.Header>
  <Card.Content>
    <Collapsible.Root bind:open={isOpen} class="flex items-start gap-2">
      <Field.Group class="grid w-full grid-cols-2 gap-2">
        <Field.Field>
          <Field.Label for="padding-x" class="sr-only">Padding X</Field.Label>
          <Input id="padding-x" placeholder="0" value={0} />
        </Field.Field>
        <Field.Field>
          <Field.Label for="padding-y" class="sr-only">Padding Y</Field.Label>
          <Input id="padding-y" placeholder="0" value={0} />
        </Field.Field>
        <Collapsible.Content class="col-span-full grid grid-cols-subgrid gap-2">
          <Field.Field>
            <Field.Label for="padding-top" class="sr-only">Padding top</Field.Label>
            <Input id="padding-top" placeholder="0" value={0} />
          </Field.Field>
          <Field.Field>
            <Field.Label for="padding-bottom" class="sr-only">Padding bottom</Field.Label>
            <Input id="padding-bottom" placeholder="0" value={0} />
          </Field.Field>
        </Collapsible.Content>
      </Field.Group>
      <Collapsible.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="outline" size="icon" aria-label="All sides">
            {#if isOpen}
              <MinusIcon />
            {:else}
              <PlusIcon />
            {/if}
          </Button>
        {/snippet}
      </Collapsible.Trigger>
    </Collapsible.Root>
  </Card.Content>
</Card.Root>
```

## File Tree

Use nested collapsibles to build a file tree.

```svelte run
<script lang="ts">
  import FileIcon from '@lucide/svelte/icons/file';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  type FileTreeItem = { name: string; items?: FileTreeItem[] };

  const fileTree: FileTreeItem[] = [
    {
      name: 'components',
      items: [
        {
          name: 'ui',
          items: [{ name: 'button.svelte' }, { name: 'card.svelte' }, { name: 'dialog.svelte' }]
        },
        { name: 'login-form.svelte' }
      ]
    },
    { name: 'hooks', items: [{ name: 'use-debounce.svelte.ts' }] },
    { name: 'lib', items: [{ name: 'utils.ts' }, { name: 'api.ts' }] },
    { name: 'app.html' },
    { name: 'package.json' }
  ];
</script>

{#snippet treeItem({ name, items }: FileTreeItem)}
  {#if items}
    <Collapsible.Root open={name === 'components'}>
      <Collapsible.Trigger>
        {#snippet child({ props })}
          <Button
            {...props}
            variant="ghost"
            class="w-full justify-start aria-expanded:not-hover:bg-transparent"
          >
            <PlusIcon class="group-aria-expanded/button:hidden" />
            <MinusIcon class="hidden group-aria-expanded/button:block" />
            {name}
          </Button>
        {/snippet}
      </Collapsible.Trigger>
      <Collapsible.Content class="ps-6">
        {#each items as item (item.name)}
          {@render treeItem(item)}
        {/each}
      </Collapsible.Content>
    </Collapsible.Root>
  {:else}
    <Button variant="ghost" class="w-full justify-start font-normal">
      <FileIcon />
      {name}
    </Button>
  {/if}
{/snippet}

<Card.Root class="w-full max-w-xs">
  <Card.Header>
    <Card.Title>Files</Card.Title>
  </Card.Header>
  <Card.Content class="px-2 py-2">
    {#each fileTree as item (item.name)}
      {@render treeItem(item)}
    {/each}
  </Card.Content>
</Card.Root>
```

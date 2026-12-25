---
title: Item
description: A versatile component for displaying content with media, title, description, and actions.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import BadgeCheckIcon from '@lucide/svelte/icons/badge-check';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-6">
  <Item.Root variant="outline">
    <Item.Content>
      <Item.Title>Studio Utrecht</Item.Title>
      <Item.Description>5 people, 12 projects</Item.Description>
    </Item.Content>
    <Item.Actions>
      <Button variant="outline" size="sm">Action</Button>
    </Item.Actions>
  </Item.Root>
  <Item.Root variant="outline" size="sm">
    {#snippet child({ props })}
      <a href="#top" {...props}>
        <Item.Media>
          <BadgeCheckIcon class="size-5" />
        </Item.Media>
        <Item.Content>
          <Item.Title>Your profile has been verified.</Item.Title>
        </Item.Content>
        <Item.Actions>
          <ChevronRightIcon class="size-4" />
        </Item.Actions>
      </a>
    {/snippet}
  </Item.Root>
</div>
```

The `Item` component is a straightforward flex container that can house nearly any type of content. Use it to display a title, description, and actions. Group it with the `Item.Group` component to create a list of items.

## Installation

<InstallCommand name="item" />

## Usage

```svelte
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Root>
  <Item.Header>Item Header</Item.Header>
  <Item.Media />
  <Item.Content>
    <Item.Title>Item</Item.Title>
    <Item.Description>Item</Item.Description>
  </Item.Content>
  <Item.Actions />
  <Item.Footer>Item Footer</Item.Footer>
</Item.Root>
```

## Item vs Field

Use Field if you need to display a form input such as a checkbox, input, radio, or select.

If you only need to display content such as a title, description, and actions, use `Item`.

## Variant

Use the `variant` prop to change the visual style of the item.

```svelte run
<script lang="ts">
  import InboxIcon from '@lucide/svelte/icons/inbox';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-6">
  <Item.Root>
    <Item.Media variant="icon">
      <InboxIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>Default</Item.Title>
      <Item.Description>No background and no border.</Item.Description>
    </Item.Content>
  </Item.Root>
  <Item.Root variant="outline">
    <Item.Media variant="icon">
      <InboxIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>Outline</Item.Title>
      <Item.Description>White, with a border.</Item.Description>
    </Item.Content>
  </Item.Root>
  <Item.Root variant="muted">
    <Item.Media variant="icon">
      <InboxIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>Muted</Item.Title>
      <Item.Description>Gray, for secondary content.</Item.Description>
    </Item.Content>
  </Item.Root>
</div>
```

## Size

Use the `size` prop to change the size of the item. Available sizes are `default`, `sm`, and `xs`.

```svelte run
<script lang="ts">
  import InboxIcon from '@lucide/svelte/icons/inbox';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-6">
  <Item.Root variant="outline">
    <Item.Media variant="icon">
      <InboxIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>Default</Item.Title>
      <Item.Description>The standard size for most use cases.</Item.Description>
    </Item.Content>
  </Item.Root>
  <Item.Root variant="outline" size="sm">
    <Item.Media variant="icon">
      <InboxIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>Small</Item.Title>
      <Item.Description>A compact size for dense layouts.</Item.Description>
    </Item.Content>
  </Item.Root>
  <Item.Root variant="outline" size="xs">
    <Item.Media variant="icon">
      <InboxIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>Extra small</Item.Title>
      <Item.Description>The most compact size available.</Item.Description>
    </Item.Content>
  </Item.Root>
</div>
```

## Icon

Use `Item.Media` with `variant="icon"` to display an icon.

```svelte run
<script lang="ts">
  import ShieldAlertIcon from '@lucide/svelte/icons/shield-alert';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex w-full max-w-lg flex-col gap-6">
  <Item.Root variant="outline">
    <Item.Media variant="icon">
      <ShieldAlertIcon />
    </Item.Media>
    <Item.Content>
      <Item.Title>New sign-in</Item.Title>
      <Item.Description>From an unknown device in Rotterdam.</Item.Description>
    </Item.Content>
    <Item.Actions>
      <Button size="sm" variant="outline">Review</Button>
    </Item.Actions>
  </Item.Root>
</div>
```

## Avatar

Place one or more avatars in `Item.Media`.

```svelte run
<script lang="ts">
  import Plus from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex w-full max-w-lg flex-col gap-6">
  <Item.Root variant="outline">
    <Item.Media>
      <Avatar.Root size="lg">
        <Avatar.Fallback>EF</Avatar.Fallback>
      </Avatar.Root>
    </Item.Media>
    <Item.Content>
      <Item.Title>Emma Fischer</Item.Title>
      <Item.Description>Last seen 5 months ago</Item.Description>
    </Item.Content>
    <Item.Actions>
      <Button size="icon-sm" variant="outline" aria-label="Invite">
        <Plus />
      </Button>
    </Item.Actions>
  </Item.Root>
  <Item.Root variant="outline">
    <Item.Media>
      <Avatar.Group>
        <Avatar.Root class="hidden sm:flex">
          <Avatar.Fallback>AB</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root class="hidden sm:flex">
          <Avatar.Fallback>CD</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root>
          <Avatar.Fallback>EF</Avatar.Fallback>
        </Avatar.Root>
      </Avatar.Group>
    </Item.Media>
    <Item.Content>
      <Item.Title>Project team</Item.Title>
      <Item.Description>Three people can edit this project.</Item.Description>
    </Item.Content>
    <Item.Actions>
      <Button size="sm" variant="outline">Invite</Button>
    </Item.Actions>
  </Item.Root>
</div>
```

## Image

Use `Item.Media` with `variant="image"` to display an image.

```svelte run
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';

  // Inline placeholders, so the example needs no remote files.
  const placeholder = (color: string) =>
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M0 0h48v48H0z"/><path fill="#fff" d="M2 2h13v27H2zM2 31h13v15H2zM17 31h29v15H17z"/><path fill="${color}" d="M17 2h29v27H17z"/></svg>`
    );

  const music = [
    { title: 'City Lights', artist: 'Neon Dreams', duration: '3:45', cover: placeholder('#d8120b') },
    { title: 'Coffee Shop', artist: 'The Morning Brew', duration: '4:05', cover: placeholder('#1b3a98') },
    { title: 'Digital Rain', artist: 'Cyber Symphony', duration: '3:30', cover: placeholder('#f7c600') }
  ];
</script>

<Item.Group role="group" class="max-w-md">
  {#each music as song (song.title)}
    <Item.Root variant="outline">
      {#snippet child({ props })}
        <a href="#top" {...props}>
          <Item.Media variant="image">
            <img src={song.cover} alt="" />
          </Item.Media>
          <Item.Content>
            <Item.Title>{song.title}</Item.Title>
            <Item.Description>{song.artist}</Item.Description>
          </Item.Content>
          <Item.Content>
            <Item.Description class="tabular-nums">{song.duration}</Item.Description>
          </Item.Content>
        </a>
      {/snippet}
    </Item.Root>
  {/each}
</Item.Group>
```

## Group

Use `Item.Group` to group related items together. Outlined items share the line between them. For items without a border, put an `Item.Separator` between them.

```svelte run
<script lang="ts">
  import Plus from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const people = [
    { name: 'Anna Berg', email: 'anna@example.com' },
    { name: 'Carl Dahl', email: 'carl@example.com' },
    { name: 'Emma Fischer', email: 'emma@example.com' }
  ];
</script>

<Item.Group class="max-w-sm">
  {#each people as person (person.name)}
    <Item.Root variant="outline" role="listitem">
      <Item.Media>
        <Avatar.Root>
          <Avatar.Fallback>{person.name.charAt(0)}</Avatar.Fallback>
        </Avatar.Root>
      </Item.Media>
      <Item.Content>
        <Item.Title>{person.name}</Item.Title>
        <Item.Description>{person.email}</Item.Description>
      </Item.Content>
      <Item.Actions>
        <Button variant="ghost" size="icon" aria-label="Add {person.name}">
          <Plus />
        </Button>
      </Item.Actions>
    </Item.Root>
  {/each}
</Item.Group>
```

## Header

Use `Item.Header` to add a header above the item content.

```svelte run
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';

  const plans = [
    { name: 'Small', description: 'One person, three projects.', tone: 'tone-destructive' },
    { name: 'Medium', description: 'Five people, no limits.', tone: 'tone-accent' },
    { name: 'Large', description: 'Your whole company.', tone: 'tone-primary' }
  ];
</script>

<Item.Group class="grid gap-0.75 border-3 bg-border sm:grid-cols-3">
  {#each plans as plan (plan.name)}
    <Item.Root role="listitem" class="content-start bg-card">
      <Item.Header class="-mx-6 -mt-4 basis-[calc(100%+--spacing(12))] border-b-3">
        <div class="{plan.tone} h-28 w-full"></div>
      </Item.Header>
      <Item.Content>
        <Item.Title>{plan.name}</Item.Title>
        <Item.Description>{plan.description}</Item.Description>
      </Item.Content>
    </Item.Root>
  {/each}
</Item.Group>
```

## Link

Use the `child` snippet to render the item as a link. The hover and focus states will be applied to the anchor element.

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import ExternalLinkIcon from '@lucide/svelte/icons/external-link';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  <Item.Root>
    {#snippet child({ props })}
      <a href="#top" {...props}>
        <Item.Content>
          <Item.Title>Visit our documentation</Item.Title>
          <Item.Description>Install the components and pick a theme.</Item.Description>
        </Item.Content>
        <Item.Actions>
          <ChevronRightIcon class="size-4" />
        </Item.Actions>
      </a>
    {/snippet}
  </Item.Root>
  <Item.Root variant="outline">
    {#snippet child({ props })}
      <a href="#top" target="_blank" rel="noopener noreferrer" {...props}>
        <Item.Content>
          <Item.Title>Source code</Item.Title>
          <Item.Description>Opens in a new tab.</Item.Description>
        </Item.Content>
        <Item.Actions>
          <ExternalLinkIcon class="size-4" />
        </Item.Actions>
      </a>
    {/snippet}
  </Item.Root>
</div>
```

```svelte
<Item.Root>
  {#snippet child({ props })}
    <a href="/dashboard" {...props}>
      <Item.Media variant="icon">
        <HomeIcon />
      </Item.Media>
      <Item.Content>
        <Item.Title>Dashboard</Item.Title>
        <Item.Description>Overview of your account and activity.</Item.Description>
      </Item.Content>
    </a>
  {/snippet}
</Item.Root>
```

## Dropdown

```svelte run
<script lang="ts">
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const people = [
    { name: 'Anna Berg', email: 'anna@example.com' },
    { name: 'Carl Dahl', email: 'carl@example.com' },
    { name: 'Emma Fischer', email: 'emma@example.com' }
  ];
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline">
        Select <ChevronDown />
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-auto" align="end">
    <DropdownMenu.Group>
      {#each people as person (person.name)}
        <DropdownMenu.Item>
          <Item.Root size="xs">
            <Item.Media>
              <Avatar.Root>
                <Avatar.Fallback>{person.name.charAt(0)}</Avatar.Fallback>
              </Avatar.Root>
            </Item.Media>
            <Item.Content>
              <Item.Title>{person.name}</Item.Title>
              <Item.Description>{person.email}</Item.Description>
            </Item.Content>
          </Item.Root>
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

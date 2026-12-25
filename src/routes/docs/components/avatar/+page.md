---
title: Avatar
description: An image element with a fallback for representing the user.
doc: https://bits-ui.com/docs/components/avatar
api: https://bits-ui.com/docs/components/avatar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const people = ['TH', 'BS', 'VL', 'MM'];
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header class="tone-accent">
    <Card.Title>Team</Card.Title>
    <Card.Description>8 people, 5 seats in use</Card.Description>
    <Avatar.Group class="mt-8">
      {#each people as person (person)}
        <Avatar.Root size="lg">
          <Avatar.Fallback class="bg-card text-card-foreground">{person}</Avatar.Fallback>
        </Avatar.Root>
      {/each}
      <Avatar.GroupCount>+4</Avatar.GroupCount>
    </Avatar.Group>
  </Card.Header>
  <Card.Footer>
    <Button size="cell">Invite people</Button>
  </Card.Footer>
</Card.Root>
```

## Installation

<InstallCommand name="avatar" />

## Usage

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="/avatar.png" alt="Anna Berg" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar.Root>
```

## Image

An avatar with an image and a fallback. The fallback shows until the image loads, or when it fails to.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';

  // An inline placeholder, so the example needs no remote file.
  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M0 0h16v16H0z"/><path fill="#fff" d="M0 0h5v4H0zM0 5h5v4H0zM6 10h7v6H6z"/><path fill="#d8120b" d="M6 0h10v9H6z"/><path fill="#1b3a98" d="M0 10h5v6H0z"/><path fill="#f7c600" d="M14 10h2v6h-2z"/></svg>'
    );
</script>

<Avatar.Root>
  <Avatar.Image src={image} alt="Anna Berg" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar.Root>
```

## Badge

Use the `Avatar.Badge` component to add a badge to the avatar. The badge is positioned at the bottom right of the avatar.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Fallback>AB</Avatar.Fallback>
  <Avatar.Badge class="bg-accent" />
</Avatar.Root>
```

Use the `class` prop to change the color or size of the badge:

```svelte
<Avatar.Root>
  <Avatar.Fallback>AB</Avatar.Fallback>
  <Avatar.Badge class="bg-accent" />
</Avatar.Root>
```

## Badge with Icon

You can also use an icon inside `<Avatar.Badge>`.

```svelte run
<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Fallback>GH</Avatar.Fallback>
  <Avatar.Badge>
    <PlusIcon />
  </Avatar.Badge>
</Avatar.Root>
```

## Avatar Group

Use the `Avatar.Group` component to add a group of avatars, and `Avatar.GroupCount` to show how many more there are.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Group>
  <Avatar.Root>
    <Avatar.Fallback>AB</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>CD</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>EF</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.GroupCount>+3</Avatar.GroupCount>
</Avatar.Group>
```

## Avatar Group with Icon

You can also use an icon inside `<Avatar.GroupCount>`.

```svelte run
<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Group>
  <Avatar.Root>
    <Avatar.Fallback>AB</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>CD</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>EF</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.GroupCount>
    <PlusIcon />
  </Avatar.GroupCount>
</Avatar.Group>
```

## Sizes

Use the `size` prop to change the size of the avatar.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Avatar.Root size="sm">
    <Avatar.Fallback>AB</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>AB</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root size="lg">
    <Avatar.Fallback>AB</Avatar.Fallback>
  </Avatar.Root>
</div>
```

## Dropdown

You can use the `Avatar` component as a trigger for a dropdown menu.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="ghost" size="icon" aria-label="Account">
        <Avatar.Root>
          <Avatar.Fallback>AB</Avatar.Fallback>
        </Avatar.Root>
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-32">
    <DropdownMenu.Group>
      <DropdownMenu.Item>Profile</DropdownMenu.Item>
      <DropdownMenu.Item>Billing</DropdownMenu.Item>
      <DropdownMenu.Item>Settings</DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Group>
      <DropdownMenu.Item variant="destructive">Log out</DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

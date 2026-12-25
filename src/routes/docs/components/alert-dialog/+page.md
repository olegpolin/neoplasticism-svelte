---
title: Alert Dialog
description: A modal dialog that interrupts the user with important content and expects a response.
doc: https://bits-ui.com/docs/components/alert-dialog
api: https://bits-ui.com/docs/components/alert-dialog#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'outline' })}>
    Show dialog
  </AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>
        This action cannot be undone. This will permanently delete your account from our servers.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action>Continue</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Installation

<InstallCommand name="alert-dialog" />

## Usage

```svelte
<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger>Open</AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action>Continue</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Small

Use the `size="sm"` prop to make the alert dialog smaller.

```svelte run
<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'outline' })}>
    Show dialog
  </AlertDialog.Trigger>
  <AlertDialog.Content size="sm">
    <AlertDialog.Header>
      <AlertDialog.Title>Allow accessory to connect?</AlertDialog.Title>
      <AlertDialog.Description>
        Do you want to allow the USB accessory to connect to this device?
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Don't allow</AlertDialog.Cancel>
      <AlertDialog.Action>Allow</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Media

Use the `AlertDialog.Media` component to add a colored cell with an icon next to the title.

```svelte run
<script lang="ts">
  import CircleFadingPlusIcon from '@lucide/svelte/icons/circle-fading-plus';
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'outline' })}>
    Share project
  </AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Media>
        <CircleFadingPlusIcon />
      </AlertDialog.Media>
      <AlertDialog.Title>Share this project?</AlertDialog.Title>
      <AlertDialog.Description>
        Anyone with the link will be able to view and edit this project.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action>Share</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Small with Media

Combine `size="sm"` with `AlertDialog.Media`.

```svelte run
<script lang="ts">
  import BluetoothIcon from '@lucide/svelte/icons/bluetooth';
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'outline' })}>
    Show dialog
  </AlertDialog.Trigger>
  <AlertDialog.Content size="sm">
    <AlertDialog.Header>
      <AlertDialog.Media>
        <BluetoothIcon />
      </AlertDialog.Media>
      <AlertDialog.Title>Allow accessory to connect?</AlertDialog.Title>
      <AlertDialog.Description>
        Do you want to allow the USB accessory to connect to this device?
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Don't allow</AlertDialog.Cancel>
      <AlertDialog.Action>Allow</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Destructive

Use `variant="destructive"` on `AlertDialog.Action` and give the media cell the same color.

```svelte run
<script lang="ts">
  import Trash2Icon from '@lucide/svelte/icons/trash-2';
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'destructive' })}>
    Delete chat
  </AlertDialog.Trigger>
  <AlertDialog.Content size="sm">
    <AlertDialog.Header>
      <AlertDialog.Media class="bg-destructive text-destructive-foreground">
        <Trash2Icon />
      </AlertDialog.Media>
      <AlertDialog.Title>Delete chat?</AlertDialog.Title>
      <AlertDialog.Description>
        You can't undo this. Files you shared stay in your <a href="#top">library</a>.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action variant="destructive">Delete</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

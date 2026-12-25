---
title: Dialog
description: A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.
doc: https://bits-ui.com/docs/components/dialog
api: https://bits-ui.com/docs/components/dialog#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Dialog.Root>
  <form>
    <Dialog.Trigger type="button" class={buttonVariants({ variant: 'outline' })}>
      Open dialog
    </Dialog.Trigger>
    <Dialog.Content class="sm:max-w-sm">
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile here. Click save when you're done.
        </Dialog.Description>
      </Dialog.Header>
      <Field.Group>
        <Field.Field>
          <Label for="name-1">Name</Label>
          <Input id="name-1" name="name" defaultValue="Truus Hofman" />
        </Field.Field>
        <Field.Field>
          <Label for="username-1">Username</Label>
          <Input id="username-1" name="username" defaultValue="@truus" />
        </Field.Field>
      </Field.Group>
      <Dialog.Footer>
        <Dialog.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Dialog.Close>
        <Button type="submit">Save changes</Button>
      </Dialog.Footer>
    </Dialog.Content>
  </form>
</Dialog.Root>
```

## Installation

<InstallCommand name="dialog" />

## Usage

```svelte
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Are you absolutely sure?</Dialog.Title>
      <Dialog.Description>
        This action cannot be undone. This will permanently delete your account and remove your data
        from our servers.
      </Dialog.Description>
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
```

## Custom Close Button

Replace the default close control with your own button.

```svelte run
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>Share</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Share link</Dialog.Title>
      <Dialog.Description>Anyone with this link can view the project.</Dialog.Description>
    </Dialog.Header>
    <div>
      <Label for="link" class="sr-only">Link</Label>
      <Input id="link" value="https://example.com/share/4f2a" readonly />
    </div>
    <Dialog.Footer>
      <Dialog.Close class={buttonVariants()}>Done</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## No Close Button

Use `showCloseButton={false}` to hide the close button.

```svelte run
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>No close button</Dialog.Trigger>
  <Dialog.Content showCloseButton={false}>
    <Dialog.Header>
      <Dialog.Title>Import finished</Dialog.Title>
      <Dialog.Description>
        All 24 files are in your library. Click outside or press Escape to close.
      </Dialog.Description>
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
```

## Sticky Footer

Keep actions visible while the content scrolls. Negative margins let the scrolling cell fill the space between the lines.

```svelte run
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const terms = [
    ['Orders', 'An order is final once you receive the confirmation email. We print each poster to order, so changes are possible until printing starts, usually within one business day.'],
    ['Delivery', 'Posters ship flat in recycled board. Delivery takes three to five business days in Europe and up to two weeks elsewhere. You can follow the parcel from your account.'],
    ['Returns', 'Send a poster back within 30 days for a full refund. It has to be in its original packaging. Damaged in transit? Send us a photo and we will print a new one.'],
    ['Payment', 'You pay when the order is placed. We accept cards, iDEAL and bank transfer. Invoices for companies are due within 14 days.'],
    ['Copyright', 'You own the print, not the design. Hanging it in an office, a shop or a school is fine. Copying or reselling the image is not.'],
    ['Privacy', 'We keep your address for as long as the law asks for invoices to be kept. We never share it with anyone except the carrier.']
  ];
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>Sticky footer</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Terms of sale</Dialog.Title>
      <Dialog.Description>Read these before you place your order.</Dialog.Description>
    </Dialog.Header>
    <div class="-m-6 grid max-h-[50vh] gap-4 overflow-y-auto p-6">
      {#each terms as [title, text] (title)}
        <div>
          <h3 class="font-medium">{title}</h3>
          <p class="text-muted-foreground">{text}</p>
        </div>
      {/each}
    </div>
    <Dialog.Footer>
      <Dialog.Close class={buttonVariants({ variant: 'outline' })}>Decline</Dialog.Close>
      <Dialog.Close class={buttonVariants()}>Accept</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Scrollable Content

Long content can scroll while the header stays in view.

```svelte run
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const terms = [
    ['Orders', 'An order is final once you receive the confirmation email. We print each poster to order, so changes are possible until printing starts, usually within one business day.'],
    ['Delivery', 'Posters ship flat in recycled board. Delivery takes three to five business days in Europe and up to two weeks elsewhere. You can follow the parcel from your account.'],
    ['Returns', 'Send a poster back within 30 days for a full refund. It has to be in its original packaging. Damaged in transit? Send us a photo and we will print a new one.'],
    ['Payment', 'You pay when the order is placed. We accept cards, iDEAL and bank transfer. Invoices for companies are due within 14 days.'],
    ['Copyright', 'You own the print, not the design. Hanging it in an office, a shop or a school is fine. Copying or reselling the image is not.'],
    ['Privacy', 'We keep your address for as long as the law asks for invoices to be kept. We never share it with anyone except the carrier.']
  ];
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>Scrollable content</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Terms of sale</Dialog.Title>
      <Dialog.Description>Last changed on December 1.</Dialog.Description>
    </Dialog.Header>
    <div class="-m-6 grid max-h-[50vh] gap-4 overflow-y-auto p-6">
      {#each terms as [title, text] (title)}
        <div>
          <h3 class="font-medium">{title}</h3>
          <p class="text-muted-foreground">{text}</p>
        </div>
      {/each}
    </div>
  </Dialog.Content>
</Dialog.Root>
```

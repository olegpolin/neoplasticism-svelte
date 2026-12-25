---
title: Drawer
description: A drawer component for Svelte.
doc: https://github.com/huntabyte/vaul-svelte
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
  import { Toaster } from '#lib/components/ui/sonner/index.js';
</script>

<Toaster />

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
  import { IsMobile } from '#lib/registry/hooks/is-mobile.svelte.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';

  const deliveryTimes = [
    {
      value: 'asap',
      id: 'delivery-asap',
      label: 'As soon as possible',
      description: '25–35 min · Driver assigned now',
      badge: 'Fastest'
    },
    {
      value: '5-00',
      id: 'delivery-5-00',
      label: '5:00 PM – 5:15 PM',
      description: 'Prep starts at 4:45 PM'
    },
    {
      value: '5-30',
      id: 'delivery-5-30',
      label: '5:30 PM – 5:45 PM',
      description: "Good if you're heading home"
    },
    {
      value: '6-00',
      id: 'delivery-6-00',
      label: '6:00 PM – 6:15 PM',
      description: 'Most popular · High demand'
    },
    {
      value: '6-30',
      id: 'delivery-6-30',
      label: '6:30 PM – 6:45 PM',
      description: 'Last slot before the kitchen closes'
    }
  ];

  let open = $state(false);
  let deliveryTime = $state('asap');
  const isMobile = new IsMobile();

  function handleConfirm() {
    const selected = deliveryTimes.find((time) => time.value === deliveryTime);

    if (!selected) {
      return;
    }

    open = false;
    toast('Delivery time confirmed', {
      description: selected.label
    });
  }
</script>

<Drawer.Root bind:open direction={isMobile.current ? 'bottom' : 'right'}>
  <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Open drawer</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Pick a delivery time</Drawer.Title>
      <Drawer.Description>Choose when your order should arrive.</Drawer.Description>
    </Drawer.Header>
    <div class="flex-1 overflow-y-auto p-6">
      <RadioGroup.Root bind:value={deliveryTime}>
        {#each deliveryTimes as time (time.value)}
          <Field.Label for={time.id}>
            <Field.Field orientation="horizontal" role="presentation">
              <Field.Content>
                <Field.Title class="flex items-center gap-2">
                  {time.label}
                  {#if time.badge}
                    <Badge variant="secondary">{time.badge}</Badge>
                  {/if}
                </Field.Title>
                <Field.Description>{time.description}</Field.Description>
              </Field.Content>
              <RadioGroup.Item value={time.value} id={time.id} />
            </Field.Field>
          </Field.Label>
        {/each}
      </RadioGroup.Root>
    </div>
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Drawer.Close>
      <Button onclick={handleConfirm}>Confirm time</Button>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## About

Drawer is built on [Vaul Svelte](https://vaul-svelte.com), a Svelte port of [Vaul](https://vaul.emilkowal.ski).

## Installation

<InstallCommand name="drawer" />

## Usage

```svelte
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Drawer.Root>
  <Drawer.Trigger>Open</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Are you absolutely sure?</Drawer.Title>
      <Drawer.Description>This action cannot be undone.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Drawer.Close>
      <Button>Submit</Button>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Position

Use the `direction` prop to set the side of the drawer.

Available options are `top`, `right`, `bottom`, and `left`.

```svelte run
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Drawer.Root direction="left">
  <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Open left drawer</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Move goal</Drawer.Title>
      <Drawer.Description>Set your daily activity goal.</Drawer.Description>
    </Drawer.Header>
    <div class="flex-1 p-6">
      <p class="text-5xl font-medium tabular-nums">350</p>
      <p class="text-muted-foreground">Calories a day</p>
    </div>
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants()}>Close</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Nested

Open drawers from inside another drawer using `<Drawer.NestedRoot />`. Parent drawers stay mounted and stack behind the frontmost drawer.

```svelte run
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { IsMobile } from '#lib/registry/hooks/is-mobile.svelte.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const isMobile = new IsMobile();
  const direction = $derived(isMobile.current ? 'bottom' : 'right');
</script>

{#snippet body(depth: string)}
  <p class="flex-1 p-6 text-5xl font-medium">{depth}</p>
{/snippet}

<Drawer.Root {direction}>
  <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Open drawer</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Drawer</Drawer.Title>
      <Drawer.Description>Open another drawer from the same direction.</Drawer.Description>
    </Drawer.Header>
    {@render body('1')}
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants({ variant: 'outline' })}>Close</Drawer.Close>
      <Drawer.NestedRoot {direction}>
        <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>
          Open nested drawer
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Nested drawer</Drawer.Title>
            <Drawer.Description>
              The parent drawer stays mounted behind this one.
            </Drawer.Description>
          </Drawer.Header>
          {@render body('2')}
          <Drawer.Footer>
            <Drawer.Close class={buttonVariants({ variant: 'outline' })}>Close</Drawer.Close>
            <Drawer.NestedRoot {direction}>
              <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>
                Open third drawer
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Third drawer</Drawer.Title>
                  <Drawer.Description>Two drawers are stacked behind this one.</Drawer.Description>
                </Drawer.Header>
                {@render body('3')}
                <Drawer.Footer>
                  <Drawer.Close class={buttonVariants({ variant: 'outline' })}>Close</Drawer.Close>
                  <Drawer.NestedRoot {direction}>
                    <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>
                      Open fourth drawer
                    </Drawer.Trigger>
                    <Drawer.Content>
                      <Drawer.Header>
                        <Drawer.Title>Fourth drawer</Drawer.Title>
                        <Drawer.Description>
                          This is the frontmost drawer in the stack.
                        </Drawer.Description>
                      </Drawer.Header>
                      {@render body('4')}
                      <Drawer.Footer>
                        <Drawer.Close class={buttonVariants({ variant: 'outline' })}>
                          Close
                        </Drawer.Close>
                      </Drawer.Footer>
                    </Drawer.Content>
                  </Drawer.NestedRoot>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer.NestedRoot>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer.NestedRoot>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Non Modal

Set `modal={false}` to allow interaction with the rest of the page while the drawer is open. Clicking outside a non-modal drawer does not close it.

```svelte run
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Drawer.Root modal={false} direction="right">
  <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Non-modal</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Notes</Drawer.Title>
    </Drawer.Header>
    <p class="flex-1 p-6">The page behind this drawer still scrolls and responds to clicks.</p>
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants()}>Close</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Snap Points

Use `snapPoints` to snap a drawer to preset heights. Numbers between `0` and `1` represent fractions of the viewport. String values support `px` units. Snap points apply to vertical drawers.

Track the active snap point with `bind:activeSnapPoint`.

```svelte run
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const SNAP_POINTS = ['496px', 1];

  let snapPoint = $state<string | number | null>(SNAP_POINTS[0]);

  const stops = [
    ['09:12', 'Utrecht Centraal'],
    ['09:19', 'Bunnik'],
    ['09:26', 'Driebergen-Zeist'],
    ['09:31', 'Maarn'],
    ['09:40', 'Veenendaal-De Klomp'],
    ['09:48', 'Ede-Wageningen'],
    ['09:54', 'Wolfheze'],
    ['09:59', 'Oosterbeek'],
    ['10:05', 'Arnhem Centraal']
  ];
</script>

<Drawer.Root snapPoints={SNAP_POINTS} bind:activeSnapPoint={snapPoint}>
  <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Open snap drawer</Drawer.Trigger>
  <Drawer.Content class="h-full data-[vaul-drawer-direction=bottom]:max-h-[97%]">
    <Drawer.Header>
      <Drawer.Title>Utrecht to Arnhem</Drawer.Title>
      <Drawer.Description>9 stops, 53 minutes. Drag up to see them all.</Drawer.Description>
    </Drawer.Header>
    <ul class="flex-1 overflow-y-auto px-6 py-3">
      {#each stops as [time, stop] (time)}
        <li class="flex gap-6 border-foreground/15 py-3 not-last:border-b">
          <span class="text-muted-foreground tabular-nums">{time}</span>
          {stop}
        </li>
      {/each}
    </ul>
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants()}>Close</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Responsive

You can combine the `Dialog` and `Drawer` components to create a responsive dialog. This renders a `Dialog` component on desktop and a `Drawer` on mobile.

```svelte run
<script lang="ts">
  import { MediaQuery } from 'svelte/reactivity';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';

  let open = $state(false);
  const isDesktop = new MediaQuery('(min-width: 768px)');

  const id = $props.id();
</script>

{#if isDesktop.current}
  <Dialog.Root bind:open>
    <Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>Edit profile</Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile here. Click save when you're done.
        </Dialog.Description>
      </Dialog.Header>
      <form id="profile-{id}" class="grid gap-6">
        <div class="grid gap-2">
          <Label for="email-{id}">Email</Label>
          <Input type="email" id="email-{id}" value="anna@example.com" />
        </div>
        <div class="grid gap-2">
          <Label for="username-{id}">Username</Label>
          <Input id="username-{id}" value="annaberg" />
        </div>
      </form>
      <Dialog.Footer>
        <Button type="submit" form="profile-{id}">Save changes</Button>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
{:else}
  <Drawer.Root bind:open>
    <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Edit profile</Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Header>
        <Drawer.Title>Edit profile</Drawer.Title>
        <Drawer.Description>
          Make changes to your profile here. Click save when you're done.
        </Drawer.Description>
      </Drawer.Header>
      <form id="profile-{id}" class="grid gap-6 p-6">
        <div class="grid gap-2">
          <Label for="email-{id}">Email</Label>
          <Input type="email" id="email-{id}" value="anna@example.com" />
        </div>
        <div class="grid gap-2">
          <Label for="username-{id}">Username</Label>
          <Input id="username-{id}" value="annaberg" />
        </div>
      </form>
      <Drawer.Footer>
        <Button type="submit" form="profile-{id}">Save changes</Button>
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer.Root>
{/if}
```

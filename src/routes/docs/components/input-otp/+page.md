---
title: Input OTP
description: Accessible one-time password component with copy-paste functionality.
doc: https://bits-ui.com/docs/components/pin-input
api: https://bits-ui.com/docs/components/pin-input#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';

  let value = $state('123456');
</script>

<InputOTP.Root aria-label="One-time password" maxlength={6} bind:value>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## About

Input OTP is built on the [Pin Input](https://bits-ui.com/docs/components/pin-input) from Bits UI.

## Installation

<InstallCommand name="input-otp" />

## Usage

```svelte
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root aria-label="One-time password" maxlength={6}>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 3) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(3, 6) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Pattern

Use the `pattern` prop to define a custom pattern for the OTP input.

```svelte run
<script lang="ts">
  import { REGEXP_ONLY_DIGITS } from 'bits-ui';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<Field.Field class="w-fit">
  <Field.Label for="digits-only">Digits only</Field.Label>
  <InputOTP.Root inputId="digits-only" maxlength={6} pattern={REGEXP_ONLY_DIGITS}>
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells as cell (cell)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
</Field.Field>
```

## Separator

Use the `<InputOTP.Separator />` component to add a separator between input groups.

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root aria-label="One-time password" maxlength={6}>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 2) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(2, 4) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(4, 6) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Disabled

Use the `disabled` prop to disable the input.

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root aria-label="One-time password" id="otp-disabled" maxlength={6} disabled value="123456">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 3) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(3, 6) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Controlled

Use `bind:value` to control the input value.

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';

  let value = $state('');
</script>

<div class="grid gap-2">
  <InputOTP.Root aria-label="One-time password" maxlength={6} bind:value>
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells.slice(0, 6) as cell (cell)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
  <div class="text-center text-sm">
    {value === '' ? 'Enter your one-time password.' : `You entered: ${value}`}
  </div>
</div>
```

## Invalid

Use `aria-invalid` on the slots to show an error state.

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';

  let value = $state('000000');
</script>

<InputOTP.Root aria-label="One-time password" maxlength={6} bind:value>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 2) as cell (cell)}
        <InputOTP.Slot aria-invalid {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(2, 4) as cell (cell)}
        <InputOTP.Slot aria-invalid {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(4, 6) as cell (cell)}
        <InputOTP.Slot aria-invalid {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Alphanumeric

Use `REGEXP_ONLY_DIGITS_AND_CHARS` to accept both letters and numbers.

```svelte run
<script lang="ts">
  import { REGEXP_ONLY_DIGITS_AND_CHARS } from 'bits-ui';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root aria-label="One-time password" maxlength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 3) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(3, 6) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Form

A verification form with a resend button and a help link.

```svelte run
<script lang="ts">
  import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="max-w-md">
  <Card.Header>
    <Card.Title>Verify your login</Card.Title>
    <Card.Description>
      Enter the verification code we sent to your email address:
      <span class="font-medium">m@example.com</span>.
    </Card.Description>
  </Card.Header>
  <Card.Content>
    <Field.Field>
      <div class="flex items-center justify-between">
        <Field.Label for="otp-verification">Verification code</Field.Label>
        <Button variant="outline" size="xs">
          <RefreshCwIcon />
          Resend code
        </Button>
      </div>
      <InputOTP.Root maxlength={6} inputId="otp-verification" required>
        {#snippet children({ cells })}
          <InputOTP.Group class="*:h-12 *:w-9 *:text-lg sm:*:w-10">
            {#each cells.slice(0, 3) as cell (cell)}
              <InputOTP.Slot {cell} />
            {/each}
          </InputOTP.Group>
          <InputOTP.Separator />
          <InputOTP.Group class="*:h-12 *:w-9 *:text-lg sm:*:w-10">
            {#each cells.slice(3, 6) as cell (cell)}
              <InputOTP.Slot {cell} />
            {/each}
          </InputOTP.Group>
        {/snippet}
      </InputOTP.Root>
      <Field.Description>
        <a href="#top">I no longer have access to this email address.</a>
      </Field.Description>
    </Field.Field>
  </Card.Content>
  <Card.Footer>
    <Button size="cell" variant="outline">Contact support</Button>
    <Button size="cell" type="submit">Verify</Button>
  </Card.Footer>
</Card.Root>
```

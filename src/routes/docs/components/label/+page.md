---
title: Label
description: Renders an accessible label associated with controls.
doc: https://bits-ui.com/docs/components/label
api: https://bits-ui.com/docs/components/label#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<div class="flex items-center gap-3">
  <Checkbox id="terms" />
  <Label for="terms">Accept terms and conditions</Label>
</div>
```

> For form fields, use the [Field](/docs/components/field) component which includes built-in label, description, and error handling.

## Installation

<InstallCommand name="label" />

## Usage

```svelte
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Label for="email">Your email address</Label>
```

## Label in Field

`Field.Label` connects the label with the description and error of a field.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Group class="max-w-sm">
  <Field.Field>
    <Field.Label for="label-field-email">Email</Field.Label>
    <Input id="label-field-email" type="email" placeholder="anna@example.com" />
    <Field.Description>We send the receipt to this address.</Field.Description>
  </Field.Field>
  <Field.Field orientation="horizontal">
    <Checkbox id="label-field-updates" />
    <Field.Label for="label-field-updates">Email me about updates</Field.Label>
  </Field.Field>
</Field.Group>
```

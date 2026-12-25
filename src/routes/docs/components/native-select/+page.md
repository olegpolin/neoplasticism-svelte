---
title: Native Select
description: A styled native HTML select element with consistent design system integration.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

> For a styled select component, see the [Select](/docs/components/select) component.

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root aria-label="Status">
  <NativeSelect.Option value="">Select status</NativeSelect.Option>
  <NativeSelect.Option value="todo">Todo</NativeSelect.Option>
  <NativeSelect.Option value="in-progress">In progress</NativeSelect.Option>
  <NativeSelect.Option value="done">Done</NativeSelect.Option>
  <NativeSelect.Option value="canceled">Canceled</NativeSelect.Option>
</NativeSelect.Root>
```

## Installation

<InstallCommand name="native-select" />

## Usage

```svelte
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root aria-label="Fruit">
  <NativeSelect.Option value="">Select a fruit</NativeSelect.Option>
  <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
  <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
  <NativeSelect.Option value="blueberry">Blueberry</NativeSelect.Option>
  <NativeSelect.Option value="grapes" disabled>Grapes</NativeSelect.Option>
  <NativeSelect.Option value="pineapple">Pineapple</NativeSelect.Option>
</NativeSelect.Root>
```

## Groups

Use `NativeSelect.OptGroup` to organize options into categories.

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root aria-label="Department">
  <NativeSelect.Option value="">Select department</NativeSelect.Option>
  <NativeSelect.OptGroup label="Engineering">
    <NativeSelect.Option value="frontend">Frontend</NativeSelect.Option>
    <NativeSelect.Option value="backend">Backend</NativeSelect.Option>
    <NativeSelect.Option value="devops">DevOps</NativeSelect.Option>
  </NativeSelect.OptGroup>
  <NativeSelect.OptGroup label="Sales">
    <NativeSelect.Option value="sales-rep">Sales rep</NativeSelect.Option>
    <NativeSelect.Option value="account-manager">Account manager</NativeSelect.Option>
    <NativeSelect.Option value="sales-director">Sales director</NativeSelect.Option>
  </NativeSelect.OptGroup>
  <NativeSelect.OptGroup label="Operations">
    <NativeSelect.Option value="support">Customer support</NativeSelect.Option>
    <NativeSelect.Option value="product-manager">Product manager</NativeSelect.Option>
    <NativeSelect.Option value="ops-manager">Operations manager</NativeSelect.Option>
  </NativeSelect.OptGroup>
</NativeSelect.Root>
```

## Disabled

Add the `disabled` prop to the `NativeSelect.Root` component to disable the select.

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root aria-label="Fruit" disabled>
  <NativeSelect.Option value="">Disabled</NativeSelect.Option>
  <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
  <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
  <NativeSelect.Option value="blueberry">Blueberry</NativeSelect.Option>
</NativeSelect.Root>
```

## Invalid

Use `aria-invalid` to show validation errors and the `data-invalid` attribute to the `Field.Field` component for styling.

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root aria-label="Fruit" aria-invalid="true">
  <NativeSelect.Option value="">Error state</NativeSelect.Option>
  <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
  <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
  <NativeSelect.Option value="blueberry">Blueberry</NativeSelect.Option>
</NativeSelect.Root>
```

## Native Select vs Select

- Use `NativeSelect` for native browser behavior, better performance, or mobile-optimized dropdowns.
- Use `Select` for custom styling, animations, or complex interactions.

## API Reference

### NativeSelect.Root

The main select component that wraps the native HTML select element.

| Prop    | Type     | Default |
| ------- | -------- | ------- |
| `class` | `string` |         |

All other props are passed through to the underlying `<select>` element.

### NativeSelect.Option

Represents an individual option within the select.

| Prop       | Type      | Default |
| ---------- | --------- | ------- |
| `value`    | `string`  |         |
| `disabled` | `boolean` | `false` |
| `class`    | `string`  |         |

All other props are passed through to the underlying `<option>` element.

### NativeSelect.OptGroup

Groups related options together for better organization.

| Prop       | Type      | Default |
| ---------- | --------- | ------- |
| `label`    | `string`  |         |
| `disabled` | `boolean` | `false` |
| `class`    | `string`  |         |

All other props are passed through to the underlying `<optgroup>` element.

---
title: Input Group
description: Add addons, buttons, and helper content to inputs.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">12 results</InputGroup.Addon>
</InputGroup.Root>
```

## Installation

<InstallCommand name="input-group" />

## Usage

```svelte
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import SearchIcon from '@lucide/svelte/icons/search';
</script>

<InputGroup.Root>
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button>Search</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Align

Use the `align` prop on `InputGroup.Addon` to position the addon relative to the input.

> For proper focus management, `InputGroup.Addon` should always be placed after `InputGroup.Input` or `InputGroup.Textarea` in the DOM. Use the `align` prop to visually position the addon.

### inline-start

Use `align="inline-start"` to position the addon at the start of the input. This is the default.

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Field class="max-w-sm">
  <Field.Label for="inline-start-input">Input</Field.Label>
  <InputGroup.Root>
    <InputGroup.Input id="inline-start-input" placeholder="Search..." />
    <InputGroup.Addon align="inline-start">
      <SearchIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>Icon positioned at the start.</Field.Description>
</Field.Field>
```

### inline-end

Use `align="inline-end"` to position the addon at the end of the input.

```svelte run
<script lang="ts">
  import EyeOffIcon from '@lucide/svelte/icons/eye-off';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Field class="max-w-sm">
  <Field.Label for="inline-end-input">Input</Field.Label>
  <InputGroup.Root>
    <InputGroup.Input id="inline-end-input" type="password" placeholder="Enter password" />
    <InputGroup.Addon align="inline-end">
      <EyeOffIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>Icon positioned at the end.</Field.Description>
</Field.Field>
```

### block-start

Use `align="block-start"` to position the addon above the input.

```svelte run
<script lang="ts">
  import CopyIcon from '@lucide/svelte/icons/copy';
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Group class="max-w-sm">
  <Field.Field>
    <Field.Label for="block-start-input">Input</Field.Label>
    <InputGroup.Root>
      <InputGroup.Input id="block-start-input" placeholder="Enter your name" />
      <InputGroup.Addon align="block-start">
        <InputGroup.Text>Full name</InputGroup.Text>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Header positioned above the input.</Field.Description>
  </Field.Field>
  <Field.Field>
    <Field.Label for="block-start-textarea">Textarea</Field.Label>
    <InputGroup.Root>
      <InputGroup.Textarea
        id="block-start-textarea"
        placeholder="console.log('Hello, world!');"
        class="font-mono"
      />
      <InputGroup.Addon align="block-start">
        <FileCodeIcon />
        <InputGroup.Text class="font-mono">script.js</InputGroup.Text>
        <InputGroup.Button size="icon-xs" class="ms-auto">
          <CopyIcon />
          <span class="sr-only">Copy</span>
        </InputGroup.Button>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Header positioned above the textarea.</Field.Description>
  </Field.Field>
</Field.Group>
```

### block-end

Use `align="block-end"` to position the addon below the input.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Group class="max-w-sm">
  <Field.Field>
    <Field.Label for="block-end-input">Input</Field.Label>
    <InputGroup.Root>
      <InputGroup.Input id="block-end-input" placeholder="Enter amount" />
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>USD</InputGroup.Text>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Footer positioned below the input.</Field.Description>
  </Field.Field>
  <Field.Field>
    <Field.Label for="block-end-textarea">Textarea</Field.Label>
    <InputGroup.Root>
      <InputGroup.Textarea id="block-end-textarea" placeholder="Write a comment..." />
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>0/280</InputGroup.Text>
        <InputGroup.Button variant="default" size="sm" class="ms-auto">Post</InputGroup.Button>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Footer positioned below the textarea.</Field.Description>
  </Field.Field>
</Field.Group>
```

## Text

Use `InputGroup.Text` for a prefix, a suffix or a short note.

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <InputGroup.Addon>
      <InputGroup.Text>$</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Input placeholder="0.00" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>USD</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Addon>
      <InputGroup.Text>https://</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Input placeholder="example" class="ps-0.5!" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>.com</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter your username" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>@company.com</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Textarea placeholder="Enter your message" />
    <InputGroup.Addon align="block-end">
      <InputGroup.Text>120 characters left</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Button

Use `InputGroup.Button` for actions inside the input. Give icon-only buttons an `aria-label`. The `sm` and `icon-sm` sizes fill the edge of the group.

```svelte run
<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import { onDestroy } from 'svelte';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';

  const link = 'https://example.com/invite/4f2a';

  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    await navigator.clipboard.writeText(link);
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 2000);
  }

  onDestroy(() => clearTimeout(timer));
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <InputGroup.Input value={link} readonly aria-label="Invite link" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button
        size="icon-xs"
        aria-label={copied ? 'Copied' : 'Copy invite link'}
        onclick={copy}
      >
        {#if copied}
          <CheckIcon />
        {:else}
          <CopyIcon />
        {/if}
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Type to search..." aria-label="Search" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button variant="default" size="sm">Search</InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Kbd

Use a [Kbd](/docs/components/kbd) to show a keyboard shortcut.

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Kbd } from '#lib/components/ui/kbd/index.js';
</script>

<InputGroup.Root class="max-w-sm">
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <Kbd>⌘K</Kbd>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Dropdown

Use `InputGroup.Button` as the trigger of a [Dropdown Menu](/docs/components/dropdown-menu).

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-4">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter file name" />
    <InputGroup.Addon align="inline-end">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} variant="ghost" aria-label="More" size="icon-xs">
              <EllipsisIcon />
            </InputGroup.Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end" sideOffset={10} alignOffset={-6}>
          <DropdownMenu.Group>
            <DropdownMenu.Item>Settings</DropdownMenu.Item>
            <DropdownMenu.Item>Copy path</DropdownMenu.Item>
            <DropdownMenu.Item>Open location</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter search query" />
    <InputGroup.Addon align="inline-end">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} variant="ghost">
              Search in... <ChevronDownIcon />
            </InputGroup.Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end" sideOffset={10} alignOffset={-6}>
          <DropdownMenu.Group>
            <DropdownMenu.Item>Documentation</DropdownMenu.Item>
            <DropdownMenu.Item>Blog posts</DropdownMenu.Item>
            <DropdownMenu.Item>Examples</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Spinner

Use a [Spinner](/docs/components/spinner) while the input is loading.

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="grid w-full max-w-sm gap-4">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Searching..." aria-label="Search" />
    <InputGroup.Addon>
      <Spinner />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Your changes" aria-label="Changes" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>Saving...</InputGroup.Text>
      <Spinner />
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Textarea

Use `InputGroup.Textarea` with block addons for a toolbar above or below the text.

```svelte run
<script lang="ts">
  import CopyIcon from '@lucide/svelte/icons/copy';
  import CornerDownLeftIcon from '@lucide/svelte/icons/corner-down-left';
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-md gap-4">
  <InputGroup.Root>
    <InputGroup.Textarea
      aria-label="Code"
      placeholder="console.log('Hello, world!');"
      class="min-h-50 font-mono"
    />
    <InputGroup.Addon align="block-end">
      <InputGroup.Text>Line 1, Column 1</InputGroup.Text>
      <InputGroup.Button size="sm" class="ms-auto" variant="default">
        Run <CornerDownLeftIcon data-icon="inline-end" />
      </InputGroup.Button>
    </InputGroup.Addon>
    <InputGroup.Addon align="block-start">
      <InputGroup.Text class="font-mono">
        <FileCodeIcon />
        script.js
      </InputGroup.Text>
      <InputGroup.Button class="ms-auto" size="icon-xs" aria-label="Reset">
        <RefreshCwIcon />
      </InputGroup.Button>
      <InputGroup.Button variant="ghost" size="icon-xs" aria-label="Copy">
        <CopyIcon />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Custom Input

Add the `data-slot="input-group-control"` attribute to your custom input for automatic focus state handling.

This textarea grows with its text.

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <textarea
      data-slot="input-group-control"
      class="field-sizing-content min-h-16 w-full resize-none px-2.5 py-1.5 outline-none"
      placeholder="Autoresize textarea..."></textarea>
    <InputGroup.Addon align="block-end">
      <InputGroup.Button class="ms-auto" size="sm" variant="default">Submit</InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

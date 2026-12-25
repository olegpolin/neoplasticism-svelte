---
title: Trace
description: The building block for steps, commands, sources and more.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import CheckIcon from '@lucide/svelte/icons/check';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  const diff = ' package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)';
  const error = 'npm error The package.json and package-lock.json files are not in sync.';
</script>

<Trace.Root class="max-w-md">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <CheckIcon />
        </Trace.Icon>
        <Trace.Title>Ran <span class="font-mono text-xs">git diff --stat</span></Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap code={diff} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Icon>
          <XIcon />
        </Trace.Icon>
        <Trace.Title>Failed to run npm ci</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm" variant="destructive">
        <CodeBlock.Content wrap code={error} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Line status="running">
    <Trace.Icon>
      <Spinner class="size-3" />
    </Trace.Icon>
    <Trace.Title>Updating package-lock.json</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

`Trace` is a list of lines. Each line has a square with an icon, a title, and an optional description and status. A line can expand to show more detail, link to a page, or open a dialog or sheet.

Every line has the same shape, so steps, commands, sources and plans built from `Trace` look and behave the same.

Use `Trace` for the steps of a task, like running a command, searching or editing a file. Use [Message](/docs/components/message) for a reply, and [Marker](/docs/components/marker) for notes and dividers between turns.

## Installation

<InstallCommand name="trace" />

## Usage

Use a `Trace.Line` for a single step:

```svelte
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root>
  <Trace.Line>
    <Trace.Icon>
      <SearchIcon />
    </Trace.Icon>
    <Trace.Title>Searched for ToggleGroup</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

Wrap the line in a `Trace.Collapsible` to show more detail when it expands:

```svelte
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran <span class="font-mono text-xs">node --version</span></Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>v24.18.0</Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Composition

Use the following composition to build a trace line:

```text
Trace.Root
└── Trace.Line
    ├── Trace.Icon
    ├── Trace.Title
    ├── Trace.Description
    └── Trace.Icon
```

Wrap the line in a `Trace.Collapsible` to show more detail when it expands:

```text
Trace.Root
└── Trace.Collapsible
    ├── Trace.CollapsibleTrigger
    │   └── Trace.Line
    └── Trace.CollapsibleContent
```

`Trace.Line` is always the line. To make a line do something, wrap it in that thing's trigger.

## Features

- One row for steps, commands, sources, plans and tasks
- Rows that expand, link out, or open a dialog, sheet, drawer or popover
- `running`, `error` and `pending` states, shown by the square in front of the title
- Nested rows, so a summary expands into steps and a step into its output
- Keyboard and screen reader support from the trigger that wraps each row
- Customizable styling through the `class` prop on every part

## Status

Set `status` on `Trace.Line` when a step is running, has failed or hasn't started yet.

```svelte run
<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import CheckIcon from '@lucide/svelte/icons/check';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Trace.Root class="max-w-md">
  <Trace.Line>
    <Trace.Icon>
      <CheckIcon />
    </Trace.Icon>
    <Trace.Title>Ran npm install</Trace.Title>
  </Trace.Line>
  <Trace.Line status="error">
    <Trace.Icon>
      <XIcon />
    </Trace.Icon>
    <Trace.Title>Failed to run npm run lint</Trace.Title>
  </Trace.Line>
  <Trace.Line status="running">
    <Trace.Icon>
      <Spinner class="size-3" />
    </Trace.Icon>
    <Trace.Title>Running npm run build</Trace.Title>
  </Trace.Line>
  <Trace.Line status="pending">
    <Trace.Icon />
    <Trace.Title>Run npm test</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

| Status      | Use for                                                                          |
| ----------- | -------------------------------------------------------------------------------- |
| none        | Work that is done: "Ran npm install".                                            |
| `"error"`   | Work that failed. Say so in the title: "Failed to run npm run lint".             |
| `"running"` | Work in progress. Write the title in the present tense: "Running npm run build". |
| `"pending"` | Work that has not started, such as a plan step: "Run npm test".                  |

## Description

Put secondary text such as a diff stat, a duration or a count in a `Trace.Description` after the `Trace.Title`. It does not truncate.

```svelte run
<script lang="ts">
  import FilePenIcon from '@lucide/svelte/icons/file-pen';
  import SearchIcon from '@lucide/svelte/icons/search';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-md">
  <Trace.Line>
    <Trace.Icon>
      <FilePenIcon />
    </Trace.Icon>
    <Trace.Title>
      Edited src/lib/components/settings/notification-preferences-form.svelte
    </Trace.Title>
    <Trace.Description class="font-mono text-xs">+48 −12</Trace.Description>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <TerminalIcon />
    </Trace.Icon>
    <Trace.Title>Ran npm test</Trace.Title>
    <Trace.Description>14s</Trace.Description>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <SearchIcon />
    </Trace.Icon>
    <Trace.Title>Searched for useSidebar</Trace.Title>
    <Trace.Description>8 results</Trace.Description>
  </Trace.Line>
</Trace.Root>
```

## Collapsible

Wrap the line in a `Trace.Collapsible` to show more detail when it expands. Rows that sit next to each other go in a `Trace.Root`. Put the `Trace.Line` inside `Trace.CollapsibleTrigger` and the detail in `Trace.CollapsibleContent`.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const output = '$ node --version\nv24.18.0';
</script>

<div class="w-full max-w-md">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran <span class="font-mono text-xs">node --version</span></Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={output} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Open State

Rows start closed. Bind `open` on `Trace.Collapsible` to start open or to control a row.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  let open = $state(false);

  const nodeOutput = '$ node --version\nv24.18.0';
  const npmOutput = '$ npm --version\n12.4.0';
</script>

<div class="flex w-full max-w-md flex-col items-start gap-4">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran <span class="font-mono text-xs">node --version</span></Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={nodeOutput} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible bind:open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran <span class="font-mono text-xs">npm --version</span></Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={npmOutput} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Button variant="outline" size="sm" onclick={() => (open = !open)}>
    {open ? 'Hide' : 'Show'} the npm output
  </Button>
</div>
```

To open a row while it streams and let the reader's click win, pass `open ?? running`.

```svelte
<script lang="ts">
  let open = $state<boolean>();
</script>

<Trace.Collapsible open={open ?? running} onOpenChange={(value) => (open = value)}>
  <Trace.CollapsibleTrigger>
    <Trace.Line status={running ? 'running' : undefined}>…</Trace.Line>
  </Trace.CollapsibleTrigger>
  <Trace.CollapsibleContent>{text}</Trace.CollapsibleContent>
</Trace.Collapsible>
```

## Link

Wrap the `Trace.Line` in an anchor. For a new tab, use an arrow-up-right icon and sr-only "(opens in a new tab)".

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-md">
  <a href="/docs/theming">
    <Trace.Line>
      <Trace.Icon>
        <FileTextIcon />
      </Trace.Icon>
      <Trace.Title>Read the theming guide</Trace.Title>
      <Trace.Icon>
        <ChevronRightIcon />
      </Trace.Icon>
    </Trace.Line>
  </a>
  <a href="https://svelte.dev/docs/kit/creating-a-project" target="_blank" rel="noreferrer">
    <Trace.Line>
      <Trace.Icon>
        <GlobeIcon />
      </Trace.Icon>
      <Trace.Title>
        Creating a project | svelte.dev
        <span class="sr-only"> (opens in a new tab)</span>
      </Trace.Title>
      <Trace.Icon>
        <ArrowUpRightIcon />
      </Trace.Icon>
    </Trace.Line>
  </a>
</Trace.Root>
```

## Dialog

Wrap the `Trace.Line` in the dialog's trigger. The dialog owns its open state, Escape and focus return.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const results = [
    {
      title: 'Loading data | svelte.dev',
      url: 'https://svelte.dev/docs/kit/load'
    },
    {
      title: 'HTTP caching | developer.mozilla.org',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching'
    },
    {
      title: 'Performance | svelte.dev',
      url: 'https://svelte.dev/docs/kit/performance'
    }
  ];
</script>

<Trace.Root class="max-w-md">
  <Dialog.Root>
    <Dialog.Trigger>
      <Trace.Line>
        <Trace.Icon>
          <GlobeIcon />
        </Trace.Icon>
        <Trace.Title>Searched the web for cache headers</Trace.Title>
        <Trace.Icon>
          <ChevronRightIcon />
        </Trace.Icon>
      </Trace.Line>
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>Searched the web for cache headers</Dialog.Title>
        <Dialog.Description>Three results were used in the response.</Dialog.Description>
      </Dialog.Header>
      <Trace.Root>
        {#each results as result (result.url)}
          <a href={result.url} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Icon>
                <GlobeIcon />
              </Trace.Icon>
              <Trace.Title>
                {result.title}
                <span class="sr-only"> (opens in a new tab)</span>
              </Trace.Title>
              <Trace.Icon>
                <ArrowUpRightIcon />
              </Trace.Icon>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Dialog.Content>
  </Dialog.Root>
</Trace.Root>
```

## Sheet

The same shape as the dialog. Drawer and Popover work the same way.

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FolderSearchIcon from '@lucide/svelte/icons/folder-search';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-md">
  <Sheet.Root>
    <Sheet.Trigger>
      <Trace.Line>
        <Trace.Icon>
          <FolderSearchIcon />
        </Trace.Icon>
        <Trace.Title>Explored 4 files</Trace.Title>
        <Trace.Icon>
          <ChevronRightIcon />
        </Trace.Icon>
      </Trace.Line>
    </Sheet.Trigger>
    <Sheet.Content>
      <Sheet.Header>
        <Sheet.Title>Explored 4 files</Sheet.Title>
        <Sheet.Description>Files read while preparing the response.</Sheet.Description>
      </Sheet.Header>
      <ul class="flex flex-col gap-2 p-6 font-mono text-xs">
        <li>src/lib/config.ts</li>
        <li>src/lib/navigation.ts</li>
        <li>vite.config.ts</li>
        <li>package.json</li>
      </ul>
    </Sheet.Content>
  </Sheet.Root>
</Trace.Root>
```

## Sources

A collapsible row whose detail is a `Trace.Root` of link rows.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const sources = [
    {
      title: 'Creating a project | svelte.dev',
      href: 'https://svelte.dev/docs/kit/creating-a-project'
    },
    {
      title: 'Installing with Vite | tailwindcss.com',
      href: 'https://tailwindcss.com/docs/installation/using-vite'
    },
    {
      title: 'Getting started | vite.dev',
      href: 'https://vite.dev/guide/'
    }
  ];
</script>

<div class="w-full max-w-md">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <GlobeIcon />
        </Trace.Icon>
        <Trace.Title>Used {sources.length} sources</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each sources as source (source.href)}
          <a href={source.href} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Icon>
                <GlobeIcon />
              </Trace.Icon>
              <Trace.Title>
                {source.title}
                <span class="sr-only"> (opens in a new tab)</span>
              </Trace.Title>
              <Trace.Icon>
                <ArrowUpRightIcon />
              </Trace.Icon>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Chain of Thought

A chain of thought is a collapsible row with step rows inside. Set the parent's status and title from its children.

```svelte run
<script lang="ts">
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="w-full max-w-md">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="running">
        <Trace.Title>Looking into the slow deploy</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <SearchIcon />
              </Trace.Icon>
              <Trace.Title>Searched for the checkout build log</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="flex flex-wrap gap-1.5">
            <Badge variant="secondary">svelte.dev</Badge>
            <Badge variant="secondary">github.com</Badge>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <Trace.Line>
          <Trace.Icon>
            <FileTextIcon />
          </Trace.Icon>
          <Trace.Title>Read the last twelve deploys</Trace.Title>
        </Trace.Line>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line status="running">
              <Trace.Icon>
                <SearchIcon />
              </Trace.Icon>
              <Trace.Title>Searching for the cache key</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CodeBlock.Root size="sm">
              <CodeBlock.Content wrap class="max-h-64" code="cache key image optimization" />
            </CodeBlock.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Commit

A commit is a collapsible row with a line for each changed file. Say what changed in the title, Added, Edited or Deleted, and put the line counts in the description. Each file opens its diff in a [Sheet](#sheet).

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FilePenIcon from '@lucide/svelte/icons/file-pen';
  import FilePlusIcon from '@lucide/svelte/icons/file-plus';
  import GitCommitHorizontalIcon from '@lucide/svelte/icons/git-commit-horizontal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const files = [
    {
      path: 'src/routes/login/+page.server.ts',
      added: false,
      additions: 2,
      deletions: 2,
      diff: `@@ -8,7 +8,7 @@ export const actions = {
   default: async ({ url }) => {
     const next = url.searchParams.get("next")
-    const target =
-      next && next.startsWith("/") ? next : "/"
+    const target = safeRedirect(next)
+
     redirect(303, target)
   }`
    },
    {
      path: 'src/lib/auth/redirect.ts',
      added: true,
      additions: 7,
      deletions: 0,
      diff: `@@ -0,0 +1,7 @@
+export function safeRedirect(next: string | null) {
+  if (!next || !next.startsWith("/") || next.startsWith("//")) {
+    return "/"
+  }
+
+  return next
+}`
    }
  ];

  function getVariant(line: string) {
    if (line.startsWith('+')) {
      return 'added';
    }

    if (line.startsWith('-')) {
      return 'removed';
    }

    return 'default';
  }
</script>

{#snippet diffLines(diff: string)}
  {#each diff.split('\n') as line, index (index)}
    {#if line.startsWith('@@')}
      <CodeBlock.Line class="text-muted-foreground">{line}</CodeBlock.Line>
    {:else}
      <CodeBlock.Line variant={getVariant(line)}>{line.slice(1)}</CodeBlock.Line>
    {/if}
  {/each}
{/snippet}

<Trace.Root class="max-w-md">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <GitCommitHorizontalIcon />
        </Trace.Icon>
        <Trace.Title>Committed a1b2c3: Fix the login redirect</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each files as file (file.path)}
          <Sheet.Root>
            <Sheet.Trigger>
              <Trace.Line>
                <Trace.Icon>
                  {#if file.added}
                    <FilePlusIcon />
                  {:else}
                    <FilePenIcon />
                  {/if}
                </Trace.Icon>
                <Trace.Title>
                  {file.added ? 'Added' : 'Edited'}
                  {file.path}
                </Trace.Title>
                <Trace.Description class="font-mono text-xs">
                  +{file.additions} −{file.deletions}
                </Trace.Description>
                <Trace.Icon>
                  <ChevronRightIcon />
                </Trace.Icon>
              </Trace.Line>
            </Sheet.Trigger>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title class="font-mono text-xs/6 break-all">{file.path}</Sheet.Title>
                <Sheet.Description>
                  {file.additions} additions, {file.deletions} deletions
                </Sheet.Description>
              </Sheet.Header>
              <CodeBlock.Root class="border-0 bg-transparent">
                <CodeBlock.Content>
                  {@render diffLines(file.diff)}
                </CodeBlock.Content>
              </CodeBlock.Root>
            </Sheet.Content>
          </Sheet.Root>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Accessibility

`Trace` adds no roles of its own. Each line gets its semantics from the element that wraps it.

- A `Trace.Line` on its own is a `span`. It is read as text and is not a tab stop.
- Wrap it in a `Trace.CollapsibleTrigger` and it becomes a button with `aria-expanded`. Wrap it in a link, or in the trigger for a dialog or sheet, and it takes the keyboard and focus behavior of that element.
- `Trace.Icon` is hidden from assistive tech, so `Trace.Title` is the accessible name. Write it as a sentence that says what happened, like "Edited trace.svelte", not just "trace.svelte".
- When a link opens a new tab, add "(opens in a new tab)" to the title with `sr-only`.
- Status is shown with color, so put it in the title too. Write "Running npm run build" while it runs and "Failed to run npm run build" when it errors.
- Inside a [Message Scroller](/docs/components/message-scroller), each line is announced once when it is added.
- `Trace.CollapsibleContent` mutes its text. [Code Block](/docs/components/code-block) sets its own text color.

## API Reference

### Trace.Root

A list of rows, joined by a line. It also styles any trigger or link that wraps a `Trace.Line`.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                              |
| ------- | -------- | ------- | ---------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the list. |

</div>

### Trace.Line

One line: an icon and a title. It is a span, so it is not a button or a tab stop. Wrap it in a trigger or a link to make it do something.

<div class="overflow-x-auto">

| Prop     | Type                                | Default | Description                              |
| -------- | ----------------------------------- | ------- | ---------------------------------------- |
| `status` | `"running" \| "error" \| "pending"` | -       | The state of the work the line reports.  |
| `class`  | `string`                            | -       | Additional classes to apply to the line. |

</div>

### Trace.Icon

A decorative icon slot, hidden from assistive tech. Before the title it is a square that names the action and carries the status; after it, it is the indicator.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                   |
| ------- | -------- | ------- | --------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the icon slot. |

</div>

### Trace.Title

One sentence on one line. It truncates.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                               |
| ------- | -------- | ------- | ----------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the title. |

</div>

### Trace.Description

Secondary text after the title, such as a count or a duration. It does not truncate.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                     |
| ------- | -------- | ------- | ----------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the description. |

</div>

### Trace.Collapsible

A row that expands. It accepts the props of [`Collapsible`](/docs/components/collapsible).

<div class="overflow-x-auto">

| Prop           | Type                      | Default | Description                             |
| -------------- | ------------------------- | ------- | --------------------------------------- |
| `open`         | `boolean`                 | `false` | The open state. Bindable.               |
| `onOpenChange` | `(open: boolean) => void` | -       | Called when the open state changes.     |
| `class`        | `string`                  | -       | Additional classes to apply to the row. |

</div>

### Trace.CollapsibleTrigger

The button that opens and closes the row. Put a `Trace.Line` inside it. It adds a plus after the line, which becomes a minus when the row is open.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                 |
| ------- | -------- | ------- | ------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the trigger. |

</div>

### Trace.CollapsibleContent

The detail of a row that expands.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                 |
| ------- | -------- | ------- | ------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the content. |

</div>

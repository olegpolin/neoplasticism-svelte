---
title: Code Block
description: Displays code, terminal output and diffs with an optional header, line numbers and a copy button.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download';
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import WrapTextIcon from '@lucide/svelte/icons/text-wrap';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `import { json } from "@sveltejs/kit"
import type { RequestHandler } from "./$types"

export const GET: RequestHandler = async ({ url }) => {
  const query = url.searchParams.get("q") ?? ""

  const results = await search(query, {
    limit: 10,
    sort: "recent",
    fields: ["title", "description", "content"],
  })

  return json(results)
}`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts'
  );
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <FileCodeIcon />
        src/routes/api/search/+server.ts
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Wrap lines"
          aria-pressed={wrap}
          class="aria-pressed:tone-accent"
          onclick={() => (wrap = !wrap)}
        >
          <WrapTextIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Download"
          onclick={() => download(code, '+server.ts')}
        >
          <DownloadIcon />
        </Button>
        <CodeBlock.CopyButton value={code} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {wrap} lineNumbers>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line
          variant={index >= 6 && index <= 10 ? 'highlighted' : 'default'}
          code={line}
        />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

`CodeBlock` displays code, terminal output, logs and diffs. It has a header with a title and actions, line numbers, wrapping, diff and highlighted lines, and a small size for tool output in a [Trace](/docs/components/trace).

Syntax highlighting is optional and lives in a separate hook, so a block that only shows plain output stays small.

## Installation

<InstallCommand name="code-block" />

`code-block` also installs `useHighlightedCode` for [syntax highlighting](#syntax-highlighting).

## Usage

Pass a string to the `code` prop of `CodeBlock.Content`. It renders as one text node, so it stays cheap while output streams.

```svelte
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
</script>

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>Terminal</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={output} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content code={output} />
</CodeBlock.Root>
```

To highlight, number or mark lines one by one, render a `CodeBlock.Line` for each line instead.

```svelte
<script lang="ts">
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  let { code }: { code: string } = $props();

  const lines = useHighlightedCode(
    () => code,
    () => 'ts'
  );
</script>

<CodeBlock.Root>
  <CodeBlock.Content lineNumbers>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

## Composition

```text
CodeBlock.Root
├── CodeBlock.Header
│   ├── CodeBlock.Title
│   └── CodeBlock.Actions
│       └── CodeBlock.CopyButton
├── CodeBlock.Actions (floating, when there is no header)
├── CodeBlock.Content
│   └── CodeBlock.Line
└── CodeBlock.Footer
```

`CodeBlock.Content` takes a `code` string or a list of `CodeBlock.Line` children. Use lines when you need line variants or highlighted tokens. Each `CodeBlock.Line` takes its own `code`: a string, or the tokens of a highlighted line.

## Features

- **It streams cheaply.** A `code` string renders as one text node, and the highlighter tokenizes only the new lines as code arrives.
- **It copies cleanly.** Line numbers and diff markers are left out of a selection, and blank lines survive the copy.
- **It reads left to right.** The content is always `dir="ltr"`. The header follows the page direction.
- **It highlights without WASM.** `useHighlightedCode` uses Shiki's JavaScript engine, loads each language on first use and renders ANSI colors in terminal output.
- **It fits where code shows up.** Use it in a message, a Trace line, Tabs or a Dialog.
- **It scrolls by keyboard.** The content is focusable, and floating actions show on focus as well as on hover.

## Header

`CodeBlock.Header` holds a `CodeBlock.Title` and `CodeBlock.Actions`. `CodeBlock.CopyButton` copies its `value`.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const command = 'npm run build';

  const output = `$ ${command}
vite building for production...
✓ 412 modules transformed.
✓ built in 2.84s`;
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={command} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

A long title truncates. To link the title to a file, wrap `CodeBlock.Title` in an anchor.

```svelte
<CodeBlock.Header>
  <a href="/files/config.ts">
    <CodeBlock.Title>src/lib/config.ts</CodeBlock.Title>
  </a>
</CodeBlock.Header>
```

## Actions

`CodeBlock.Actions` holds any number of buttons. Long lines scroll by default, and `wrap` wraps them. For a wrap toggle, keep the state yourself and pass it to `wrap`.

```svelte run
<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import WrapTextIcon from '@lucide/svelte/icons/text-wrap';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const output = `$ npm run lint
src/lib/components/message-list.svelte
  18:22  error    'messages' is possibly 'undefined'. Add a guard before you read its length  @typescript-eslint/no-unsafe-member-access
  42:7   warning  Each block should have a key, so rows keep their state when the list changes  svelte/require-each-key

✖ 2 problems (1 error, 1 warning)`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(true);
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Wrap lines"
          aria-pressed={wrap}
          class="aria-pressed:tone-accent"
          onclick={() => (wrap = !wrap)}
        >
          <WrapTextIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Download"
          onclick={() => download(output, 'lint.log')}
        >
          <DownloadIcon />
        </Button>
        <CodeBlock.CopyButton value={output} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {wrap} code={output} />
  </CodeBlock.Root>
</div>
```

## Floating Actions

Without a header, put `CodeBlock.Actions` directly inside `CodeBlock.Root`. The actions float at the top end and stay hidden until the block is hovered or focused. They always show on touch screens.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ npm install
added 214 packages in 6s
found 0 vulnerabilities`;
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={output} />
    </CodeBlock.Actions>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

## Line Numbers

Add `lineNumbers` to `CodeBlock.Content`. The numbers are not copied with a selection. Set `startLine` for a snippet from the middle of a file.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const code = `"scripts": {
  "dev": "vite dev",
  "build": "vite build",
  "preview": "vite preview"
}`;
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Content lineNumbers startLine={8} {code} />
  </CodeBlock.Root>
</div>
```

## Highlighted Lines

Render each line as a `CodeBlock.Line` and set `variant="highlighted"` on the lines to call out. They get a yellow edge.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const code = `export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
  ],
  server: { port: 3000 },
})`;

  const highlighted = [2, 3];
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Content lineNumbers>
      {#each code.split('\n') as line, index (index)}
        <CodeBlock.Line variant={highlighted.includes(index) ? 'highlighted' : 'default'}>
          {line}
        </CodeBlock.Line>
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Diff

Set `variant="added"` or `variant="removed"` on a `CodeBlock.Line`. Each one adds a blue `+` or a red `−` in the margin.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const patch = ` export function greet(name: string) {
-  return "Hello, " + name
+  if (!name) return "Hello!"
+
+  return \`Hello, \${name}!\`
 }`;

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

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>src/lib/greet.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={patch} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content>
      {#each patch.split('\n') as line, index (index)}
        <CodeBlock.Line variant={getVariant(line)}>{line.slice(1)}</CodeBlock.Line>
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Show More

Cap the height with a `max-h-*` class on `CodeBlock.Content`, and the content scrolls inside the block.

For a Show More button, cap the content only while it is collapsed and put a [Button](/docs/components/button) with `size="cell"` in `CodeBlock.Footer`.

```svelte run
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `import { readFile, writeFile } from "node:fs/promises"

type Task = {
  id: string
  title: string
  done: boolean
}

const file = "tasks.json"

async function load(): Promise<Task[]> {
  try {
    return JSON.parse(await readFile(file, "utf8"))
  } catch {
    return []
  }
}

async function save(tasks: Task[]) {
  await writeFile(file, JSON.stringify(tasks, null, 2))
}

export async function add(title: string) {
  const tasks = await load()
  tasks.push({ id: crypto.randomUUID(), title, done: false })
  await save(tasks)
}

export async function complete(id: string) {
  const tasks = await load()
  const task = tasks.find((task) => task.id === id)
  if (!task) throw new Error("Task not found")
  task.done = true
  await save(tasks)
}`;

  const id = $props.id();

  let expanded = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts'
  );
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>src/lib/tasks.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={code} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {id} lineNumbers class={expanded ? undefined : 'max-h-64 overflow-y-hidden'}>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
    <CodeBlock.Footer>
      <Button
        variant="outline"
        size="cell"
        aria-expanded={expanded}
        aria-controls={id}
        onclick={() => (expanded = !expanded)}
      >
        {expanded ? 'Show less' : 'Show more'}
        {#if expanded}<MinusIcon />{:else}<PlusIcon />{/if}
      </Button>
    </CodeBlock.Footer>
  </CodeBlock.Root>
</div>
```

## Size and Variant

Use `size="sm"` for tool output in a [Trace](/docs/components/trace#collapsible). It has tighter padding and line height. Use `variant="destructive"` for errors and failed output.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ node --version
v24.18.0`;

  const error = `TypeError: Cannot read properties of undefined (reading 'length')
    at MessageList (src/lib/components/message-list.svelte:18:22)`;
</script>

<div class="flex w-full max-w-lg flex-col gap-4">
  <CodeBlock.Root size="sm">
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
  <CodeBlock.Root size="sm" variant="destructive">
    <CodeBlock.Header>
      <CodeBlock.Title>Error</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={error} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap code={error} />
  </CodeBlock.Root>
</div>
```

## Tabs

Show several files with [Tabs](/docs/components/tabs), one `CodeBlock.Root` in each `Tabs.Content`.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';

  const files = [
    {
      id: 'load',
      title: 'src/routes/tasks/+page.server.ts',
      language: 'ts',
      code: `import { db } from "#lib/server/db.js"

export async function load() {
  return { tasks: await db.task.findMany() }
}`
    },
    {
      id: 'styles',
      title: 'src/app.css',
      language: 'css',
      code: `@import "tailwindcss";

:root {
  --radius: 0rem;
}`
    },
    {
      id: 'env',
      title: '.env',
      language: 'bash',
      code: 'DATABASE_URL="file:local.db"'
    }
  ];

  const lines = files.map((file) =>
    useHighlightedCode(
      () => file.code,
      () => file.language
    )
  );
</script>

<Tabs.Root value="load" class="w-full max-w-lg">
  <Tabs.List>
    {#each files as file (file.id)}
      <Tabs.Trigger value={file.id} class="max-sm:text-xs">{file.title.split('/').at(-1)}</Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each files as file, fileIndex (file.id)}
    <Tabs.Content value={file.id} class="focus-visible:outline-offset-2">
      <CodeBlock.Root>
        <CodeBlock.Header>
          <CodeBlock.Title>{file.title}</CodeBlock.Title>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={file.code} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        <CodeBlock.Content lineNumbers>
          {#each lines[fileIndex].current as line, index (index)}
            <CodeBlock.Line code={line} />
          {/each}
        </CodeBlock.Content>
      </CodeBlock.Root>
    </Tabs.Content>
  {/each}
</Tabs.Root>
```

## Syntax Highlighting

`useHighlightedCode` uses [Shiki](https://shiki.style) with its JavaScript regex engine, so there is no WASM to load. Its `current` property has one entry per line. Pass each one to the `code` prop of a `CodeBlock.Line`.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';

  const code = `{
  "location": "Amsterdam",
  "temperature": 18,
  "unit": "celsius",
  "conditions": ["fog", "wind"]
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'json'
  );
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>getWeather output</CodeBlock.Title>
    </CodeBlock.Header>
    <CodeBlock.Content>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

Each language loads the first time it is used. The list in `lib/highlighter.ts` ships with `bash`, `css`, `diff`, `html`, `javascript`, `json`, `jsx`, `markdown`, `python`, `sql`, `svelte`, `tsx`, `typescript` and `yaml`, plus aliases such as `ts`, `js`, `sh` and `yml`. A language that is not in the list renders as plain text.

The colors are set in the same file. They point to CSS variables such as `--primary-ink` and `--muted-foreground`, so they follow your theme in light and dark.

### Terminal Output

Pass `"ansi"` as the language to render the colors in terminal output. Without it, escape codes show as text.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';

  const output = `$ npm test
\x1b[32m✓\x1b[39m src/format.test.ts \x1b[90m(4 tests)\x1b[39m
\x1b[32m✓\x1b[39m src/parse.test.ts \x1b[90m(7 tests)\x1b[39m
\x1b[31m✗\x1b[39m src/stream.test.ts \x1b[90m(3 tests | 1 failed)\x1b[39m

\x1b[31mAssertionError: expected 'hello' to be 'hello world'\x1b[39m

Tests  \x1b[31m1 failed\x1b[39m | \x1b[32m13 passed\x1b[39m (14)`;

  // eslint-disable-next-line no-control-regex
  const plain = output.replace(/\x1b\[[\d;]*m/g, '');

  const lines = useHighlightedCode(
    () => output,
    () => 'ansi'
  );
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={plain} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

ANSI colors do not carry from one line to the next.

### Server Rendering

`highlightCode` is async and returns plain data, so you can call it in a `load` function. Shiki then stays out of the client bundle.

```ts title="src/routes/+page.server.ts"
import { highlightCode } from '#lib/highlighter.js';

const code = `export function add(a: number, b: number) {
  return a + b;
}`;

export async function load() {
  return {
    lines: (await highlightCode(code, 'ts')) ?? code.split('\n')
  };
}
```

```svelte title="src/routes/+page.svelte"
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  let { data } = $props();
</script>

<CodeBlock.Root>
  <CodeBlock.Content lineNumbers>
    {#each data.lines as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

### Streaming

While the code streams, the hook tokenizes only the new lines, starting where the last line left off. Lines that did not change keep the same tokens, so Svelte skips them.

```svelte run
<script lang="ts">
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `export function debounce<T extends unknown[]>(
  callback: (...args: T) => void,
  delay = 300
) {
  let timer: ReturnType<typeof setTimeout>

  return (...args: T) => {
    clearTimeout(timer)
    timer = setTimeout(() => callback(...args), delay)
  }
}`;

  let length = $state(code.length);
  let timer: ReturnType<typeof setInterval> | undefined;

  const done = $derived(length >= code.length);
  const lines = useHighlightedCode(
    () => code.slice(0, length),
    () => 'ts'
  );

  function replay() {
    clearInterval(timer);
    length = 0;
    timer = setInterval(() => {
      length += 3;
      if (length >= code.length) clearInterval(timer);
    }, 24);
  }

  onDestroy(() => clearInterval(timer));
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>src/lib/debounce.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={code} disabled={!done} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content class="min-h-64" lineNumbers>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
    <CodeBlock.Footer>
      <Button variant="outline" size="cell" disabled={!done} onclick={replay}>
        Replay
        <RotateCcwIcon />
      </Button>
    </CodeBlock.Footer>
  </CodeBlock.Root>
</div>
```

### Markdown

Render the message with [svelte-streamdown](https://github.com/beynar/svelte-streamdown) and route fenced code to a `CodeBlock` with `components.code`. Inline code goes through the `codespan` snippet, so it stays inline.

The `code` component gets `incomplete`, which is `true` until the closing fence arrives. Use it to disable the copy button while the code is incomplete.

```svelte title="markdown-code-block.svelte"
<script lang="ts">
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  let { token, incomplete }: { token: { text: string; lang?: string }; incomplete: boolean } =
    $props();

  const language = $derived(token.lang?.split(/\s/)[0] ?? '');
  const lines = useHighlightedCode(
    () => token.text,
    () => language
  );
</script>

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>{language || 'text'}</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={token.text} disabled={incomplete} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

```svelte
<Streamdown {content} controls={false} components={{ code: MarkdownCodeBlock }} />
```

## Accessibility

- `CodeBlock.Content` is a `pre` with a `code` element and always sets `dir="ltr"`, so code reads left to right on an RTL page.
- `CodeBlock.Content` has `tabindex={0}`, so keyboard users can focus it and scroll it. Pass `tabindex={-1}` to remove the tab stop.
- Floating actions show when focus is inside the block, not only on hover, so keyboard users can reach them.
- Line numbers are hidden from screen readers.
- Diff lines carry a `+` or `−` marker as well as a color, so the change does not rely on color.
- `CodeBlock.CopyButton` is labelled "Copy", and a polite live region announces "Copied" after a successful copy.
- Give a wrap toggle `aria-pressed` so its state is announced.
- Give a Show More button `aria-expanded` and point `aria-controls` at the `id` of `CodeBlock.Content`.

## API Reference

### CodeBlock.Root

The surface that holds the header, the content and the footer.

<div class="overflow-x-auto">

| Prop      | Type                         | Default     | Description                                            |
| --------- | ---------------------------- | ----------- | ------------------------------------------------------ |
| `variant` | `"default" \| "destructive"` | `"default"` | The tone of the block.                                 |
| `size`    | `"default" \| "sm"`          | `"default"` | `"sm"` has tighter padding and lines, for tool output. |
| `class`   | `string`                     | -           | Additional classes to apply to the block.              |

</div>

### CodeBlock.Header

A row above the content for a title and actions.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                |
| ------- | -------- | ------- | ------------------------------------------ |
| `class` | `string` | -       | Additional classes to apply to the header. |

</div>

### CodeBlock.Title

A filename or a label, with an optional icon. It truncates.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                               |
| ------- | -------- | ------- | ----------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the title. |

</div>

### CodeBlock.Actions

Holds buttons at the end of the header. As a direct child of `CodeBlock.Root`, it floats.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                 |
| ------- | -------- | ------- | ------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the actions. |

</div>

### CodeBlock.CopyButton

A ghost icon button that copies `value` to the clipboard. It accepts the props of [`Button`](/docs/components/button).

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                |
| ------- | -------- | ------- | ------------------------------------------ |
| `value` | `string` | -       | Required. The text to copy.                |
| `class` | `string` | -       | Additional classes to apply to the button. |

</div>

### CodeBlock.Content

The `pre` that scrolls or wraps.

<div class="overflow-x-auto">

| Prop          | Type      | Default | Description                                                     |
| ------------- | --------- | ------- | --------------------------------------------------------------- |
| `code`        | `string`  | -       | Plain text to render. When it is set, `children` is ignored.    |
| `children`    | `Snippet` | -       | A list of `CodeBlock.Line`.                                     |
| `wrap`        | `boolean` | `false` | Wrap long lines instead of scrolling.                           |
| `lineNumbers` | `boolean` | `false` | Number each line. A `code` string is split into lines.          |
| `startLine`   | `number`  | `1`     | The number of the first line, when `lineNumbers` is set.        |
| `tabindex`    | `number`  | `0`     | Makes the content focusable so it can be scrolled by keyboard.  |
| `class`       | `string`  | -       | Additional classes to apply to the content, such as `max-h-72`. |

</div>

### CodeBlock.Line

One line of code.

<div class="overflow-x-auto">

| Prop      | Type                                                 | Default     | Description                                                                              |
| --------- | ---------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------- |
| `variant` | `"default" \| "added" \| "removed" \| "highlighted"` | `"default"` | The state of the line.                                                                   |
| `code`    | `string \| CodeBlockLineToken[]`                     | -           | The line as plain text, or as highlighted tokens. When it is set, `children` is ignored. |
| `class`   | `string`                                             | -           | Additional classes to apply to the line.                                                 |

</div>

### CodeBlock.Footer

A row below the content, such as for a Show More button.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                |
| ------- | -------- | ------- | ------------------------------------------ |
| `class` | `string` | -       | Additional classes to apply to the footer. |

</div>

### useHighlightedCode

```ts
const lines = useHighlightedCode(
  () => code,
  () => language
);
```

Returns an object whose `current` property has one entry per line, for the `code` prop of `CodeBlock.Line`. Each entry is the line's tokens once highlighting finishes. It is a plain string until then, and for a language that is not in the list.

<div class="overflow-x-auto">

| Argument   | Type           | Description                                                 |
| ---------- | -------------- | ----------------------------------------------------------- |
| `code`     | `() => string` | The code to highlight. A trailing newline is ignored.       |
| `language` | `() => string` | A language or alias from `lib/highlighter.ts`, or `"ansi"`. |

</div>

---
title: Typography
group: Content
description: Styles for headings, paragraphs, lists, etc.
---

There is no typography component. This page shows how to style text with utility classes. The font is Jost in two weights, regular and medium.

```svelte run src="./demo.svelte"

```

## Headings

```svelte run
<div class="flex w-full flex-col gap-6">
  <h1 class="text-4xl font-medium">Heading 1</h1>
  <h2 class="text-2xl font-medium">Heading 2</h2>
  <h3 class="text-lg/6 font-medium">Heading 3</h3>
  <h4 class="font-medium">Heading 4</h4>
</div>
```

## Paragraph

```svelte run
<p class="max-w-prose">
  The king, seeing how much happier his subjects were, realized the error of his ways and repealed
  the joke tax.
</p>
```

## Blockquote

```svelte run
<blockquote class="max-w-prose border-s-3 border-foreground ps-6 text-lg">
  Everyone enjoys a good joke, so it is only fair that they pay for the privilege.
</blockquote>
```

## Table

Use the [Table](/docs/components/table) component for data. This is a plain table with the same lines.

```svelte run
<div class="w-full overflow-x-auto border-3 bg-card">
  <table class="w-full text-start text-sm">
    <thead class="text-xs text-muted-foreground">
      <tr>
        <th class="h-10 px-6 text-start font-medium">Treasury</th>
        <th class="h-10 px-6 text-start font-medium">Happiness</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-t border-foreground/15">
        <td class="h-13 px-6">Empty</td>
        <td class="h-13 px-6">Overflowing</td>
      </tr>
      <tr class="border-t border-foreground/15">
        <td class="h-13 px-6">Modest</td>
        <td class="h-13 px-6">Satisfied</td>
      </tr>
      <tr class="border-t border-foreground/15">
        <td class="h-13 px-6">Full</td>
        <td class="h-13 px-6">Gloomy</td>
      </tr>
    </tbody>
  </table>
</div>
```

## List

```svelte run
<ul class="list-[square] space-y-2 ps-5">
  <li>Puns: 5 gold coins</li>
  <li>Jokes: 10 gold coins</li>
  <li>One-liners: 20 gold coins</li>
</ul>
```

## Inline Code

```svelte run
<code class="bg-secondary px-1.5 py-0.5 font-mono text-xs">@lucide/svelte</code>
```

## Sizes

Use a lead paragraph under a title, and smaller or muted text for details.

```svelte run
<div class="flex w-full max-w-md flex-col items-start gap-6">
  <p class="text-xl text-muted-foreground">
    Interrupts with important content and expects a response.
  </p>
  <p class="text-lg/6 font-medium">Are you sure?</p>
  <p class="text-sm font-medium">Email address</p>
  <p class="text-sm text-muted-foreground">Enter your email address.</p>
  <p class="text-xs text-muted-foreground">Last changed in October.</p>
</div>
```

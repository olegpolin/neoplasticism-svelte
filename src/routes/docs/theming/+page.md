---
title: Theming
description: Every color is a CSS variable. Change it once and all components follow.
---

Components use names such as `bg-primary` and `text-muted-foreground`, never fixed colors. The values are in your stylesheet: `:root` is for light mode and `.dark` is for dark mode.

```css title="src/routes/layout.css"
:root {
  --primary: #1b3a98;
  --primary-foreground: #ffffff;
  --primary-ink: #1b3a98;
}

.dark {
  --primary: #2c4ebb;
  --primary-foreground: #ffffff;
  --primary-ink: #9db4ff;
}
```

## Tokens

A name with `-foreground` is the color of text on that surface.

| Token                      | Used for                                         |
| -------------------------- | ------------------------------------------------ |
| `background`, `foreground` | The page and its text                            |
| `card`, `popover`          | Cells in the page, and layers that float         |
| `primary`                  | Actions, and controls that are on                |
| `accent`                   | The current or selected item                     |
| `destructive`              | Danger and errors                                |
| `secondary`, `muted`       | Gray fills, and quiet text                       |
| `primary-ink`              | Blue text and thin blue lines on a card          |
| `destructive-ink`          | Red text and thin red lines on a card            |
| `border`                   | Lines between cells                              |
| `input`                    | Borders of controls and of layers that float     |
| `ring`                     | The focus outline                                |
| `chart-1` to `chart-5`     | Charts                                           |
| `sidebar`                  | The sidebar, with its own set of the names above |

`primary-ink` and `destructive-ink` are not part of shadcn-svelte. All the others are.

## Ink colors

A blue that is good as a fill is too dark for text in dark mode. Use the ink colors for text, icons and thin lines. They get lighter in dark mode.

```svelte run
<div class="flex flex-col divide-y-3 border-3 bg-card text-lg/6 font-medium">
  <p class="p-6 text-primary-ink">Your changes are saved</p>
  <p class="p-6 text-destructive-ink">Your card was declined</p>
</div>
```

## Tones

`tone-primary`, `tone-accent` and `tone-destructive` turn any element into a colored cell. They set the background and the text. Muted text, links and focus outlines inside adapt too, so you can put normal content in them.

```svelte run
<div class="grid w-full gap-0.75 border-3 bg-border sm:grid-cols-3">
  <div class="tone-primary p-6">
    <p class="text-lg/6 font-medium">12 files</p>
    <p class="text-sm text-muted-foreground">Uploaded today</p>
  </div>
  <div class="tone-accent p-6">
    <p class="text-lg/6 font-medium">3 drafts</p>
    <p class="text-sm text-muted-foreground">Open right now</p>
  </div>
  <div class="tone-destructive p-6">
    <p class="text-lg/6 font-medium">1 failed</p>
    <p class="text-sm text-muted-foreground">Needs a retry</p>
  </div>
</div>
```

## Lines

Lines are 3px between cells and 2px on controls. To draw cells yourself, put `gap-0.75` and `bg-border` on a grid and `bg-card` on its children, or use `divide-y-3` on a column. Neighbors then share one line.

See the [shadcn-svelte theming docs](https://shadcn-svelte.com/docs/theming) to learn how to add your own colors.

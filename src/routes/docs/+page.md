---
title: Introduction
description: shadcn-svelte components in the style of De Stijl.
---

This is a component registry for Svelte and Tailwind CSS. It takes the components of [shadcn-svelte](https://shadcn-svelte.com), keeps how they work, and gives them a new look. You copy the code into your project, so you can change everything.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header class="tone-accent">
    <Card.Title>Team plan</Card.Title>
    <Card.Description>Five seats, billed every month.</Card.Description>
  </Card.Header>
  <Card.Content>
    <p class="text-4xl font-medium">$48</p>
    <p class="text-muted-foreground">Next payment on 1 March</p>
  </Card.Content>
  <Card.Footer>
    <Button variant="outline" size="cell">Cancel</Button>
    <Button size="cell">Upgrade</Button>
  </Card.Footer>
</Card.Root>
```

## De Stijl

De Stijl was a Dutch art movement, founded in 1917 by Theo van Doesburg with Piet Mondrian and others. It reduced paintings, furniture and buildings to straight lines, right angles and flat primary colors next to black, white and gray. Mondrian called his version neoplasticism, and this project takes its name from it.

The components follow the same rules:

- A surface is a set of cells. Cells that touch share one line.
- Corners are square and colors are flat. There are no shadows and no gradients.
- Color has a meaning on controls. Blue is an action, yellow is the current item, red is a warning. Large cells can have any of the three.

## Use it

1. Follow the [installation guide](/docs/installation) to set up a project and add the theme.
2. Pick a [component](/docs/components) and run the command on its page.
3. Change the colors in one place, as shown in [Theming](/docs/theming).

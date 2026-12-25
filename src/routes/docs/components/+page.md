---
title: Components
description: Everything you can add to your project.
---

<script>
  import { components } from '#lib/navigation.js';
</script>

<!-- The last lines of the grid lie on the lines around it. -->
<ul class="cell -mr-0.75 grid grid-cols-2 border-b-0 sm:grid-cols-3">
  {#each components as { title, href } (href)}
    <li class="border-r-3 border-b-3">
      <a
        {href}
        class="flex h-14 items-center px-6 text-sm font-medium transition-colors hover:tone-accent focus-visible:outline-2 focus-visible:-outline-offset-6"
      >
        {title}
      </a>
    </li>
  {/each}
</ul>

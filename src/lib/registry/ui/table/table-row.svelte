<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLTableRowElement>> = $props();
</script>

<tr
  bind:this={ref}
  data-slot="table-row"
  class={cn(
    'border-b border-foreground/15 transition-colors duration-150 not-data-[state=selected]:hover:bg-muted not-data-[state=selected]:has-aria-expanded:bg-muted data-[state=selected]:tone-accent',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</tr>

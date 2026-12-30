<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="trace-icon"
  aria-hidden="true"
  class={cn(
    "flex size-4 shrink-0 items-center justify-center first:size-6 first:border-2 first:border-input first:bg-card in-data-[status=error]:first:tone-destructive in-data-[status=running]:first:tone-accent [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 first:[&_svg:not([class*='size-'])]:size-3.5",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>

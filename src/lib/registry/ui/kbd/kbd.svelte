<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<kbd
  bind:this={ref}
  data-slot="kbd"
  class={cn(
    "pointer-events-none inline-flex h-6 w-fit min-w-6 items-center justify-center gap-1 bg-secondary px-1.5 font-sans text-xs font-medium text-secondary-foreground select-none in-data-[slot=tooltip-content]:h-5 in-data-[slot=tooltip-content]:min-w-5 in-data-[slot=tooltip-content]:bg-background in-data-[slot=tooltip-content]:text-foreground [&_svg:not([class*='size-'])]:size-3",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</kbd>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="alert-dialog-media"
  class={cn(
    "row-span-2 -my-6 -ms-6 flex w-14.75 items-center justify-center border-e-3 border-input bg-primary text-primary-foreground *:[svg:not([class*='size-'])]:size-5",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

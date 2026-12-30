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
  class={cn(
    'relative flex flex-col divide-border max-md:divide-y-3 md:flex-row md:divide-x-3',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

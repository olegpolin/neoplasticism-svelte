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

<div
  bind:this={ref}
  data-slot="sidebar-header"
  data-sidebar="header"
  class={cn(
    'flex flex-col divide-y-3 divide-sidebar-border border-b-3 border-sidebar-border',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

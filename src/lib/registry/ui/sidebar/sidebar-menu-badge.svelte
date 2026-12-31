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
  data-slot="sidebar-menu-badge"
  data-sidebar="menu-badge"
  class={cn(
    'pointer-events-none absolute end-5 top-0 flex h-9 items-center justify-center text-xs font-medium tabular-nums select-none group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:h-14 peer-data-[size=sm]/menu-button:h-8 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

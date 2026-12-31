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
  data-slot="drawer-header"
  class={cn(
    'flex flex-col gap-1 border-b-3 border-input p-6 last:border-b-0 has-[+[data-slot=drawer-footer]]:-mb-0.75',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

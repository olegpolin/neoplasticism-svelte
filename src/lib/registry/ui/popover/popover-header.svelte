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
  data-slot="popover-header"
  class={cn(
    '-mx-4 -mt-4 flex flex-col border-b-2 border-input p-4 last:-mb-4 last:border-b-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

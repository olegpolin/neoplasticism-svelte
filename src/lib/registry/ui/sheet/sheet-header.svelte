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
  data-slot="sheet-header"
  class={cn(
    'flex flex-col gap-1 border-b-3 border-input p-6 pe-16 not-has-[~:not(button)]:border-b-0 has-[+[data-slot=sheet-footer]]:-mb-0.75',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

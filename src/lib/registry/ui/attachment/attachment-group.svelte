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
  data-slot="attachment-group"
  class={cn(
    'flex w-fit max-w-full min-w-0 snap-x snap-mandatory scrollbar-none overflow-x-auto overscroll-x-contain border-2 border-input focus-visible:outline-2 focus-visible:outline-offset-2 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start *:data-[slot=attachment]:border-0 *:data-[slot=attachment]:not-last:border-e-2',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

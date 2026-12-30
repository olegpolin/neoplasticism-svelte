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
  data-slot="empty"
  class={cn(
    'flex w-full min-w-0 flex-1 flex-col divide-y-3 divide-border border-3 bg-card text-sm text-card-foreground',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

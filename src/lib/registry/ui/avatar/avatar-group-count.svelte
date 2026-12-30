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
  data-slot="avatar-group-count"
  class={cn(
    'flex size-8 shrink-0 items-center justify-center bg-foreground text-xs font-medium text-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 group-has-data-[size=sm]/avatar-group:text-[0.6875rem] [&>svg]:size-4 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

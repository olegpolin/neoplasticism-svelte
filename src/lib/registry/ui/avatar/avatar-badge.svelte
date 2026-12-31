<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="avatar-badge"
  class={cn(
    'absolute right-0 bottom-0 z-10 inline-flex items-center justify-center bg-primary text-primary-foreground select-none',
    'group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden',
    'group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:has-[>svg]:-right-1 group-data-[size=default]/avatar:has-[>svg]:-bottom-1 group-data-[size=default]/avatar:has-[>svg]:size-3.5 group-data-[size=default]/avatar:[&>svg]:size-2.5',
    'group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:has-[>svg]:size-4 group-data-[size=lg]/avatar:[&>svg]:size-3',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>

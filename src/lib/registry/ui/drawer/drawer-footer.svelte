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
  data-slot="drawer-footer"
  class={cn(
    'mt-auto flex flex-col-reverse gap-0.75 overflow-clip border-t-3 border-input *:h-14 *:border-0 *:px-6 *:ring-3 *:ring-input *:focus-visible:-outline-offset-6 *:focus-visible:outline-current sm:flex-row sm:*:flex-1',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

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
  data-slot="dialog-header"
  class={cn(
    '-mx-6 -mt-6 flex flex-col gap-1 border-b-3 border-input p-6 pe-16 not-has-[~:not(button)]:-mb-6 not-has-[~:not(button)]:border-b-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

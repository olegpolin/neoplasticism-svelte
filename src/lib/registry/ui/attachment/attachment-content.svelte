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
  data-slot="attachment-content"
  class={cn(
    'max-w-full min-w-0 flex-1 self-center px-3 py-2 group-data-[orientation=vertical]/attachment:self-stretch group-data-[size=xs]/attachment:px-2 group-data-[size=xs]/attachment:py-1',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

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
  data-slot="trace"
  class={cn(
    'flex w-full min-w-0 flex-col gap-3 *:relative *:not-last:before:absolute *:not-last:before:top-6 *:not-last:before:-bottom-3 *:not-last:before:start-2.75 *:not-last:before:w-0.5 *:not-last:before:bg-input *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:text-start *:has-[>[data-slot=trace-line]]:focus-visible:outline-2 *:has-[>[data-slot=trace-line]]:focus-visible:outline-offset-2',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

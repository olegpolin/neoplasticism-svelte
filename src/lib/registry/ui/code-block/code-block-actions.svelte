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
  data-slot="code-block-actions"
  class={cn(
    'ms-auto flex shrink-0 self-stretch *:[button]:h-full *:[button]:w-12 *:[button]:border-0 *:[button]:border-s-3 *:[button]:border-border *:[button]:focus-visible:-outline-offset-6 *:[button]:focus-visible:outline-current sm:*:[button]:w-14 group-data-[size=sm]/code-block:*:[button]:w-9 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-0 [[data-slot=code-block]>&]:top-0 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:h-14.75 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:h-12.75 [[data-slot=code-block]>&]:border-b-3 [[data-slot=code-block]>&]:bg-card [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:duration-150 [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

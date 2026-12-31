<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    child,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const mergedProps = $derived({
    class: cn(
      'w-fit max-w-full min-w-0 overflow-hidden border-2 border-transparent px-4 py-2 text-sm wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-start [button,a]:transition-[background-color,filter] [button,a]:duration-150 [button,a]:focus-visible:outline-2 [button,a]:focus-visible:outline-offset-2',
      className,
    ),
    'data-slot': 'bubble-content',
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <div bind:this={ref} {...mergedProps}>
    {@render mergedProps.children?.()}
  </div>
{/if}

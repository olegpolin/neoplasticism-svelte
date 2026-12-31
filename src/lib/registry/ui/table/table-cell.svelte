<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLTdAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLTdAttributes> = $props();
</script>

<td
  bind:this={ref}
  data-slot="table-cell"
  class={cn(
    'h-13 px-3 py-2 align-middle whitespace-nowrap first:pl-(--table-inset,--spacing(3)) last:pr-(--table-inset,--spacing(3)) [&:has([role=checkbox])]:pr-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</td>

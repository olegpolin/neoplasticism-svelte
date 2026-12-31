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
  data-slot="card-footer"
  class={cn(
    'flex min-h-14 items-center px-(--card-spacing) py-3 group-data-[size=sm]/card:min-h-12 has-data-[size=cell]:gap-0.75 has-data-[size=cell]:overflow-clip has-data-[size=cell]:p-0',
    '*:data-[size=cell]:px-(--card-spacing) *:data-[size=cell]:ring-3 *:data-[size=cell]:ring-border group-data-[size=sm]/card:*:data-[size=cell]:min-h-12',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

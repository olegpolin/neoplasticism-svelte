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
  data-slot="empty-content"
  class={cn(
    'flex flex-col gap-4 p-6 has-data-[size=cell]:flex-row has-data-[size=cell]:gap-0.75 has-data-[size=cell]:overflow-clip has-data-[size=cell]:p-0 *:data-[size=cell]:ring-3 *:data-[size=cell]:ring-border',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

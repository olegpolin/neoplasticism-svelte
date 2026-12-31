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
  data-slot="code-block-footer"
  class={cn(
    'flex min-w-0 shrink-0 items-center gap-2 px-(--code-spacing) py-3 text-sm text-muted-foreground has-data-[size=cell]:p-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

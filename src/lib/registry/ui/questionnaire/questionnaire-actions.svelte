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
  data-slot="questionnaire-actions"
  class={cn('flex w-full flex-wrap gap-0.75 overflow-clip *:ring-3 *:ring-border', className)}
  {...restProps}
>
  {@render children?.()}
</div>

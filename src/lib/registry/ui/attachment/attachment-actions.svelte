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
  data-slot="attachment-actions"
  class={cn(
    'relative z-20 flex shrink-0 self-stretch group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-0 group-data-[orientation=vertical]/attachment:end-0 group-data-[orientation=vertical]/attachment:border-b-2 border-input *:h-full *:border-0 *:border-s-2 *:border-input group-data-[orientation=vertical]/attachment:*:size-8 group-data-[orientation=vertical]/attachment:*:bg-card *:focus-visible:-outline-offset-4',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

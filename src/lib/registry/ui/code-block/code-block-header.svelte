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
  data-slot="code-block-header"
  class={cn(
    'flex h-14 min-w-0 shrink-0 items-center group-data-[size=sm]/code-block:h-9 group-data-[variant=destructive]/code-block:tone-destructive *:has-[>[data-slot=code-block-title]]:min-w-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

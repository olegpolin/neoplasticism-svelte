<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLParagraphElement>> = $props();
</script>

<p
  bind:this={ref}
  data-slot="field-description"
  class={cn(
    'text-left text-xs font-normal text-pretty text-muted-foreground [[data-slot=field-legend]+&]:-mt-2 [[data-variant=legend]+&]:text-sm [&>a]:underline [&>a]:underline-offset-4 [&>a]:hover:text-foreground',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</p>

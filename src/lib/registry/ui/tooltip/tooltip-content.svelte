<script lang="ts">
  import { Tooltip as TooltipPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import TooltipPortal from './tooltip-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 6,
    side = 'top',
    portalProps,
    ...restProps
  }: TooltipPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof TooltipPortal>>;
  } = $props();
</script>

<TooltipPortal {...portalProps}>
  <TooltipPrimitive.Content
    bind:ref
    data-slot="tooltip-content"
    {sideOffset}
    {side}
    class={cn(
      'z-50 inline-flex w-fit max-w-xs items-center gap-2 bg-foreground px-2 py-1 text-xs font-medium text-background duration-150 not-data-closed:animate-in not-data-closed:fade-in-0 data-closed:animate-out data-closed:fade-out-0 has-data-[slot=kbd]:pr-1',
      className,
    )}
    {...restProps}
  />
</TooltipPortal>

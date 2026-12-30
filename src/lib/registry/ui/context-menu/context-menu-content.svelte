<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import type { WithoutChildrenOrChild } from '#lib/utils.js';
  import ContextMenuPortal from './context-menu-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    portalProps,
    class: className,
    ...restProps
  }: ContextMenuPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ContextMenuPortal>>;
  } = $props();
</script>

<ContextMenuPortal {...portalProps}>
  <ContextMenuPrimitive.Content
    bind:ref
    data-slot="context-menu-content"
    class={cn(
      'z-50 max-h-(--bits-context-menu-content-available-height) min-w-40 overflow-x-hidden overflow-y-auto border-2 border-input bg-popover text-popover-foreground duration-150 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0',
      className,
    )}
    {...restProps}
  />
</ContextMenuPortal>

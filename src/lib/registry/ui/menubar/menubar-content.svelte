<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import MenubarPortal from './menubar-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 0,
    alignOffset = -2,
    align = 'start',
    side = 'bottom',
    portalProps,
    ...restProps
  }: MenubarPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof MenubarPortal>>;
  } = $props();
</script>

<MenubarPortal {...portalProps}>
  <MenubarPrimitive.Content
    bind:ref
    data-slot="menubar-content"
    {align}
    {alignOffset}
    {side}
    {sideOffset}
    class={cn(
      'z-50 max-h-(--bits-menubar-content-available-height) min-w-40 overflow-x-hidden overflow-y-auto border-2 border-input bg-popover text-popover-foreground duration-150 outline-none data-open:animate-in data-open:fade-in-0',
      className,
    )}
    {...restProps}
  />
</MenubarPortal>

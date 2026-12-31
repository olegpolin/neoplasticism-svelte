<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import MenubarPortal from './menubar-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    align = 'start',
    alignOffset = -2,
    portalProps,
    ...restProps
  }: MenubarPrimitive.SubContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof MenubarPortal>>;
  } = $props();
</script>

<MenubarPortal {...portalProps}>
  <MenubarPrimitive.SubContent
    bind:ref
    data-slot="menubar-sub-content"
    {align}
    {alignOffset}
    class={cn(
      'z-50 min-w-32 overflow-hidden border-2 border-input bg-popover text-popover-foreground duration-150 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0',
      className,
    )}
    {...restProps}
  />
</MenubarPortal>

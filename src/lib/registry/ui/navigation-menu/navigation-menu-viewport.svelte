<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.ViewportProps = $props();
</script>

<div class="absolute start-0 top-full isolate z-50 -mt-0.5 flex justify-center">
  <NavigationMenuPrimitive.Viewport
    bind:ref
    data-slot="navigation-menu-viewport"
    class={cn(
      'relative box-content h-(--bits-navigation-menu-viewport-height) w-full overflow-hidden border-2 border-input bg-popover text-popover-foreground duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 md:w-(--bits-navigation-menu-viewport-width)',
      className,
    )}
    {...restProps}
  />
</div>

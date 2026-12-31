<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.LinkProps = $props();
</script>

<NavigationMenuPrimitive.Link
  bind:ref
  data-slot="navigation-menu-link"
  class={cn(
    "flex items-center gap-3 px-3 py-1.5 text-sm hover:bg-muted focus-visible:-outline-offset-4 focus-visible:outline-2 focus-visible:outline-current aria-[current=page]:tone-accent in-data-[slot=navigation-menu-content]:hover:tone-accent in-data-[slot=navigation-menu-content]:focus-visible:tone-accent [&_svg:not([class*='size-'])]:size-4",
    className,
  )}
  {...restProps}
/>

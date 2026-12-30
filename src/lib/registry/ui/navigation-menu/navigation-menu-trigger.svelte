<script lang="ts" module>
  import { tv } from 'tailwind-variants';
  import { cn } from '#lib/utils.js';

  export const navigationMenuTriggerStyle = tv({
    base: 'inline-flex h-8 w-max items-center justify-center gap-2 px-3.5 text-sm font-medium transition-colors duration-150 hover:bg-muted focus-visible:-outline-offset-4 focus-visible:outline-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50 aria-expanded:tone-accent',
  });
</script>

<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: NavigationMenuPrimitive.TriggerProps = $props();
</script>

<NavigationMenuPrimitive.Trigger
  bind:ref
  data-slot="navigation-menu-trigger"
  class={cn(navigationMenuTriggerStyle(), 'group/navigation-menu-trigger', className)}
  {...restProps}
>
  {@render children?.()}
  <ChevronDownIcon
    class="size-4 transition-transform duration-150 group-data-open/navigation-menu-trigger:rotate-180"
    aria-hidden="true"
  />
</NavigationMenuPrimitive.Trigger>

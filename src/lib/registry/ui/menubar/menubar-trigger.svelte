<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: MenubarPrimitive.TriggerProps = $props();
</script>

<MenubarPrimitive.Trigger
  bind:ref
  data-slot="menubar-trigger"
  class={cn(
    'flex items-center px-3.5 text-sm font-medium transition-colors duration-150 select-none hover:bg-muted focus-visible:-outline-offset-4 focus-visible:outline-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50 aria-expanded:tone-accent',
    className,
  )}
  {...restProps}
/>

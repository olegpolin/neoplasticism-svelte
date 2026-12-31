<script lang="ts">
  import { Tabs as TabsPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: TabsPrimitive.TriggerProps = $props();
</script>

<TabsPrimitive.Trigger
  bind:ref
  data-slot="tabs-trigger"
  class={cn(
    "inline-flex flex-1 items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 group-data-vertical/tabs:justify-start focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    'group-data-[variant=default]/tabs-list:bg-card group-data-[variant=default]/tabs-list:hover:bg-muted group-data-[variant=default]/tabs-list:focus-visible:-outline-offset-4 group-data-[variant=default]/tabs-list:focus-visible:outline-current group-data-[variant=default]/tabs-list:disabled:bg-secondary group-data-[variant=default]/tabs-list:data-[state=active]:bg-accent group-data-[variant=default]/tabs-list:data-[state=active]:text-accent-foreground',
    'group-data-[variant=line]/tabs-list:text-muted-foreground group-data-[variant=line]/tabs-list:disabled:opacity-50 group-data-[variant=line]/tabs-list:hover:text-foreground group-data-[variant=line]/tabs-list:data-[state=active]:border-current group-data-[variant=line]/tabs-list:data-[state=active]:text-foreground',
    className,
  )}
  {...restProps}
/>

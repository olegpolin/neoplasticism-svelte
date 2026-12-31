<script lang="ts">
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.DayProps = $props();
</script>

<CalendarPrimitive.Day
  bind:ref
  class={cn(
    'flex size-full flex-col items-center justify-center border-y-2 border-transparent text-sm/4 transition-[background-color,color,filter] duration-150 select-none not-data-selected:hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-6',
    'data-today:border-x-2 data-today:border-input data-outside-month:not-data-selected:text-muted-foreground',
    'data-selected:font-medium data-selected:tone-primary',
    'data-selected:hover:brightness-90 dark:data-selected:hover:brightness-115',
    'data-disabled:pointer-events-none data-disabled:opacity-50 data-unavailable:line-through data-unavailable:not-data-selected:text-muted-foreground',
    // Extra text, such as a price
    '[&>span]:text-xs/4 [&>span]:font-normal [&>span]:text-muted-foreground',
    className,
  )}
  {...restProps}
/>

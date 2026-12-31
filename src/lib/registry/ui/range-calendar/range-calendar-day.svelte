<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.DayProps = $props();
</script>

<RangeCalendarPrimitive.Day
  bind:ref
  class={cn(
    'flex size-full flex-col items-center justify-center border-y-2 border-transparent text-sm/4 transition-[background-color,color,filter] duration-150 select-none not-data-selected:hover:bg-muted data-highlighted:not-data-selected:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-6',
    'data-today:border-x-2 data-today:border-input data-outside-month:not-data-selected:text-muted-foreground',
    'data-range-start:tone-primary data-range-end:tone-primary data-range-start:font-medium data-range-end:font-medium',
    'data-range-middle:border-b-accent-foreground data-range-middle:font-medium data-range-middle:tone-accent data-range-middle:data-today:border-accent-foreground',
    'data-selected:hover:brightness-90 dark:data-selected:hover:brightness-115',
    'data-disabled:pointer-events-none data-disabled:opacity-50 data-unavailable:line-through data-unavailable:not-data-selected:text-muted-foreground',
    // Extra text, such as a price
    '[&>span]:text-xs/4 [&>span]:font-normal [&>span]:text-muted-foreground',
    className,
  )}
  {...restProps}
/>

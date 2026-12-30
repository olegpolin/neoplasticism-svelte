<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.HeadCellProps = $props();
</script>

<RangeCalendarPrimitive.HeadCell
  bind:ref
  class={cn(
    'flex h-(--cell-size) min-w-(--cell-size) flex-1 items-center justify-center text-xs font-medium text-muted-foreground',
    className,
  )}
  {...restProps}
/>

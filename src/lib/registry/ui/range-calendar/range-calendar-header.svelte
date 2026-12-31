<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.HeaderProps = $props();
</script>

<RangeCalendarPrimitive.Header
  bind:ref
  class={cn(
    'flex h-12.75 w-full items-center divide-x-3 divide-border border-b-3 border-border pe-25.5 text-sm font-medium',
    className,
  )}
  {...restProps}
/>

<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    onchange,
    ...restProps
  }: WithoutChildrenOrChild<RangeCalendarPrimitive.MonthSelectProps> = $props();
</script>

<span
  class={cn(
    'relative flex h-full flex-1 transition-colors duration-150 hover:bg-muted has-focus-visible:outline-2 has-focus-visible:-outline-offset-6',
    className,
  )}
>
  <RangeCalendarPrimitive.MonthSelect
    bind:ref
    class="absolute inset-0 bg-popover text-base text-popover-foreground opacity-0"
    {...restProps}
  >
    {#snippet child({ props, monthItems, selectedMonthItem })}
      <select {...props} {value} {onchange}>
        {#each monthItems as monthItem (monthItem.value)}
          <option
            value={monthItem.value}
            selected={
              value !== undefined
                ? monthItem.value === value
                : monthItem.value === selectedMonthItem?.value
            }
          >
            {monthItem.label}
          </option>
        {/each}
      </select>
      <span
        class="flex flex-1 items-center justify-between gap-1.5 px-2.5 whitespace-nowrap select-none"
        aria-hidden="true"
      >
        {monthItems.find((item) => item.value === value)?.label || selectedMonthItem?.label}
        <ChevronDownIcon class="size-3.5" />
      </span>
    {/snippet}
  </RangeCalendarPrimitive.MonthSelect>
</span>

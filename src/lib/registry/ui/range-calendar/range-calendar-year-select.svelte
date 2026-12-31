<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    ...restProps
  }: WithoutChildrenOrChild<RangeCalendarPrimitive.YearSelectProps> = $props();
</script>

<span
  class={cn(
    'relative flex h-full flex-1 transition-colors duration-150 hover:bg-muted has-focus-visible:outline-2 has-focus-visible:-outline-offset-6',
    className,
  )}
>
  <RangeCalendarPrimitive.YearSelect
    bind:ref
    class="absolute inset-0 bg-popover text-base text-popover-foreground opacity-0"
    {...restProps}
  >
    {#snippet child({ props, yearItems, selectedYearItem })}
      <select {...props} {value}>
        {#each yearItems as yearItem (yearItem.value)}
          <option
            value={yearItem.value}
            selected={
              value !== undefined
                ? yearItem.value === value
                : yearItem.value === selectedYearItem?.value
            }
          >
            {yearItem.label}
          </option>
        {/each}
      </select>
      <span
        class="flex flex-1 items-center justify-between gap-1.5 px-2.5 whitespace-nowrap select-none"
        aria-hidden="true"
      >
        {yearItems.find((item) => item.value === value)?.label || selectedYearItem?.label || value}
        <ChevronDownIcon class="size-3.5" />
      </span>
    {/snippet}
  </RangeCalendarPrimitive.YearSelect>
</span>

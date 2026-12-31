<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { DateFormatter, type DateValue, getLocalTimeZone } from '@internationalized/date';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const df = new DateFormatter('en-US', {
    dateStyle: 'long',
  });

  let value = $state<DateValue | undefined>();
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="outline"
        data-empty={!value}
        class="w-56 justify-between px-2.5 font-normal data-[empty=true]:text-muted-foreground"
      >
        {value ? df.format(value.toDate(getLocalTimeZone())) : 'Pick a date'}
        <ChevronDownIcon class="text-foreground" />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content aria-label="Choose a date" class="w-auto border-3 p-0" align="start">
    <Calendar type="single" bind:value />
  </Popover.Content>
</Popover.Root>

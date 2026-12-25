<script lang="ts">
  import { CalendarDate } from '@internationalized/date';
  import * as Card from '#lib/components/ui/card/index.js';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  let value = $state({
    start: new CalendarDate(2026, 12, 14),
    end: new CalendarDate(2026, 12, 18),
  });

  const day = (date?: CalendarDate) =>
    date
      ?.toDate('UTC')
      .toLocaleDateString('en', { day: 'numeric', month: 'long', timeZone: 'UTC' });
</script>

<Card.Root>
  <RangeCalendar bind:value class="w-full" />
  <Card.Header>
    <Card.Title class="text-sm">Payout window</Card.Title>
    <Card.Description>
      {value.start && value.end ? `${day(value.start)} to ${day(value.end)}` : 'Pick two dates.'}
    </Card.Description>
  </Card.Header>
</Card.Root>

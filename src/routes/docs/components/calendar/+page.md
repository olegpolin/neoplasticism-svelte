---
title: Calendar
description: A calendar component that allows users to select a date or a range of dates.
doc: https://bits-ui.com/docs/components/calendar
api: https://bits-ui.com/docs/components/calendar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type CalendarDate } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  let value = $state<CalendarDate | undefined>(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value class="border-3" />
```

## Installation

<InstallCommand name="calendar" />

## Usage

```svelte
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  let value = $state(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value class="border-3" />
```

See the [Bits UI Calendar](https://bits-ui.com/docs/components/calendar) documentation for more information.

## About

The `<Calendar />` component is built on top of the [Bits UI Calendar](https://bits-ui.com/docs/components/calendar) component, which uses the [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/index.html) package to handle dates.

## Date Picker

You can use the `<Calendar />` component to build a date picker. See the [Date Picker](/docs/components/date-picker) page for more information.

## Basic

A basic calendar component. The calendar has no border of its own, so `class="border-3"` draws one. Today is outlined.

```svelte run
<script lang="ts">
  import { Calendar } from '#lib/components/ui/calendar/index.js';
</script>

<Calendar type="single" class="border-3" />
```

## Range Calendar

Use the [`RangeCalendar`](/docs/components/range-calendar) component to enable range selection.

```svelte run
<script lang="ts">
  import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';
  import type { DateRange } from 'bits-ui';

  const start = new CalendarDate(today(getLocalTimeZone()).year, 1, 12);

  let value = $state<DateRange | undefined>({
    start,
    end: start.add({ days: 30 })
  });
</script>

<RangeCalendar bind:value numberOfMonths={2} class="border-3" />
```

## Month and Year Selector

Use `captionLayout="dropdown"` to show month and year dropdowns.

```svelte run
<script lang="ts">
  import { Calendar } from '#lib/components/ui/calendar/index.js';
</script>

<Calendar type="single" captionLayout="dropdown" class="border-3" />
```

## Presets

```svelte run
<script lang="ts">
  import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const presets = [
    { label: 'Today', value: 0 },
    { label: 'In 3 days', value: 3 },
    { label: 'In a week', value: 7 },
    { label: 'In 2 weeks', value: 14 }
  ];

  let value = $state<CalendarDate | undefined>(
    new CalendarDate(today(getLocalTimeZone()).year, 2, 12)
  );
  let placeholder = $state<CalendarDate>(today(getLocalTimeZone()));
</script>

<Card.Root size="sm">
  <Calendar type="single" bind:value bind:placeholder fixedWeeks />
  <Card.Footer class="grid grid-cols-2">
    {#each presets as preset (preset.value)}
      <Button
        variant="outline"
        size="cell"
        onclick={() => {
          const newDate = today(getLocalTimeZone()).add({ days: preset.value });
          value = newDate;
          placeholder = newDate;
        }}
      >
        {preset.label}
      </Button>
    {/each}
  </Card.Footer>
</Card.Root>
```

## Date and Time Picker

```svelte run
<script lang="ts">
  import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  const now = today(getLocalTimeZone());

  let value = $state<CalendarDate | undefined>(new CalendarDate(now.year, now.month, 12));
</script>

<Card.Root size="sm">
  <Calendar type="single" bind:value />
  <Card.Content class="grid gap-3 sm:grid-cols-2">
    <Field.Field>
      <Field.Label for="time-from">Start time</Field.Label>
      <Input id="time-from" type="time" value="10:30" />
    </Field.Field>
    <Field.Field>
      <Field.Label for="time-to">End time</Field.Label>
      <Input id="time-to" type="time" value="12:30" />
    </Field.Field>
  </Card.Content>
</Card.Root>
```

## Booked dates

```svelte run
<script lang="ts">
  import { CalendarDate, getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const year = today(getLocalTimeZone()).year;

  let value = $state<CalendarDate | undefined>(new CalendarDate(year, 2, 3));

  const bookedDates = Array.from({ length: 15 }, (_, i) => new CalendarDate(year, 2, 12 + i));

  function isBooked(date: DateValue) {
    return bookedDates.some((d) => d.compare(date) === 0);
  }
</script>

<Calendar type="single" bind:value isDateUnavailable={isBooked} class="border-3" />
```

## Custom Cell Size

```svelte run
<script lang="ts">
  import { CalendarDate, getLocalTimeZone, isWeekend, today } from '@internationalized/date';
  import {
    Day as RangeCalendarDay,
    RangeCalendar
  } from '#lib/components/ui/range-calendar/index.js';
  import type { DateRange } from 'bits-ui';

  const start = new CalendarDate(today(getLocalTimeZone()).year, 12, 8);

  let value = $state<DateRange | undefined>({
    start,
    end: start.add({ days: 10 })
  });
</script>

<RangeCalendar
  bind:value
  captionLayout="dropdown"
  class="border-3 md:[--cell-size:--spacing(12)]"
>
  {#snippet day({ day, outsideMonth })}
    <RangeCalendarDay>
      {day.day}
      {#if !outsideMonth}
        <span>{isWeekend(day, 'en-US') ? '$120' : '$100'}</span>
      {/if}
    </RangeCalendarDay>
  {/snippet}
</RangeCalendar>
```

You can customize the size of calendar cells using the `--cell-size` CSS variable. In a wider parent the days share the extra width. You can also make it responsive by using breakpoint-specific values:

```svelte
<Calendar
  type="single"
  bind:value
  class="border-3 [--cell-size:--spacing(11)] md:[--cell-size:--spacing(12)]"
/>
```

Or use fixed values:

```svelte
<Calendar
  type="single"
  bind:value
  class="border-3 [--cell-size:2.75rem] md:[--cell-size:3rem]"
/>
```

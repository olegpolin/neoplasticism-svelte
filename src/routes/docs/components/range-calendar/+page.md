---
title: Range Calendar
description: A calendar component that allows users to select a range of dates.
doc: https://bits-ui.com/docs/components/range-calendar
api: https://bits-ui.com/docs/components/range-calendar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone());
  const end = start.add({ days: 7 });

  let value = $state({
    start,
    end
  });
</script>

<RangeCalendar bind:value class="border-3" />
```

## Installation

<InstallCommand name="range-calendar" />

## Usage

```svelte
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone());

  let value = $state({ start, end: start.add({ days: 7 }) });
</script>

<RangeCalendar bind:value class="border-3" />
```

## About

The `<RangeCalendar />` component is built on top of the [Bits Range Calendar](https://www.bits-ui.com/docs/components/range-calendar) component, which uses the [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/index.html) package to handle dates.

## Multiple Months

Use `numberOfMonths` to show more than one month.

```svelte run
<script lang="ts">
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';
</script>

<RangeCalendar numberOfMonths={2} class="border-3" />
```

## Limit the Range

Use `minDays` and `maxDays` to set how long a range can be, and `minValue` to rule out earlier dates.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const now = today(getLocalTimeZone());
</script>

<RangeCalendar minDays={2} maxDays={7} minValue={now} class="border-3" />
```

## Date Picker

To open the calendar from a button, see the range picker on the [Date Picker](/docs/components/date-picker#range-picker) page.

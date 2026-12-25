---
title: Chart
description: Beautiful charts. Built using LayerChart. Copy and paste into your apps.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'Jan', contributions: 186 },
    { month: 'Feb', contributions: 305 },
    { month: 'Mar', contributions: 237 },
    { month: 'Apr', contributions: 173 },
    { month: 'May', contributions: 209 },
    { month: 'Jun', contributions: 264 }
  ];

  const chartConfig = {
    contributions: { label: 'Contributions', color: 'var(--chart-1)' }
  } satisfies Chart.ChartConfig;

  // The current month is yellow.
  const colors = chartData.map((_, i) =>
    i === chartData.length - 1 ? 'var(--chart-2)' : 'var(--color-contributions)'
  );
</script>

<Card.Root class="w-full max-w-md">
  <Card.Header>
    <Card.Title>Contribution history</Card.Title>
    <Card.Description>Last 6 months</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig} class="aspect-auto h-64 w-full">
      <BarChart
        data={chartData}
        x="month"
        y="contributions"
        c="month"
        cRange={colors}
        axis="x"
        grid={false}
        labels
        padding={{ bottom: 24 }}
        bandPadding={0.25}
        props={{ bars: { radius: 0, strokeWidth: 0 } }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip nameKey="contributions" />
        {/snippet}
      </BarChart>
    </Chart.Container>
  </Card.Content>
  <Card.Content class="grid grid-cols-2 gap-0.75 bg-border p-0">
    <div class="bg-card p-(--card-spacing)">
      <p class="text-3xl font-medium tabular-nums">1,374</p>
      <p>In total</p>
    </div>
    <div class="tone-accent p-(--card-spacing)">
      <p class="text-3xl font-medium tabular-nums">+26%</p>
      <p>June on May</p>
    </div>
  </Card.Content>
</Card.Root>
```

Charts are built with [LayerChart](https://layerchart.com). You compose them from LayerChart components and bring in the parts from `chart`, such as `Chart.Tooltip`, where you need them.

LayerChart is not wrapped, so you can follow its docs and upgrade path directly.

## Installation

<InstallCommand name="chart" />

## Usage

```svelte
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';
</script>

<Chart.Container config={chartConfig}>
  <BarChart data={chartData} x="month" y="desktop">
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

## Your First Chart

Build a bar chart with an axis, a grid, a tooltip and a legend.

### Define your data

The data below holds the number of desktop and mobile users for each month. It can have any shape: `x` and the series keys tell the chart which fields to read.

```svelte
<script lang="ts">
  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 73, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'June', desktop: 214, mobile: 140 }
  ];
</script>
```

### Define your chart config

The chart config holds the labels, icons and colors for each series.

```svelte
<script lang="ts">
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-4)' }
  } satisfies Chart.ChartConfig;
</script>
```

### Build your chart

`BarChart` is one of LayerChart's simplified charts. It sets up the scales, axes and grid, and you can customize each part. Give `Chart.Container` a `min-h-*` class so the chart can size itself. LayerChart rounds the end of a bar, so set `radius: 0` to keep it square.

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 73, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'June', desktop: 214, mobile: 140 }
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-4)' }
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="min-h-50 w-full">
  <BarChart
    data={chartData}
    x="month"
    axis="x"
    bandPadding={0.25}
    groupPadding={0.06}
    seriesLayout="group"
    series={[
      { key: 'desktop', ...chartConfig.desktop },
      { key: 'mobile', ...chartConfig.mobile }
    ]}
    props={{
      bars: { radius: 0, strokeWidth: 0 },
      xAxis: { format: (month: string) => month.slice(0, 3) }
    }}
    tooltipContext={false}
  />
</Chart.Container>
```

### Format the axis

Use `props` to pass props to the parts of the chart. In the chart above, a custom format on the x axis shortens each month to three letters.

```svelte
<BarChart
  props={{
    xAxis: { format: (month: string) => month.slice(0, 3) }
  }}
/>
```

### Add a tooltip and a legend

Remove `tooltipContext={false}` and render `Chart.Tooltip` in the `tooltip` snippet. Add `legend` to show a legend below the chart.

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 73, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'June', desktop: 214, mobile: 140 }
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-4)' }
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="min-h-50 w-full">
  <BarChart
    data={chartData}
    x="month"
    axis="x"
    bandPadding={0.25}
    groupPadding={0.06}
    seriesLayout="group"
    series={[
      { key: 'desktop', ...chartConfig.desktop },
      { key: 'mobile', ...chartConfig.mobile }
    ]}
    legend
    props={{
      bars: { radius: 0, strokeWidth: 0 },
      xAxis: { format: (month: string) => month.slice(0, 3) }
    }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

### Highlight a bar

To give one bar its own color, map a field to colors with `c` and `cRange` instead of using `series`. Yellow marks the current value.

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { day: 'Mon', visitors: 222, color: 'var(--color-visitors)' },
    { day: 'Tue', visitors: 197, color: 'var(--color-visitors)' },
    { day: 'Wed', visitors: 267, color: 'var(--color-visitors)' },
    { day: 'Thu', visitors: 342, color: 'var(--color-today)' }
  ];

  const chartConfig = {
    visitors: { label: 'Visitors', color: 'var(--chart-1)' },
    today: { label: 'Today', color: 'var(--chart-2)' }
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="aspect-auto h-60 w-full">
  <BarChart
    data={chartData}
    x="day"
    y="visitors"
    c="day"
    cRange={chartData.map((d) => d.color)}
    labels
    bandPadding={0.25}
    props={{ bars: { radius: 0, strokeWidth: 0 } }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip nameKey="visitors" />
    {/snippet}
  </BarChart>
</Chart.Container>
```

## Chart Config

The chart config is where you define the labels, icons and colors for a chart.

It is intentionally decoupled from chart data.

This allows you to share config and color tokens between charts. It also works on its own for cases where your data or color tokens live remotely or in a different format.

```svelte
<script lang="ts">
  import MonitorIcon from '@lucide/svelte/icons/monitor';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartConfig = {
    desktop: {
      label: 'Desktop',
      icon: MonitorIcon,
      // Any CSS color, such as 'oklch(0.6 0.2 260)' or 'var(--chart-1)'.
      color: 'var(--chart-1)'
    },
    mobile: {
      label: 'Mobile',
      // Or a theme object with a color for light and dark.
      theme: {
        light: '#2563eb',
        dark: '#60a5fa'
      }
    }
  } satisfies Chart.ChartConfig;
</script>
```

## Theming

You can use css variables (recommended) or color values in any color format, such as hex, hsl, or oklch.

### CSS Variables

Define your colors in your CSS file:

```css title="src/routes/layout.css"
:root {
  --chart-1: #1b3a98; /* blue */
  --chart-2: #f7c600; /* yellow, the current value */
  --chart-3: #d8120b; /* red */
  --chart-4: #8e8e8a; /* gray */
  --chart-5: #0b0b0c; /* ink */
}

.dark {
  --chart-1: #4a6be0;
  --chart-2: #efc111;
  --chart-3: #cf2a1c;
  --chart-4: #77777c;
  --chart-5: #f0f0ee;
}
```

Yellow is faint on white, so add labels or a legend when a series depends on it.

Then use them in your `chartConfig`:

```svelte
<script lang="ts">
  const chartConfig = {
    desktop: {
      label: 'Desktop',
      color: 'var(--chart-1)'
    },
    mobile: {
      label: 'Mobile',
      color: 'var(--chart-2)'
    }
  } satisfies Chart.ChartConfig;
</script>
```

### Other Formats

You can also define your colors directly in the chart config. Use the color format you prefer.

```svelte
<script lang="ts">
  const chartConfig = {
    desktop: {
      label: 'Desktop',
      color: '#2563eb'
    }
  } satisfies Chart.ChartConfig;
</script>
```

### Using Colors

To use the theme colors in your chart, reference the colors using the format `var(--color-KEY)`.

#### Components

```svelte
<Bar fill="var(--color-desktop)" />
```

#### Chart Data

```ts
const chartData = [
  { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, color: 'var(--color-safari)' }
];
```

#### Tailwind

```svelte
<Label class="fill-(--color-desktop)" />
```

## Tooltip

`Chart.Tooltip` shows a label, and an indicator, name and value for each series. Hover the bars to compare the indicators.

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 173, mobile: 190 }
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-4)' }
  } satisfies Chart.ChartConfig;

  const indicators = ['dot', 'line', 'dashed'] as const;
</script>

<div class="grid w-full gap-6 sm:grid-cols-3">
  {#each indicators as indicator (indicator)}
    <figure class="flex min-w-0 flex-col gap-2">
      <Chart.Container config={chartConfig} class="aspect-auto h-40 w-full">
        <BarChart
          data={chartData}
          x="month"
          axis={false}
          grid={false}
          bandPadding={0.25}
          groupPadding={0.06}
          seriesLayout="group"
          series={[
            { key: 'desktop', ...chartConfig.desktop },
            { key: 'mobile', ...chartConfig.mobile }
          ]}
          props={{ bars: { radius: 0, strokeWidth: 0 } }}
        >
          {#snippet tooltip()}
            <Chart.Tooltip {indicator} />
          {/snippet}
        </BarChart>
      </Chart.Container>
      <figcaption class="text-center text-sm text-muted-foreground">{indicator}</figcaption>
    </figure>
  {/each}
</div>
```

### Props

Use the following props to customize the tooltip.

<div class="overflow-x-auto">

| Prop             | Type                     | Description                                             |
| :--------------- | :----------------------- | :------------------------------------------------------ |
| `labelKey`       | string                   | The config or data key to use for the label.            |
| `nameKey`        | string                   | The config or data key to use for the name.             |
| `indicator`      | `dot` `line` or `dashed` | The indicator style for the tooltip.                    |
| `hideLabel`      | boolean                  | Whether to hide the label.                              |
| `hideIndicator`  | boolean                  | Whether to hide the indicator.                          |
| `label`          | string                   | A custom label for the tooltip                          |
| `labelFormatter` | function                 | A function to format the label.                         |
| `formatter`      | Snippet                  | A snippet to provide flexible rendering of the tooltip. |

</div>

### Custom Keys

Colors come from the chart config. To use a custom key for tooltip label and names, use the `labelKey` and `nameKey` props.

```svelte
<script lang="ts">
  const chartData = [
    { browser: 'chrome', visitors: 187, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' }
  ];

  const chartConfig = {
    visitors: {
      label: 'Total visitors'
    },
    chrome: {
      label: 'Chrome',
      color: 'var(--chart-1)'
    },
    safari: {
      label: 'Safari',
      color: 'var(--chart-2)'
    }
  } satisfies Chart.ChartConfig;
</script>

<Chart.Tooltip labelKey="visitors" nameKey="browser" />
```

This will use `Total Visitors` for label and `Chrome` and `Safari` for the tooltip names.

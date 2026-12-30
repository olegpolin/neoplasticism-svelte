<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { day: 'Mon', visitors: 222 },
    { day: 'Tue', visitors: 197 },
    { day: 'Wed', visitors: 267 },
    { day: 'Thu', visitors: 245 },
    { day: 'Fri', visitors: 342 },
  ];

  const chartConfig = {
    visitors: { label: 'Visitors', color: 'var(--chart-1)' },
    today: { label: 'Today', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Visitors</Card.Title>
    <Card.Description>This week</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Visitors per day this week"
    >
      <BarChart
        data={chartData}
        x="day"
        y="visitors"
        c="day"
        cRange={chartData.map(({ day }) =>
          day === 'Fri' ? 'var(--color-today)' : 'var(--color-visitors)',
        )}
        axis="x"
        grid={false}
        labels
        bandPadding={0.2}
        padding={{ top: 16, bottom: 32 }}
        props={{ bars: { radius: 0, strokeWidth: 0 }, xAxis: { tickLength: 12 } }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip nameKey="visitors" />
        {/snippet}
      </BarChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="tone-accent">Today is the busiest day so far.</Card.Footer>
</Card.Root>

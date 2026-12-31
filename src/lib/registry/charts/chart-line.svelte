<script lang="ts">
  import { LineChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: new Date(2026, 0), current: 18.2, previous: 16.4 },
    { month: new Date(2026, 1), current: 17.1, previous: 17.8 },
    { month: new Date(2026, 2), current: 21.6, previous: 18.9 },
    { month: new Date(2026, 3), current: 20.4, previous: 21.3 },
    { month: new Date(2026, 4), current: 24.9, previous: 20.6 },
    { month: new Date(2026, 5), current: 27.3, previous: 21.8 },
    { month: new Date(2026, 6), current: 25.8, previous: 19.7 },
    { month: new Date(2026, 7), current: 31.4, previous: 22.5 },
  ];

  const chartConfig = {
    previous: { label: '2025', color: 'var(--chart-4)' },
    current: { label: '2026', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;

  const keys = Object.keys(chartConfig) as (keyof typeof chartConfig)[];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Revenue</Card.Title>
    <Card.Description>Thousands of euros, January to August</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Revenue per month, 2026 next to 2025"
    >
      <LineChart
        data={chartData}
        x="month"
        series={[
          { key: 'previous', ...chartConfig.previous, props: { 'stroke-dasharray': '6 4' } },
          { key: 'current', ...chartConfig.current },
        ]}
        legend
        padding={{ left: 32, right: 12, bottom: 64 }}
        props={{
          spline: { strokeWidth: 3 },
          xAxis: {
            ticks: chartData.length,
            tickLength: 12,
            format: (date: Date) => date.toLocaleDateString('en', { month: 'short' }),
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip
            labelFormatter={(date: Date) => date.toLocaleDateString('en', { month: 'long' })}
          />
        {/snippet}
      </LineChart>
    </Chart.Container>
    <div class="sr-only">
      <table>
        <thead>
          <tr>
            <th>Month</th>
            {#each Object.values(chartConfig) as { label } (label)}<th>{label}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each chartData as row (row.month)}
            <tr>
              <th>{row.month.toLocaleDateString('en', { month: 'long' })}</th>
              {#each keys as key (key)}<td>{row[key]}</td>{/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Card.Content>
  <Card.Footer>August is up 40% on last year.</Card.Footer>
</Card.Root>

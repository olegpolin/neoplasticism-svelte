<script lang="ts">
  import { AreaChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: new Date(2026, 0), video: 38, images: 24, documents: 12 },
    { month: new Date(2026, 1), video: 41, images: 27, documents: 12 },
    { month: new Date(2026, 2), video: 40, images: 33, documents: 14 },
    { month: new Date(2026, 3), video: 52, images: 35, documents: 15 },
    { month: new Date(2026, 4), video: 58, images: 34, documents: 19 },
    { month: new Date(2026, 5), video: 57, images: 41, documents: 20 },
    { month: new Date(2026, 6), video: 69, images: 44, documents: 20 },
    { month: new Date(2026, 7), video: 74, images: 43, documents: 24 },
    { month: new Date(2026, 8), video: 88, images: 49, documents: 25 },
  ];

  const chartConfig = {
    video: { label: 'Video', color: 'var(--chart-1)' },
    images: { label: 'Images', color: 'var(--chart-2)' },
    documents: { label: 'Documents', color: 'var(--chart-3)' },
  } satisfies Chart.ChartConfig;

  const keys = Object.keys(chartConfig) as (keyof typeof chartConfig)[];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Storage</Card.Title>
    <Card.Description>Gigabytes in use, January to September</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Storage in use per month, by type of file"
    >
      <AreaChart
        data={chartData}
        x="month"
        series={Object.entries(chartConfig).map(([key, config]) => ({ key, ...config }))}
        seriesLayout="stack"
        legend
        padding={{ left: 32, right: 12, bottom: 64 }}
        props={{
          area: { fillOpacity: 1, line: false, stroke: 'var(--border)', strokeWidth: 3 },
          xAxis: {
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
      </AreaChart>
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
  <Card.Footer>Video fills more than half of the space.</Card.Footer>
</Card.Root>

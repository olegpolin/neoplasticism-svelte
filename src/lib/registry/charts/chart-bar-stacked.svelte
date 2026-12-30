<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'Jan', website: 42, shop: 18, print: 25 },
    { month: 'Feb', website: 51, shop: 22, print: 14 },
    { month: 'Mar', website: 38, shop: 35, print: 21 },
    { month: 'Apr', website: 45, shop: 41, print: 9 },
    { month: 'May', website: 33, shop: 52, print: 17 },
    { month: 'Jun', website: 48, shop: 47, print: 12 },
    { month: 'Jul', website: 29, shop: 38, print: 8 },
    { month: 'Aug', website: 24, shop: 44, print: 11 },
    { month: 'Sep', website: 46, shop: 58, print: 19 },
    { month: 'Oct', website: 53, shop: 61, print: 13 },
    { month: 'Nov', website: 44, shop: 72, print: 22 },
    { month: 'Dec', website: 31, shop: 80, print: 16 },
  ];

  const chartConfig = {
    shop: { label: 'Shop', color: 'var(--chart-1)' },
    website: { label: 'Website', color: 'var(--chart-4)' },
    print: { label: 'Print', color: 'var(--chart-3)' },
  } satisfies Chart.ChartConfig;

  const keys = Object.keys(chartConfig) as (keyof typeof chartConfig)[];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Orders</Card.Title>
    <Card.Description>Per month in 2026, by channel</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Orders per month in 2026, by channel"
    >
      <BarChart
        data={chartData}
        x="month"
        series={Object.entries(chartConfig).map(([key, config]) => ({ key, ...config }))}
        seriesLayout="stack"
        stackPadding={3}
        bandPadding={0.2}
        legend
        padding={{ left: 32, right: 12, bottom: 64 }}
        props={{
          bars: { radius: 0, strokeWidth: 0 },
          xAxis: { tickLength: 12, tickOcclusion: true },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip />
        {/snippet}
      </BarChart>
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
              <th>{row.month}</th>
              {#each keys as key (key)}<td>{row[key]}</td>{/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Card.Content>
  <Card.Footer>The shop has led every month since July.</Card.Footer>
</Card.Root>

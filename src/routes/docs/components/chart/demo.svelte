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
    { month: 'Jun', contributions: 264 },
  ];

  const chartConfig = {
    contributions: { label: 'Contributions', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;

  // The current month is yellow.
  const colors = chartData.map((_, i) =>
    i === chartData.length - 1 ? 'var(--chart-2)' : 'var(--color-contributions)',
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

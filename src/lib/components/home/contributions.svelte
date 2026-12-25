<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const data = [
    { month: 'Jan', count: 186 },
    { month: 'Feb', count: 305 },
    { month: 'Mar', count: 237 },
    { month: 'Apr', count: 173 },
    { month: 'May', count: 209 },
    { month: 'Jun', count: 264 },
  ];
  const config = { count: { label: 'Contributions', color: 'var(--chart-1)' } };
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Contribution history</Card.Title>
    <Card.Description>Last 6 months</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container {config} class="aspect-auto h-62 w-full">
      <BarChart
        {data}
        x="month"
        y="count"
        c="month"
        cRange={data.map(({ month }) => (month === 'Jun' ? 'var(--chart-2)' : 'var(--chart-1)'))}
        axis="x"
        bandPadding={0.2}
        labels
        props={{ bars: { radius: 0, strokeWidth: 0 } }}
      >
        {#snippet tooltip()}<Chart.Tooltip />{/snippet}
      </BarChart>
    </Chart.Container>
  </Card.Content>
  <div class="grid grid-cols-2 divide-x-3">
    <div class="p-6">
      <p class="text-4xl/11 font-medium tabular-nums">1,374</p>
      In total
    </div>
    <div class="tone-accent p-6">
      <p class="text-4xl/11 font-medium tabular-nums">+26%</p>
      June on May
    </div>
  </div>
</Card.Root>

<script lang="ts">
  import { ArcChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [{ month: 'December', amount: 4300 }];

  const chartConfig = {
    spent: { label: 'Spent', color: 'var(--chart-3)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Budget</Card.Title>
    <Card.Description>€5,000 for December</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="86% of the budget for December is spent"
    >
      <ArcChart
        series={[{ key: 'spent', data: chartData, ...chartConfig.spent }]}
        value="amount"
        maxValue={5000}
        innerRadius={0.7}
        props={{ arc: { track: { fill: 'var(--muted)' } } }}
      >
        {#snippet aboveMarks()}
          <Text
            value="86%"
            textAnchor="middle"
            verticalAnchor="middle"
            dy={11}
            class="text-5xl! font-medium"
          />
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel />
        {/snippet}
      </ArcChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer>€700 left for the last week.</Card.Footer>
</Card.Root>

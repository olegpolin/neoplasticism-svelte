<script lang="ts">
  import { LineChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { topic: 'Speed', before: 58, now: 86 },
    { topic: 'Contrast', before: 74, now: 92 },
    { topic: 'Search', before: 81, now: 84 },
    { topic: 'Security', before: 66, now: 78 },
    { topic: 'Content', before: 70, now: 65 },
    { topic: 'Mobile', before: 49, now: 88 },
  ];

  const chartConfig = {
    now: { label: 'Now', color: 'var(--chart-2)' },
    before: { label: 'Before', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;

  const keys = Object.keys(chartConfig) as (keyof typeof chartConfig)[];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Site review</Card.Title>
    <Card.Description>Scores out of 100</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Scores of the site by topic, before and after the redesign"
    >
      <LineChart
        data={chartData}
        x="topic"
        yDomain={[0, 100]}
        radial
        series={[
          {
            key: 'now',
            ...chartConfig.now,
            props: { fill: 'var(--color-now)', stroke: 'var(--border)' },
          },
          {
            key: 'before',
            ...chartConfig.before,
            props: { fill: 'var(--color-before)', stroke: 'var(--border)' },
          },
        ]}
        legend
        padding={{ top: 20, bottom: 48 }}
        props={{ grid: { radialY: 'linear' }, yAxis: { format: () => '' } }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip />
        {/snippet}
      </LineChart>
    </Chart.Container>
    <div class="sr-only">
      <table>
        <thead>
          <tr>
            <th>Topic</th>
            {#each Object.values(chartConfig) as { label } (label)}<th>{label}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each chartData as row (row.topic)}
            <tr>
              <th>{row.topic}</th>
              {#each keys as key (key)}<td>{row[key]}</td>{/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Card.Content>
  <Card.Footer>Mobile gained the most, 39 points.</Card.Footer>
</Card.Root>

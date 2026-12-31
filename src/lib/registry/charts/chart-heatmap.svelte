<script lang="ts">
  import { Cell, Chart as LayerChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const orders = {
    '9:00': [4, 6, 3, 8, 12, 21],
    '11:00': [9, 14, 11, 16, 23, 38],
    '13:00': [22, 19, 26, 24, 31, 44],
    '15:00': [12, 8, 15, 13, 27, 52],
    '17:00': [18, 21, 17, 28, 41, 33],
  };
  const chartData = Object.entries(orders).flatMap(([time, counts]) =>
    counts.map((count, i) => ({ time, day: days[i], count, level: getLevel(count) })),
  );

  function getLevel(count: number) {
    if (count < 10) return 'low';
    if (count < 20) return 'medium';
    if (count < 40) return 'high';
    return 'peak';
  }

  const chartConfig = {
    low: { label: '0–9', color: 'var(--muted)' },
    medium: { label: '10–19', color: 'var(--chart-4)' },
    high: { label: '20–39', color: 'var(--chart-1)' },
    peak: { label: '40+', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;

  const levels = ['low', 'medium', 'high', 'peak'] satisfies (keyof typeof chartConfig)[];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Busy hours</Card.Title>
    <Card.Description>Orders per two hours, average week</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Orders by day and time of day"
    >
      <LayerChart
        data={chartData}
        x="day"
        y="time"
        xDomain={days}
        yDomain={Object.keys(orders)}
        c="level"
        cDomain={levels}
        cRange={levels.map((level) => chartConfig[level].color)}
        series={[{ key: 'default', label: 'Orders', value: 'count' }]}
        axis
        grid={false}
        rule={false}
        legend={{ tickFormat: (level: (typeof levels)[number]) => chartConfig[level].label }}
        padding={{ left: 44, bottom: 64 }}
        tooltipContext={{ mode: 'band' }}
        props={{ xAxis: { tickLength: 12 } }}
      >
        {#snippet marks()}
          <Cell x="day" y="time" fill="level" stroke="var(--border)" strokeWidth={3} />
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip />
        {/snippet}
      </LayerChart>
    </Chart.Container>
    <div class="sr-only">
      <table>
        <thead>
          <tr>
            <th>Time</th>
            {#each days as day (day)}<th>{day}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each Object.entries(orders) as [time, counts] (time)}
            <tr>
              <th>{time}</th>
              {#each counts as count, i (days[i])}<td>{count}</td>{/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Card.Content>
  <Card.Footer>Saturday afternoon needs a second person.</Card.Footer>
</Card.Root>

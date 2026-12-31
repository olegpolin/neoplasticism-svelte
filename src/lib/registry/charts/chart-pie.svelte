<script lang="ts">
  import { PieChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { task: 'design', hours: 19, color: 'var(--color-design)' },
    { task: 'code', hours: 11, color: 'var(--color-code)' },
    { task: 'meetings', hours: 6, color: 'var(--color-meetings)' },
    { task: 'email', hours: 4, color: 'var(--color-email)' },
  ];

  const chartConfig = {
    design: { label: 'Design', color: 'var(--chart-1)' },
    code: { label: 'Code', color: 'var(--chart-2)' },
    meetings: { label: 'Meetings', color: 'var(--chart-3)' },
    email: { label: 'Email', color: 'var(--chart-4)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Time spent</Card.Title>
    <Card.Description>Last week</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container
      config={chartConfig}
      class="aspect-auto h-64 w-full"
      role="figure"
      aria-label="Hours spent last week, by task"
    >
      <PieChart
        data={chartData}
        key="task"
        label={({ task }) => chartConfig[task as keyof typeof chartConfig].label}
        value="hours"
        c="color"
        innerRadius={0.6}
        legend
        props={{ pie: { sort: null }, arc: { stroke: 'var(--border)', strokeWidth: 3 } }}
      >
        {#snippet aboveMarks()}
          <Text
            value="40 h"
            textAnchor="middle"
            verticalAnchor="middle"
            dy={7}
            class="text-3xl! font-medium"
          />
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip nameKey="task" hideLabel />
        {/snippet}
      </PieChart>
    </Chart.Container>
    <div class="sr-only">
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Hours</th>
          </tr>
        </thead>
        <tbody>
          {#each chartData as { task, hours } (task)}
            <tr>
              <th>{chartConfig[task as keyof typeof chartConfig].label}</th>
              <td>{hours}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Card.Content>
  <Card.Footer>Design took almost half of the week.</Card.Footer>
</Card.Root>

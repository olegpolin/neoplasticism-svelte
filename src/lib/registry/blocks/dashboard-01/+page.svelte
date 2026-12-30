<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import DownloadIcon from '@lucide/svelte/icons/download';
  import { BarChart } from 'layerchart';
  import { Badge, type BadgeVariant } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import AppSidebar from './app-sidebar.svelte';
  import { months, orders } from './data.js';

  const config = {
    revenue: { label: 'Revenue', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;
  const variants: Record<string, BadgeVariant> = {
    Paid: 'secondary',
    Open: 'outline',
    Late: 'destructive',
  };
  const late = orders.filter((order) => order.status === 'Late').length;
  const total = months.reduce((sum, { revenue }) => sum + revenue, 0);

  const money = (amount: number) => `$${amount.toLocaleString('en')}`;
</script>

<Sidebar.Provider open={false}>
  <AppSidebar />
  <!-- The lines are the background showing through the gaps, so cells next to each other share one. -->
  <Sidebar.Inset class="min-w-0 gap-0.75 bg-border">
    <header class="flex h-14 shrink-0 gap-0.75">
      <div class="flex flex-1 items-center gap-3 bg-card px-3">
        <Sidebar.Trigger />
        <span class="text-sm font-medium">Studio Utrecht</span>
      </div>
      <Button variant="outline" size="cell" class="flex-none">Export <DownloadIcon /></Button>
    </header>
    <div class="grid flex-1 grid-cols-2 gap-0.75 lg:grid-cols-4">
      <div class="bg-card p-6 max-md:col-span-2 lg:col-span-3">
        <h1 class="text-5xl font-medium tracking-tighter">Sales</h1>
        <p class="text-muted-foreground">Revenue per month in 2026</p>
      </div>
      <div
        class="flex flex-col justify-between gap-12 tone-primary p-6 max-md:col-span-2 lg:row-span-2"
      >
        <p class="text-lg/6 font-medium">Revenue</p>
        <p class="text-5xl font-medium tracking-tighter tabular-nums lg:text-4xl xl:text-5xl">
          {money(total)}
        </p>
      </div>
      <div class="col-span-2 min-w-0 bg-card p-6 lg:col-span-3 lg:row-span-3">
        <Chart.Container {config} class="aspect-auto h-80 w-full lg:h-full lg:min-h-76">
          <BarChart
            data={months}
            x="month"
            y="revenue"
            c="month"
            cRange={months.map((_, i) =>
              i === months.length - 1 ? 'var(--chart-2)' : 'var(--color-revenue)',
            )}
            axis="x"
            grid={false}
            padding={{ bottom: 24 }}
            bandPadding={0.2}
            props={{ bars: { radius: 0, strokeWidth: 0 } }}
          >
            {#snippet tooltip()}<Chart.Tooltip nameKey="revenue" />{/snippet}
          </BarChart>
        </Chart.Container>
      </div>
      <div class="bg-card p-6">
        <p class="text-4xl/11 font-medium tabular-nums">1,204</p>
        <p class="text-sm">Orders</p>
      </div>
      <div class="tone-accent p-6">
        <p class="text-4xl/11 font-medium tabular-nums">+9%</p>
        <p class="text-sm">December on November</p>
      </div>
      <div class="flex flex-col gap-0.75 max-lg:col-span-2">
        <div class="flex grow flex-col justify-between gap-12 tone-destructive p-6">
          <p class="text-lg/6 font-medium">Late orders</p>
          <p class="text-7xl font-medium tracking-tighter">{late}</p>
        </div>
        <Button variant="outline" size="cell" class="flex-none">
          Send reminders <ArrowRightIcon />
        </Button>
      </div>
      <section class="col-span-2 min-w-0 bg-card [--table-inset:--spacing(6)] lg:col-span-3">
        <h2 class="p-6 pb-2 text-lg/6 font-medium">Latest orders</h2>
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>Order</Table.Head>
              <Table.Head>Customer</Table.Head>
              <Table.Head class="max-sm:hidden">Status</Table.Head>
              <Table.Head class="text-right">Total</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {#each orders as { id, customer, status, total } (id)}
              <Table.Row>
                <Table.Cell class="font-medium">{id}</Table.Cell>
                <Table.Cell>{customer}</Table.Cell>
                <Table.Cell class="max-sm:hidden">
                  <Badge variant={variants[status]}>{status}</Badge>
                </Table.Cell>
                <Table.Cell class="text-right">{money(total)}</Table.Cell>
              </Table.Row>
            {/each}
          </Table.Body>
        </Table.Root>
      </section>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>

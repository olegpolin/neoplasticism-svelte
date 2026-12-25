<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { Badge, type BadgeVariant } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const invoices: {
    id: string;
    status: string;
    variant: BadgeVariant;
    method: string;
    amount: number;
  }[] = [
    { id: 'INV001', status: 'Paid', variant: 'secondary', method: 'Credit card', amount: 250 },
    { id: 'INV002', status: 'Pending', variant: 'accent', method: 'PayPal', amount: 150 },
    {
      id: 'INV003',
      status: 'Overdue',
      variant: 'destructive',
      method: 'Bank transfer',
      amount: 350,
    },
    { id: 'INV004', status: 'Draft', variant: 'outline', method: 'Credit card', amount: 450 },
  ];
  const money = (amount: number) =>
    amount.toLocaleString('en', { style: 'currency', currency: 'USD' });
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Invoices</Card.Title>
    <Card.Description>Four sent in December.</Card.Description>
  </Card.Header>
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head>Invoice</Table.Head>
        <Table.Head>Status</Table.Head>
        <Table.Head class="max-sm:hidden">Method</Table.Head>
        <Table.Head class="text-right">Amount</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each invoices as { id, status, variant, method, amount } (id)}
        <Table.Row>
          <Table.Cell class="font-medium">{id}</Table.Cell>
          <Table.Cell><Badge {variant}>{status}</Badge></Table.Cell>
          <Table.Cell class="max-sm:hidden">{method}</Table.Cell>
          <Table.Cell class="text-right">{money(amount)}</Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
  <Card.Footer class="max-[22rem]:grid">
    <Button size="cell" variant="destructive">Send reminder <ArrowRightIcon /></Button>
    <p class="flex h-14 flex-1 items-center justify-between bg-card px-6 font-medium tabular-nums">
      Total <span>{money(invoices.reduce((sum, { amount }) => sum + amount, 0))}</span>
    </p>
  </Card.Footer>
</Card.Root>

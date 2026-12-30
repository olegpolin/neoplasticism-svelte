<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const invoices = [
    {
      invoice: 'INV001',
      status: 'Paid',
      variant: 'secondary',
      method: 'Credit card',
      amount: '$250.00',
    },
    {
      invoice: 'INV002',
      status: 'Pending',
      variant: 'accent',
      method: 'PayPal',
      amount: '$150.00',
    },
    {
      invoice: 'INV003',
      status: 'Overdue',
      variant: 'destructive',
      method: 'Bank transfer',
      amount: '$350.00',
    },
    {
      invoice: 'INV004',
      status: 'Draft',
      variant: 'outline',
      method: 'Credit card',
      amount: '$450.00',
    },
  ] as const;
</script>

<Card.Root class="w-full">
  <Card.Header>
    <Card.Title>Invoices</Card.Title>
    <Card.Description>Four from December.</Card.Description>
  </Card.Header>
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head>Invoice</Table.Head>
        <Table.Head>Status</Table.Head>
        <Table.Head class="max-sm:hidden">Method</Table.Head>
        <Table.Head class="text-end">Amount</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each invoices as invoice (invoice.invoice)}
        <Table.Row>
          <Table.Cell class="font-medium">{invoice.invoice}</Table.Cell>
          <Table.Cell><Badge variant={invoice.variant}>{invoice.status}</Badge></Table.Cell>
          <Table.Cell class="max-sm:hidden">{invoice.method}</Table.Cell>
          <Table.Cell class="text-end">{invoice.amount}</Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
  <Card.Footer>
    <Button size="cell">Send reminder <ArrowRightIcon /></Button>
    <div
      class="flex flex-1 items-center justify-between self-stretch bg-card px-(--card-spacing) font-medium max-sm:hidden"
    >
      Total <span class="tabular-nums">$1,200.00</span>
    </div>
  </Card.Footer>
</Card.Root>

---
title: Table
description: A responsive table component.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const invoices = [
    { invoice: 'INV001', status: 'Paid', variant: 'secondary', method: 'Credit card', amount: '$250.00' },
    { invoice: 'INV002', status: 'Pending', variant: 'accent', method: 'PayPal', amount: '$150.00' },
    { invoice: 'INV003', status: 'Overdue', variant: 'destructive', method: 'Bank transfer', amount: '$350.00' },
    { invoice: 'INV004', status: 'Draft', variant: 'outline', method: 'Credit card', amount: '$450.00' }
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
    <div class="flex flex-1 items-center justify-between self-stretch bg-card px-(--card-spacing) font-medium max-sm:hidden">
      Total <span class="tabular-nums">$1,200.00</span>
    </div>
  </Card.Footer>
</Card.Root>
```

## Installation

<InstallCommand name="table" />

## Usage

```svelte
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';
</script>

<Table.Root>
  <Table.Caption>A list of your recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head>Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell class="font-medium">INV001</Table.Cell>
      <Table.Cell>Paid</Table.Cell>
      <Table.Cell>Credit card</Table.Cell>
      <Table.Cell class="text-end">$250.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

## Card

Put the table straight into a [Card](/docs/components/card), next to its header and footer. The rows run from edge to edge, and the first and last columns line up with the padding of the card. The demo above does this.

Anywhere else the table takes the full width of its parent and has no background or border of its own.

## Footer

Use the `<Table.Footer />` component to add a footer to the table.

```svelte run
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';

  const invoices = [
    { invoice: 'INV001', status: 'Paid', method: 'Credit card', amount: '$250.00' },
    { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
    { invoice: 'INV003', status: 'Overdue', method: 'Bank transfer', amount: '$350.00' }
  ];
</script>

<Table.Root>
  <Table.Caption>A list of your recent invoices.</Table.Caption>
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
        <Table.Cell>{invoice.status}</Table.Cell>
        <Table.Cell class="max-sm:hidden">{invoice.method}</Table.Cell>
        <Table.Cell class="text-end">{invoice.amount}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
  <Table.Footer>
    <Table.Row>
      <Table.Cell colspan={2}>Total</Table.Cell>
      <Table.Cell class="text-end" colspan={2}>$750.00</Table.Cell>
    </Table.Row>
  </Table.Footer>
</Table.Root>
```

## Actions

A table showing actions for each row using a `<DropdownMenu />` component.

```svelte run
<script lang="ts">
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const products = [
    { name: 'Mouse', price: '$29.99' },
    { name: 'Keyboard', price: '$129.99' },
    { name: 'USB-C hub', price: '$49.99' }
  ];
</script>

<Card.Root class="w-full">
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head>Product</Table.Head>
        <Table.Head class="text-end">Price</Table.Head>
        <Table.Head class="w-0"><span class="sr-only">Actions</span></Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each products as product (product.name)}
        <Table.Row>
          <Table.Cell class="font-medium">{product.name}</Table.Cell>
          <Table.Cell class="text-end">{product.price}</Table.Cell>
          <Table.Cell>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                {#snippet child({ props })}
                  <Button {...props} variant="ghost" size="icon-sm" aria-label="Open menu">
                    <EllipsisIcon />
                  </Button>
                {/snippet}
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end">
                <DropdownMenu.Item>Edit</DropdownMenu.Item>
                <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
                <DropdownMenu.Separator />
                <DropdownMenu.Item variant="destructive">Delete</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
</Card.Root>
```

## Data Table

You can use the `<Table />` component to build more complex data tables. Combine it with [@tanstack/table](https://tanstack.com/table) to create tables with sorting, filtering and pagination.

See [Data Table](/docs/components/data-table) for a full guide.

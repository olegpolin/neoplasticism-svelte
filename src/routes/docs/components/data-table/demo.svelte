<script lang="ts">
  import ArrowUpDownIcon from '@lucide/svelte/icons/arrow-up-down';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import {
    FlexRender,
    type Row,
    type RowSelectionState,
    columnFilteringFeature,
    columnVisibilityFeature,
    createColumnHelper,
    createFilteredRowModel,
    createPaginatedRowModel,
    createSortedRowModel,
    createTable,
    createTableState,
    filterFn_includesString,
    renderSnippet,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    sortFn_alphanumeric,
    sortFn_text,
    tableFeatures,
  } from '@tanstack/svelte-table';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  type Payment = {
    id: string;
    amount: number;
    status: 'pending' | 'processing' | 'success' | 'failed';
    email: string;
  };

  // Declare the features this table uses. Anything you don't
  // register is tree-shaken out of the bundle.
  const features = tableFeatures({
    columnFilteringFeature,
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    filteredRowModel: createFilteredRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    sortedRowModel: createSortedRowModel(),
    filterFns: { includesString: filterFn_includesString },
    sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
  });

  const columnHelper = createColumnHelper<typeof features, Payment>();

  const data: Payment[] = [
    {
      id: 'm5gr84i9',
      amount: 316,
      status: 'success',
      email: 'ken99@example.com',
    },
    {
      id: '3u1reuv4',
      amount: 242,
      status: 'success',
      email: 'Abe45@example.com',
    },
    {
      id: 'derv1ws0',
      amount: 837,
      status: 'processing',
      email: 'Monserrat44@example.com',
    },
    {
      id: '5kma53ae',
      amount: 874,
      status: 'success',
      email: 'Silas22@example.com',
    },
    {
      id: 'bhqecj4p',
      amount: 721,
      status: 'failed',
      email: 'carmella@example.com',
    },
  ];

  const statusVariant = {
    pending: 'outline',
    processing: 'accent',
    success: 'secondary',
    failed: 'destructive',
  } as const;

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  const columns = columnHelper.columns([
    columnHelper.display({
      id: 'select',
      header: () => renderSnippet(selectAll),
      cell: ({ row }) => renderSnippet(selectRow, row),
      enableSorting: false,
      enableHiding: false,
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: ({ row }) => renderSnippet(status, row),
    }),
    columnHelper.accessor('email', {
      header: () => renderSnippet(emailHeader),
      cell: ({ row }) => renderSnippet(email, row),
    }),
    columnHelper.accessor('amount', {
      header: () => renderSnippet(amountHeader),
      cell: ({ row }) => renderSnippet(amount, row),
    }),
    columnHelper.display({
      id: 'actions',
      enableHiding: false,
      cell: ({ row }) => renderSnippet(actions, row),
    }),
  ]);

  // Keep row selection outside the table so the rest of the app can read or update it.
  const [rowSelection, setRowSelection] = createTableState<RowSelectionState>({});

  // The table manages the rest of its state. Reads like `table.getRowModel()`
  // are rune-reactive, so no `$state` mirrors are needed.
  const table = createTable({
    features,
    get data() {
      return data;
    },
    columns,
    state: {
      get rowSelection() {
        return rowSelection();
      },
    },
    onRowSelectionChange: setRowSelection,
  });
</script>

{#snippet selectAll()}
  <Checkbox
    bind:checked={
      () => table.getIsAllPageRowsSelected(), (value) => table.toggleAllPageRowsSelected(value)
    }
    indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
    aria-label="Select all"
  />
{/snippet}

{#snippet selectRow(row: Row<typeof features, Payment>)}
  <Checkbox
    bind:checked={() => row.getIsSelected(), (value) => row.toggleSelected(value)}
    aria-label="Select row"
  />
{/snippet}

{#snippet status(row: Row<typeof features, Payment>)}
  <Badge variant={statusVariant[row.original.status]} class="capitalize">
    {row.original.status}
  </Badge>
{/snippet}

{#snippet emailHeader()}
  <Button
    variant="ghost"
    size="sm"
    class="-ms-3"
    onclick={(event) => table.getColumn('email')?.getToggleSortingHandler()?.(event)}
  >
    Email
    <ArrowUpDownIcon data-icon="inline-end" />
  </Button>
{/snippet}

{#snippet email(row: Row<typeof features, Payment>)}
  <span class="lowercase">{row.original.email}</span>
{/snippet}

{#snippet amountHeader()}
  <div class="text-end">Amount</div>
{/snippet}

{#snippet amount(row: Row<typeof features, Payment>)}
  <div class="text-end font-medium">{currency.format(row.original.amount)}</div>
{/snippet}

{#snippet actions(row: Row<typeof features, Payment>)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="ghost" size="icon-sm" aria-label="Open menu">
          <EllipsisIcon />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end" class="w-44">
      <DropdownMenu.Group>
        <DropdownMenu.Label>Actions</DropdownMenu.Label>
        <DropdownMenu.Item onclick={() => navigator.clipboard.writeText(row.original.id)}>
          Copy payment ID
        </DropdownMenu.Item>
      </DropdownMenu.Group>
      <DropdownMenu.Separator />
      <DropdownMenu.Group>
        <DropdownMenu.Item>View customer</DropdownMenu.Item>
        <DropdownMenu.Item>View payment details</DropdownMenu.Item>
      </DropdownMenu.Group>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<Card.Root class="w-full">
  <div class="flex items-center gap-2 px-(--card-spacing) py-4">
    <Input
      placeholder="Filter emails"
      aria-label="Filter emails"
      value={(table.getColumn('email')?.getFilterValue() as string) ?? ''}
      oninput={(e) => table.getColumn('email')?.setFilterValue(e.currentTarget.value)}
      class="max-w-sm"
    />
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="outline" class="ms-auto">
            Columns <ChevronDownIcon data-icon="inline-end" />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end" class="w-44">
        <DropdownMenu.Group>
          {#each table.getAllColumns().filter((col) => col.getCanHide()) as column (column.id)}
            <DropdownMenu.CheckboxItem
              class="capitalize"
              bind:checked={() => column.getIsVisible(), (v) => column.toggleVisibility(!!v)}
            >
              {column.id}
            </DropdownMenu.CheckboxItem>
          {/each}
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </div>
  <Table.Root>
    <Table.Header>
      {#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
        <Table.Row>
          {#each headerGroup.headers as header (header.id)}
            <Table.Head>
              {#if !header.isPlaceholder}
                <FlexRender {header} />
              {/if}
            </Table.Head>
          {/each}
        </Table.Row>
      {/each}
    </Table.Header>
    <Table.Body>
      {#each table.getRowModel().rows as row (row.id)}
        <Table.Row data-state={row.getIsSelected() && 'selected'}>
          {#each row.getVisibleCells() as cell (cell.id)}
            <Table.Cell>
              <FlexRender {cell} />
            </Table.Cell>
          {/each}
        </Table.Row>
      {:else}
        <Table.Row>
          <Table.Cell colspan={columns.length} class="h-24 text-center">No results.</Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
  <Card.Footer class="gap-2">
    <p class="flex-1 text-muted-foreground">
      {table.getFilteredSelectedRowModel().rows.length} of
      {table.getFilteredRowModel().rows.length} selected
    </p>
    <Button
      variant="outline"
      size="sm"
      onclick={() => table.previousPage()}
      disabled={!table.getCanPreviousPage()}
    >
      Previous
    </Button>
    <Button
      variant="outline"
      size="sm"
      onclick={() => table.nextPage()}
      disabled={!table.getCanNextPage()}
    >
      Next
    </Button>
  </Card.Footer>
</Card.Root>

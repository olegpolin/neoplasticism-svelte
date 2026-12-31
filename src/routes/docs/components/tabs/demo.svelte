<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const tabs = [
    {
      title: 'Releases',
      rows: [
        ['2.1', 'Today'],
        ['2.0', 'December 3'],
        ['1.9', 'October 14'],
      ],
    },
    {
      title: 'Files',
      rows: [
        ['catalog.pdf', '4 MB'],
        ['cover.png', '1 MB'],
        ['prices.csv', '12 KB'],
      ],
    },
    {
      title: 'Usage',
      rows: [
        ['Storage', '62%'],
        ['Requests', '18%'],
        ['Seats', '5 of 8'],
      ],
    },
  ];
</script>

<Card.Root class="w-full max-w-md">
  <Tabs.Root value="Releases">
    <Tabs.List>
      {#each tabs as { title } (title)}
        <Tabs.Trigger value={title}>{title}</Tabs.Trigger>
      {/each}
    </Tabs.List>
    {#each tabs as { title, rows } (title)}
      <Tabs.Content value={title}>
        <dl class="divide-y divide-foreground/15 px-6 py-4">
          {#each rows as [name, value] (name)}
            <div class="flex h-10 items-center justify-between">
              <dt>{name}</dt>
              <dd class="text-muted-foreground">{value}</dd>
            </div>
          {/each}
        </dl>
      </Tabs.Content>
    {/each}
  </Tabs.Root>
</Card.Root>

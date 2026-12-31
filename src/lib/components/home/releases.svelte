<script lang="ts">
  import { Badge, type BadgeVariant } from '#lib/components/ui/badge/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const tabs: Record<string, [name: string, status: string, variant: BadgeVariant][]> = {
    Releases: [
      ['2.1', 'New', 'default'],
      ['2.0', 'Stable', 'secondary'],
      ['1.9', 'Archived', 'outline'],
      ['1.8', 'Unsafe', 'destructive'],
    ],
    Files: [
      ['catalog.pdf', '4 MB', 'secondary'],
      ['cover.png', '1 MB', 'secondary'],
      ['prices.csv', 'Changed', 'accent'],
      ['terms.md', 'Draft', 'outline'],
    ],
    Usage: [
      ['Storage', '62%', 'accent'],
      ['Requests', '18%', 'secondary'],
      ['Seats', '5 of 8', 'secondary'],
      ['Exports', 'Full', 'destructive'],
    ],
  };
</script>

<Card.Root>
  <Tabs.Root value="Releases">
    <Tabs.List>
      {#each Object.keys(tabs) as tab (tab)}
        <Tabs.Trigger value={tab}>{tab}</Tabs.Trigger>
      {/each}
    </Tabs.List>
    {#each Object.entries(tabs) as [tab, rows] (tab)}
      <Tabs.Content value={tab}>
        <ul class="divide-y divide-foreground/15 px-6 py-4">
          {#each rows as [name, status, variant] (name)}
            <li class="flex h-10 items-center justify-between">
              {name}
              <Badge {variant}>{status}</Badge>
            </li>
          {/each}
        </ul>
      </Tabs.Content>
    {/each}
  </Tabs.Root>
</Card.Root>

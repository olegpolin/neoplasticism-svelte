<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';

  const tags = Array.from({ length: 50 }, (_, i) => `v1.2.0-beta.${50 - i}`);
</script>

<Card.Root class="w-56">
  <Card.Header>
    <Card.Title>Tags</Card.Title>
  </Card.Header>
  <ScrollArea class="h-72">
    <ul class="divide-y divide-foreground/15 px-6 py-2">
      {#each tags as tag (tag)}
        <li class="py-2">{tag}</li>
      {/each}
    </ul>
  </ScrollArea>
</Card.Root>

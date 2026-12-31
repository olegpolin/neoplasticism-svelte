<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Order 4189</Card.Title>
    <Card.Description>Shipped on December 21</Card.Description>
  </Card.Header>
  <Collapsible.Root>
    <Collapsible.Trigger>
      {#snippet child({ props })}
        <Button
          {...props}
          variant="ghost"
          size="cell"
          class="w-full aria-expanded:not-hover:bg-transparent"
        >
          Details
          <PlusIcon class="group-aria-expanded/button:hidden" />
          <MinusIcon class="hidden group-aria-expanded/button:block" />
        </Button>
      {/snippet}
    </Collapsible.Trigger>
    <Collapsible.Content class="divide-y-3 border-t-3">
      <Card.Content>
        <p class="font-medium">Address</p>
        <p class="text-muted-foreground">Oudegracht 112, Utrecht</p>
      </Card.Content>
      <Card.Content>
        <p class="font-medium">Items</p>
        <p class="text-muted-foreground">2 chairs, 1 lamp</p>
      </Card.Content>
    </Collapsible.Content>
  </Collapsible.Root>
</Card.Root>

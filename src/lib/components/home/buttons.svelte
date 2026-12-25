<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Content class="flex flex-wrap items-center gap-3">
    <Button>Save changes</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="link" href="/docs/components/button">Read more</Button>
    <Button variant="destructive">Delete</Button>
    <Button disabled>Disabled</Button>
  </Card.Content>
  <Card.Content class="flex flex-wrap items-center gap-3">
    <Button variant="outline" size="lg">Large</Button>
    <Button variant="outline">Default</Button>
    <Button variant="outline" size="sm">Small</Button>
    <Button variant="outline" size="icon" aria-label="Add"><PlusIcon /></Button>
  </Card.Content>
</Card.Root>

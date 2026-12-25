<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Progress } from '#lib/components/ui/progress/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Card.Root>
  <Card.Header class="grow content-between gap-12 tone-primary">
    <div>
      <Card.Title>Uploading catalog</Card.Title>
      <Card.Description>8 of 12 files</Card.Description>
    </div>
    <p class="text-4xl/11 font-medium tabular-nums">62%</p>
  </Card.Header>
  <Card.Content class="flex grow-0 flex-col gap-4">
    <Progress value={62} aria-label="Uploading catalog" />
    <p class="flex items-center gap-2"><Spinner /> Checking images</p>
  </Card.Content>
</Card.Root>

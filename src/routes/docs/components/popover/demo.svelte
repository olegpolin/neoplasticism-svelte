<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Popover.Root>
  <Popover.Trigger class={buttonVariants({ variant: 'outline' })}>Open popover</Popover.Trigger>
  <Popover.Content class="w-80" aria-label="Dimensions">
    <Popover.Header>
      <Popover.Title>Dimensions</Popover.Title>
      <Popover.Description>Set the dimensions for the layer.</Popover.Description>
    </Popover.Header>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="width">Width</Label>
      <Input id="width" value="100%" class="col-span-2" />
    </div>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="maxWidth">Max. width</Label>
      <Input id="maxWidth" value="300px" class="col-span-2" />
    </div>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="height">Height</Label>
      <Input id="height" value="25px" class="col-span-2" />
    </div>
    <div class="grid grid-cols-3 items-center gap-4">
      <Label for="maxHeight">Max. height</Label>
      <Input id="maxHeight" value="none" class="col-span-2" />
    </div>
  </Popover.Content>
</Popover.Root>

<script lang="ts">
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'outline' })}>Open</Sheet.Trigger>
  <Sheet.Content side="right">
    <Sheet.Header>
      <Sheet.Title>Edit profile</Sheet.Title>
      <Sheet.Description>
        Make changes to your profile here. Click save when you're done.
      </Sheet.Description>
    </Sheet.Header>
    <div class="grid flex-1 content-start gap-6 overflow-y-auto p-6">
      <div class="grid gap-2">
        <Label for="sheet-demo-name">Name</Label>
        <Input id="sheet-demo-name" value="Truus Hofman" />
      </div>
      <div class="grid gap-2">
        <Label for="sheet-demo-username">Username</Label>
        <Input id="sheet-demo-username" value="@truus" />
      </div>
    </div>
    <Sheet.Footer>
      <Sheet.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Sheet.Close>
      <Button type="submit">Save changes</Button>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet.Root>

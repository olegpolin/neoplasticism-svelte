<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';

  let open = $state(false);

  function onsubmit(e: SubmitEvent) {
    e.preventDefault();
    open = false;
  }
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger type="button" class={buttonVariants({ variant: 'outline' })}>
    Open dialog
  </Dialog.Trigger>
  <Dialog.Content class="sm:max-w-sm">
    <form class="contents" {onsubmit}>
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile here. Click save when you're done.
        </Dialog.Description>
      </Dialog.Header>
      <Field.Group>
        <Field.Field>
          <Label for="name-1">Name</Label>
          <Input id="name-1" name="name" defaultValue="Truus Hofman" />
        </Field.Field>
        <Field.Field>
          <Label for="username-1">Username</Label>
          <Input id="username-1" name="username" defaultValue="@truus" />
        </Field.Field>
      </Field.Group>
      <Dialog.Footer>
        <Dialog.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Dialog.Close>
        <Button type="submit">Save changes</Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>

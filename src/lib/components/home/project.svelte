<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  let open = $state(false);
  let name = $state('Spring catalog');
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>{name}</Card.Title>
    <Card.Description>Private, updated today</Card.Description>
  </Card.Header>
  <Card.Content class="flex justify-between">
    <Button onclick={() => (open = true)}>Rename</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button variant="outline" {...props}>
            Account <ChevronDownIcon data-icon="inline-end" />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end" class="w-52">
        <DropdownMenu.Group>
          <DropdownMenu.Item>Profile</DropdownMenu.Item>
          <DropdownMenu.Item>Billing</DropdownMenu.Item>
          <DropdownMenu.Item>Settings</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="destructive">Sign out</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Card.Content>
  <Card.Footer>
    <Button size="cell" variant="outline">Publish <ArrowRightIcon /></Button>
  </Card.Footer>
</Card.Root>

<Dialog.Root bind:open>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Rename project</Dialog.Title>
      <Dialog.Description>Links to the old name keep working.</Dialog.Description>
    </Dialog.Header>
    <Field.Field>
      <Field.Label for="project-name">Name</Field.Label>
      <Input id="project-name" bind:value={name} />
    </Field.Field>
    <Dialog.Footer>
      <Button onclick={() => (open = false)}>Done</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>

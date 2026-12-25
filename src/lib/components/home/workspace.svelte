<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Select from '#lib/components/ui/select/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';

  const plans = [
    { value: 'free', label: 'Free' },
    { value: 'team', label: 'Team, 5 seats' },
    { value: 'company', label: 'Company' },
  ];

  let email = $state('hello@studio');
  let plan = $state('team');
  const invalid = $derived(!/@.+\../.test(email));
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Workspace</Card.Title>
    <Card.Description>Shown on invoices and receipts.</Card.Description>
  </Card.Header>
  <Card.Content>
    <Field.Group>
      <Field.Field>
        <Field.Label for="workspace-name">Name</Field.Label>
        <Input id="workspace-name" value="Studio Utrecht" />
        <Field.Description>Between 3 and 32 characters.</Field.Description>
      </Field.Field>
      <Field.Field data-invalid={invalid}>
        <Field.Label for="workspace-email">Email</Field.Label>
        <Input
          id="workspace-email"
          type="email"
          bind:value={email}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'workspace-email-error' : undefined}
        />
        {#if invalid}
          <Field.Error id="workspace-email-error">Add a domain, like studio.nl.</Field.Error>
        {/if}
      </Field.Field>
      <Field.Field>
        <Field.Label for="workspace-plan">Plan</Field.Label>
        <Select.Root type="single" items={plans} bind:value={plan}>
          <Select.Trigger id="workspace-plan" class="w-full"><Select.Value /></Select.Trigger>
          <Select.Content>
            <Select.Group>
              {#each plans as { value, label } (value)}
                <Select.Item {value} {label}>{label}</Select.Item>
              {/each}
            </Select.Group>
          </Select.Content>
        </Select.Root>
      </Field.Field>
      <Field.Field>
        <Field.Label for="workspace-address">Address</Field.Label>
        <Textarea id="workspace-address" placeholder="Street, number, city" />
      </Field.Field>
      <Field.Field orientation="horizontal">
        <Checkbox id="workspace-billing" checked />
        <Field.Label for="workspace-billing" class="font-normal">Bill to this address</Field.Label>
      </Field.Field>
    </Field.Group>
  </Card.Content>
  <Card.Footer>
    <Button size="cell" disabled={invalid}>Save workspace</Button>
  </Card.Footer>
</Card.Root>

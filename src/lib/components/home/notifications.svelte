<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Card.Root>
  <Card.Header class="tone-primary">
    <Card.Title>Notifications</Card.Title>
    <Card.Description>Choose what reaches your inbox.</Card.Description>
  </Card.Header>
  <Card.Content>
    <Field.Group class="gap-4">
      <Field.Field orientation="horizontal">
        <Checkbox id="notify-releases" checked />
        <Field.Label for="notify-releases" class="font-normal">New releases</Field.Label>
      </Field.Field>
      <Field.Field orientation="horizontal">
        <Checkbox id="notify-repositories" indeterminate />
        <Field.Label for="notify-repositories" class="font-normal">
          Repositories, 3 of 8
        </Field.Label>
      </Field.Field>
      <Field.Field orientation="horizontal">
        <Checkbox id="notify-usage" />
        <Field.Label for="notify-usage" class="font-normal">Usage reports</Field.Label>
      </Field.Field>
    </Field.Group>
  </Card.Content>
  <Card.Content>
    <RadioGroup.Root value="now" aria-label="How often" class="gap-4">
      {#each [['now', 'As it happens'], ['daily', 'Once a day'], ['weekly', 'Once a week']] as [value, label] (value)}
        <Field.Field orientation="horizontal">
          <RadioGroup.Item {value} id="often-{value}" />
          <Field.Label for="often-{value}" class="font-normal">{label}</Field.Label>
        </Field.Field>
      {/each}
    </RadioGroup.Root>
  </Card.Content>
  <Card.Content>
    <Field.Group class="gap-4">
      <Field.Field orientation="horizontal">
        <Field.Label for="two-factor" class="font-normal">Two-factor sign in</Field.Label>
        <Switch id="two-factor" checked />
      </Field.Field>
      <Field.Field orientation="horizontal">
        <Field.Label for="public-profile" class="font-normal">Public profile</Field.Label>
        <Switch id="public-profile" />
      </Field.Field>
      <Field.Field orientation="horizontal" data-disabled>
        <Field.Label for="managed" class="font-normal">Managed by admin</Field.Label>
        <Switch id="managed" disabled />
      </Field.Field>
    </Field.Group>
  </Card.Content>
</Card.Root>

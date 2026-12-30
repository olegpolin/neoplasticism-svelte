<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header class="tone-accent">
    <Card.Title>Payout threshold</Card.Title>
    <Card.Description>Balance needed before money is sent.</Card.Description>
    <p class="mt-3 text-4xl font-medium">$250</p>
  </Card.Header>
  <Card.Content>
    <Field.Field>
      <Field.Label for="new-threshold">New threshold</Field.Label>
      <Input id="new-threshold" inputmode="decimal" placeholder="$50 to $1,000" />
    </Field.Field>
  </Card.Content>
  <Card.Footer>
    <Button variant="outline" size="cell">Reset</Button>
    <Button size="cell">Save</Button>
  </Card.Footer>
</Card.Root>

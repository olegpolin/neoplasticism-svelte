<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';

  let amount = $state(250);
</script>

<Card.Root>
  <Card.Header class="tone-destructive">
    <Card.Title>Payout threshold</Card.Title>
    <Card.Description>Balance needed before money is sent.</Card.Description>
    <p class="mt-6 text-4xl/11 font-medium tabular-nums">${amount.toLocaleString('en')}</p>
  </Card.Header>
  <Card.Content>
    <Field.Group>
      <Field.Field>
        <Field.Label id="payout-label">Minimum payout amount</Field.Label>
        <Slider
          type="single"
          bind:value={amount}
          min={50}
          max={1000}
          step={10}
          aria-labelledby="payout-label"
        />
        <div class="flex justify-between text-xs text-muted-foreground">
          <span>$50</span><span>$1,000</span>
        </div>
      </Field.Field>
      <Field.Field>
        <Field.Label for="payout-notes">Notes</Field.Label>
        <Textarea id="payout-notes" placeholder="Add any notes for this payout" />
      </Field.Field>
    </Field.Group>
  </Card.Content>
  <Card.Footer>
    <Button size="cell" variant="outline" onclick={() => (amount = 250)}>Reset</Button>
    <Button size="cell">Save</Button>
  </Card.Footer>
</Card.Root>

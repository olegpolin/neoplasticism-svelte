<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Check your phone</Card.Title>
    <Card.Description>Enter the code to sign in.</Card.Description>
  </Card.Header>
  <Card.Content>
    <InputOTP.Root maxlength={6} value="482" aria-label="Sign-in code">
      {#snippet children({ cells })}
        <InputOTP.Group>
          {#each cells as cell (cell)}
            <InputOTP.Slot {cell} />
          {/each}
        </InputOTP.Group>
      {/snippet}
    </InputOTP.Root>
  </Card.Content>
</Card.Root>

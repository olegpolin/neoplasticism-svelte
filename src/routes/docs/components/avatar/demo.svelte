<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const people = ['TH', 'BS', 'VL', 'MM'];
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header class="tone-accent">
    <Card.Title>Team</Card.Title>
    <Card.Description>8 people, 5 seats in use</Card.Description>
    <Avatar.Group class="mt-8">
      {#each people as person (person)}
        <Avatar.Root size="lg">
          <Avatar.Fallback class="bg-card text-card-foreground">{person}</Avatar.Fallback>
        </Avatar.Root>
      {/each}
      <Avatar.GroupCount>+4</Avatar.GroupCount>
    </Avatar.Group>
  </Card.Header>
  <Card.Footer>
    <Button size="cell">Invite people</Button>
  </Card.Footer>
</Card.Root>

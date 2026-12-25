<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const people = [
    ['Truus Hofman', 'TH', 'Owner'],
    ['Bart Smit', 'BS', 'Editor'],
    ['Vera Lang', 'VL', 'Editor'],
    ['Milan Moss', 'MM', 'Viewer'],
  ];
</script>

<Card.Root>
  <Card.Header class="grow content-between gap-12 tone-accent">
    <div>
      <Card.Title>Team</Card.Title>
      <Card.Description>8 people, 5 seats in use</Card.Description>
    </div>
    <Avatar.Group>
      {#each people as [name, initials] (name)}
        <Avatar.Root><Avatar.Fallback>{initials}</Avatar.Fallback></Avatar.Root>
      {/each}
      <Avatar.GroupCount>+4</Avatar.GroupCount>
    </Avatar.Group>
  </Card.Header>
  <ul class="divide-y divide-foreground/15 px-6 py-4">
    {#each people as [name, , role] (name)}
      <li class="flex h-12 items-center justify-between">
        {name}
        <Badge variant={role === 'Owner' ? 'secondary' : 'outline'}>{role}</Badge>
      </li>
    {/each}
  </ul>
  <Card.Footer>
    <Button size="cell" variant="outline">Invite people <PlusIcon /></Button>
  </Card.Footer>
</Card.Root>

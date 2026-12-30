<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-6">
  <Message.Root align="end">
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>ME</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Deploying to prod real quick.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root variant="outline">
        <Bubble.Content>It's 4:55 PM. On a Friday.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>ME</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>It's a one-line change.</Bubble.Content>
      </Bubble.Root>
      <Message.Footer>Delivered</Message.Footer>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Group>
        <Bubble.Root variant="outline">
          <Bubble.Content>It's always a one-line change 😭</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root variant="outline">
          <Bubble.Content>Alright, let me take a look.</Bubble.Content>
          <Bubble.Reactions aria-label="Reactions: thumbs up">
            <span>👍</span>
          </Bubble.Reactions>
        </Bubble.Root>
      </Bubble.Group>
    </Message.Content>
  </Message.Root>
  <Marker.Root role="status">
    <Marker.Icon>
      <Spinner />
    </Marker.Icon>
    <Marker.Content>Robin is typing...</Marker.Content>
  </Marker.Root>
</div>

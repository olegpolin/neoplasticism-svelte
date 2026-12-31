<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Message from '#lib/components/ui/message/index.js';

  const messages = [
    { id: 'demo-1', role: 'user', text: 'Where did sign-ups drop last week?' },
    {
      id: 'demo-2',
      role: 'support',
      text: 'Between creating a workspace and inviting the first teammate. Workspace creation itself is steady, so people pause at the invite step.',
    },
    { id: 'demo-3', role: 'user', text: 'What should we compare before we change it?' },
    {
      id: 'demo-4',
      role: 'support',
      text: 'Three groups: people who start from a template, people who start blank, and people who skip the invite and return within a day. If the template group invites sooner, better first-run guidance will help more than a louder prompt.',
    },
    { id: 'demo-5', role: 'user', text: 'Can you turn that into an experiment?' },
    {
      id: 'demo-6',
      role: 'support',
      text: 'Yes. Show a short checklist after a workspace is created: pick a template, add one detail, then invite a teammate. Measure how many finish the invite and how many return the next day.',
    },
  ];
</script>

<Card.Root class="h-96 w-full max-w-md">
  <MessageScroller.Provider>
    <MessageScroller.Root>
      <MessageScroller.Viewport>
        <MessageScroller.Content class="p-6">
          {#each messages as message (message.id)}
            <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
              <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                <Message.Content>
                  <Bubble.Root variant={message.role === 'user' ? 'default' : 'ghost'}>
                    <Bubble.Content>{message.text}</Bubble.Content>
                  </Bubble.Root>
                </Message.Content>
              </Message.Root>
            </MessageScroller.Item>
          {/each}
        </MessageScroller.Content>
      </MessageScroller.Viewport>
      <MessageScroller.Button />
    </MessageScroller.Root>
  </MessageScroller.Provider>
</Card.Root>

---
title: Message Scroller
description: A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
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
      text: 'Between creating a workspace and inviting the first teammate. Workspace creation itself is steady, so people pause at the invite step.'
    },
    { id: 'demo-3', role: 'user', text: 'What should we compare before we change it?' },
    {
      id: 'demo-4',
      role: 'support',
      text: 'Three groups: people who start from a template, people who start blank, and people who skip the invite and return within a day. If the template group invites sooner, better first-run guidance will help more than a louder prompt.'
    },
    { id: 'demo-5', role: 'user', text: 'Can you turn that into an experiment?' },
    {
      id: 'demo-6',
      role: 'support',
      text: 'Yes. Show a short checklist after a workspace is created: pick a template, add one detail, then invite a teammate. Measure how many finish the invite and how many return the next day.'
    }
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
```

`MessageScroller` keeps the reader's place while a conversation changes. Replies stream in, older messages load above and images change the layout, and the view only moves when the reader wants it to.

- A new turn starts near the top of the view, with a slice of the previous turn above it.
- The view follows a streaming reply only while the reader is at the live edge. Scrolling away lets go.
- A saved thread opens at its last turn, not at the bottom of a long reply.
- Loading older messages above does not move what is on screen.
- A button leads back to the latest message, and controls can jump to any message.

It only handles scrolling. Your code still owns the messages, the state of the reply and how both are stored.

## Installation

<InstallCommand name="message-scroller" />

## Usage

```svelte
<script lang="ts">
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
</script>

<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport>
      <MessageScroller.Content>
        {#each messages as message (message.id)}
          <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
            <Message.Root />
          </MessageScroller.Item>
        {/each}
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

`MessageScroller` fills its parent, so place it inside a height-constrained
container.

```svelte
<div class="flex h-screen flex-col">
  <MessageScroller.Provider>
    <MessageScroller.Root class="flex-1">
      <!-- transcript -->
    </MessageScroller.Root>
  </MessageScroller.Provider>
</div>
```

## Composition

```svelte
<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport>
      <MessageScroller.Content>
        <MessageScroller.Item>
          <!-- a message, marker, or row -->
        </MessageScroller.Item>
        <MessageScroller.Item />
        <MessageScroller.Item />
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

- **`MessageScroller.Provider`** — the headless root. Owns scroll state and the behavior props for opening position, auto-scroll, anchoring, scroll commands, and visibility tracking.
- **`MessageScroller.Root`** — the styled frame. Lays out the viewport, content, and controls inside the provider.
- **`MessageScroller.Viewport`** — the scrollable element. Receives native scroll events and preserves the visible row when older messages are prepended.
- **`MessageScroller.Content`** — the transcript container. Holds the rows and provides the live-region defaults for new messages.
- **`MessageScroller.Item`** — the transcript row boundary. Wrap every direct child of the content so the scroller can measure, anchor, preserve position, track visibility, and jump to it. An item can be a message, marker, typing indicator, separator, join/leave event, or "load earlier" row.
- **`MessageScroller.Button`** — the scroll control. Scrolls to the start or end of the transcript and is inert until there is content in its direction.

## Core Concepts

### Anchoring Turns

A turn is the part of the conversation that starts a new exchange. In a simple
chat, that is usually the user's message and the reply that follows.

An anchor is the row the viewport should treat as the start of that turn. Mark
that row with `scrollAnchor`. When a new anchor is appended, the viewport moves
it near the top and keeps a peek of the previous item above it, so the new turn
does not feel detached from its context.

```svelte
<!-- This tells the scroller to anchor the user's message for the next turn. -->
<MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'} />
```

Scroll anchors are not tied to message role. You can turn any row into an anchor:
a user message, a system marker, a handoff event, or anything else that starts a
meaningful turn. `MessageScroller` only needs to know which row should anchor the
viewport.

### Group Chat

In a group chat, the turn boundary is more specific than "the user message". It is often
the message that asks for a reply, or a marker like "Emma joined the
chat". Typing indicators and history controls usually should not anchor.

Because anchoring is role-independent, you can anchor a marker just as easily as
a message.

```svelte
<MessageScroller.Item messageId="emma-joined" scrollAnchor>
  <Marker.Root variant="separator">
    <Marker.Content>Emma joined the chat</Marker.Content>
  </Marker.Root>
</MessageScroller.Item>
```

Add Emma below. The marker is the anchor, so it settles near the top and leaves room for the reply.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  type Item = { id: string; sender?: string; text: string; scrollAnchor?: boolean };

  const start: Item[] = [
    { id: 'group-1', sender: 'You', text: 'The totals in the March report look too high.' },
    {
      id: 'group-2',
      sender: 'Oliver',
      text: 'They are. Refunds are counted twice, once in the export and once in the summary. Emma owns the export, so it is worth asking before you change it.'
    },
    { id: 'group-3', sender: 'You', text: 'Good idea. Adding Emma.', scrollAnchor: true }
  ];

  const next: Item[] = [
    { id: 'group-4', text: 'Emma joined the chat', scrollAnchor: true },
    {
      id: 'group-5',
      sender: 'Emma',
      text: 'Hi! The export changed in February and now includes refunds. You can drop them from the summary.'
    }
  ];

  let shown = $state(0);
  const items = $derived([...start, ...next.slice(0, shown)]);
</script>

<Card.Root class="w-full max-w-md">
  <div class="h-80">
    <MessageScroller.Provider>
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-6">
            {#each items as item (item.id)}
              <MessageScroller.Item messageId={item.id} scrollAnchor={item.scrollAnchor}>
                {#if item.sender}
                  <Message.Root align={item.sender === 'You' ? 'end' : 'start'}>
                    <Message.Content>
                      {#if item.sender !== 'You'}
                        <Message.Header>{item.sender}</Message.Header>
                      {/if}
                      <Bubble.Root variant={item.sender === 'You' ? 'default' : 'outline'}>
                        <Bubble.Content>{item.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                {:else}
                  <Marker.Root variant="separator">
                    <Marker.Content>{item.text}</Marker.Content>
                  </Marker.Root>
                {/if}
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </MessageScroller.Provider>
  </div>
  <Card.Footer>
    <Button size="cell" disabled={shown === next.length} onclick={() => (shown += 1)}>
      {shown === 0 ? 'Add Emma' : 'Reply as Emma'}
    </Button>
    <Button variant="outline" size="cell" disabled={shown === 0} onclick={() => (shown = 0)}>
      Reset
    </Button>
  </Card.Footer>
</Card.Root>
```

### Keeping Context Visible

When a new turn starts, it should still feel like part of the same continuous
thread. `scrollPreviousItemPeek` keeps a slice of the previous item visible
above the anchor, so the reader keeps their context instead of feeling like the
conversation restarted on a blank page.

```svelte
<!-- Keep 64px of the previous turn visible above the newly anchored row. -->
<MessageScroller.Provider scrollPreviousItemPeek={64}>
  <MessageScroller.Root>
    <!-- anchored turns -->
  </MessageScroller.Root>
</MessageScroller.Provider>
```

### Following the Live Edge

When the reader is at the live edge, either because they stayed there or
returned there, `autoScroll` keeps streamed replies in view as they grow.
Scrolling away from the live edge releases the view, whether by wheel, touch,
keyboard scroll keys, or dragging the scrollbar. An explicit message jump
releases it too. New chunks can then arrive without moving the reader.

`autoScroll` composes with turn anchoring. When a new turn anchors near the
top, the view stays put while the reply streams into the room below it. Once
the reply fills the viewport, the reader is back at the live edge and
follow-output takes over from the anchor.

```svelte
<MessageScroller.Provider autoScroll>
  <MessageScroller.Root>
    <!-- streamed turns -->
  </MessageScroller.Root>
</MessageScroller.Provider>
```

Calling `scrollToEnd`, or pressing `MessageScroller.Button`, re-engages
follow-output when `autoScroll` is enabled, so a reader who scrolled away can
return to the live edge and keep following. The root and viewport expose
`data-autoscrolling` while that programmatic scroll to the latest message runs,
so you can conditionally apply styles during the transition.

Send a message to stream a reply. Scroll up while it streams and the view stays where you left it.

```svelte run
<script lang="ts">
  import { onDestroy } from 'svelte';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const turns = [
    {
      question: 'Why does the thread jump while a reply streams?',
      answer:
        'Each new word makes the list taller. A plain container either keeps its scroll position, so the reply grows out of view, or snaps to the bottom, which pulls the reader away from what they were reading. The scroller follows the reply only while you are at the live edge.'
    },
    {
      question: 'What happens if I scroll up?',
      answer:
        'The view lets go. The reply keeps growing below, and nothing on screen moves. A button appears at the bottom of the thread. Press it to return to the latest message, and the view follows the reply again until you scroll away.'
    },
    {
      question: 'And when I send a new message?',
      answer:
        'It becomes the anchor of a new turn. The scroller moves it near the top and keeps a slice of the previous reply above it, so you still see the context. The answer then streams into the space below. Once it fills the view, the scroller follows the live edge.'
    }
  ];

  let messages = $state([
    { id: 'stream-0', role: 'support', text: 'Hi! Ask me something about scrolling.' }
  ]);
  let streaming = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;

  function send() {
    const { question, answer } = turns[((messages.length - 1) / 2) % turns.length];
    const words = answer.split(' ');
    let count = 0;

    messages.push(
      { id: `stream-${messages.length}`, role: 'user', text: question },
      { id: `stream-${messages.length + 1}`, role: 'support', text: '' }
    );
    streaming = true;

    timer = setInterval(() => {
      count += 1;
      messages[messages.length - 1].text = words.slice(0, count).join(' ');

      if (count === words.length) {
        clearInterval(timer);
        streaming = false;
      }
    }, 60);
  }

  onDestroy(() => clearInterval(timer));
</script>

<Card.Root class="w-full max-w-md">
  <div class="h-80">
    <MessageScroller.Provider autoScroll>
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-6" aria-busy={streaming}>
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
  </div>
  <Card.Footer>
    <Button size="cell" disabled={streaming} onclick={send}>
      {streaming ? 'Replying…' : 'Send a message'}
    </Button>
  </Card.Footer>
</Card.Root>
```

### Opening Saved Threads

It can seem reasonable to reopen a saved thread at the absolute end of the
transcript, but that often drops the reader into the conversation without enough
context. A better default is `"last-anchor"`: show the last meaningful turn,
like the user's latest message, with the reply below it.

That gives the reader an immediate place in the thread. They can see what they
asked, where the answer starts, and continue from there without reconstructing
the conversation from the bottom edge.

```svelte
<MessageScroller.Provider defaultScrollPosition="last-anchor">
  <MessageScroller.Root>
    <!-- transcript -->
  </MessageScroller.Root>
</MessageScroller.Provider>
```

`"last-anchor"` is keyed on `scrollAnchor`, not message role. If no anchor
exists, or the last anchored turn already fits in the viewport, it falls back to
`"end"`.

Use `"start"` when you want to resume at the beginning of a conversation, or
`"end"` when the absolute latest message is the right place to land.

### Avoiding a Flash on Reload

A scroll container always opens at the top. HTML has no way to set `scrollTop`,
so a server-rendered transcript shows the oldest messages first. After
JavaScript runs, `defaultScrollPosition` moves the view, and you see a jump.

When `defaultScrollPosition` is `"end"` or `"last-anchor"`, the viewport has
`data-pending-scroll` until that position is applied. The styled viewport stays
hidden while the attribute is present, so you see the frame instead of the jump.
`"start"` does not need this.

If you want `"end"` visible on first paint, add an inline script right after the
viewport. Give the viewport an `id`, scroll it to the bottom, and remove
`data-pending-scroll`.

```svelte
<script>
  const scrollToEndScript = `(function () {
    var viewport = document.getElementById("messages")
    if (!viewport) {
      return
    }
    viewport.scrollTop = viewport.scrollHeight
    viewport.removeAttribute("data-pending-scroll")
  })()`;
</script>

<MessageScroller.Root>
  <MessageScroller.Viewport id="messages">
    <MessageScroller.Content>
      <!-- transcript -->
    </MessageScroller.Content>
  </MessageScroller.Viewport>
  {@html `<script>${scrollToEndScript}</script>`}
  <MessageScroller.Button />
</MessageScroller.Root>
```

Put the script in your page, not in the scroller. It only works for `"end"`, and
only when the messages are already in the HTML. If you use a Content Security Policy, pass a `nonce`.

Do not use this script with `"last-anchor"`. Skip it when messages load on the
client.

### Animating New Messages

`MessageScroller.Item` can be animated directly. Keep `messageId` and `scrollAnchor`
on it, and use transform and opacity for the entrance.

A common chat pattern is to animate the user's message when it is sent, then let
the reply stream into a regular row below it. Start the user row below
its final position so it feels like it rises from the live edge of the viewport.

```svelte
<MessageScroller.Item
  class="animate-in duration-300 fade-in slide-in-from-bottom-2"
  messageId={message.id}
  scrollAnchor
/>
```

Avoid animating height, margin, or padding for row entrances; those changes can
fight the scroller's positioning work. If the reader prefers reduced motion,
skip the entrance animation and keep the scroll behavior the same.

### Jumping to Messages

Search results, permalinks, outline items, and toolbar buttons often need to
drive the transcript from outside the message list. Use `useMessageScroller` for
those controls. Because the hooks read from `MessageScroller.Provider`, they work
in any component inside the provider, including controls rendered outside the
`MessageScroller.Root` frame.

```svelte
<script lang="ts">
  import { useMessageScroller } from '#lib/components/ui/message-scroller/index.js';

  const { scrollToMessage, scrollToEnd, scrollToStart } = useMessageScroller();
</script>
```

`scrollToMessage` targets the `messageId` on `MessageScroller.Item`, so rows that
need to be addressable should have stable ids. `scrollToMessage` returns `false`
when the target is not mounted and cannot be queued.

`scrollToMessage` can queue a target before items exist, which covers
client-resolved permalinks while the transcript mounts. After rows have mounted,
a missing id returns `false` instead of starting a guessed retry loop. A `true`
result means the scroll ran or was queued, not that the row is already in view.

To call the hook next to the provider in one file, use a declaration tag inside it.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const topics = ['Install', 'Theming', 'Dark mode', 'Updates'];

  const messages = topics.flatMap((topic, index) => [
    { id: `jump-${index}`, role: 'user', text: `Tell me about ${topic.toLowerCase()}.` },
    {
      id: `jump-${index}-reply`,
      role: 'support',
      text: `${topic} takes one step. The docs page covers the details and the common questions. Read it once from start to end, then keep it open while you work through your own project. Most of it only needs doing once.`
    }
  ]);
</script>

<MessageScroller.Provider defaultScrollPosition="start">
  {const scroller = MessageScroller.useMessageScroller()}

  <Card.Root class="w-full max-w-md">
    <Card.Content class="flex flex-wrap gap-2 p-4">
      {#each topics as topic, index (topic)}
        <Button
          variant="outline"
          size="sm"
          onclick={() => scroller.scrollToMessage(`jump-${index}`, { behavior: 'smooth' })}
        >
          {topic}
        </Button>
      {/each}
      <Button
        variant="ghost"
        size="sm"
        onclick={() => scroller.scrollToEnd({ behavior: 'smooth' })}
      >
        Latest
      </Button>
    </Card.Content>
    <div class="h-72">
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
    </div>
  </Card.Root>
</MessageScroller.Provider>
```

### Tracking the Reader's Position

Use `useMessageScrollerVisibility` to track the reader's position in the
conversation. A common example is a table-of-contents or a jump menu that
highlights the current anchored turn.

```svelte
<script lang="ts">
  import { useMessageScrollerVisibility } from '#lib/components/ui/message-scroller/index.js';

  const visibility = useMessageScrollerVisibility();
</script>
```

`currentAnchorId` answers "where am I" by reporting the current anchored turn,
and it stays set after that anchor scrolls above the viewport. `visibleMessageIds`
answers "what is on screen", in document order.

Visibility is pay-for-what-you-use. Tracking only runs while something
subscribes to `useMessageScrollerVisibility`, and rows need a `messageId` to
participate.

### Reading Scroll State

Use `useMessageScrollerScrollable` when you need scroll state in JavaScript, such
as a status indicator or a custom "jump to latest" control. It reports which
edges the viewport can still scroll toward; "at the start/end" is the negation
(`!start` / `!end`), and "scrollable at all" is `start || end`. For styling the
scroller itself, prefer the `data-scrollable` attribute.

```svelte
<script lang="ts">
  import { useMessageScrollerScrollable } from '#lib/components/ui/message-scroller/index.js';

  const scrollable = useMessageScrollerScrollable();
</script>
```

## Performance

`MessageScroller` is benchmarked against large transcripts with markdown and
composed message rows.

The scroll hot path stays outside of Svelte state: no transcript-row rerenders for
scroll, no forced layout on every scroll, and as little off-screen paint
work as the browser can avoid.

Scroll position, anchoring, and follow-output are tracked imperatively and mirrored onto the root and viewport through `data-*` attributes, so scrolling and streaming do not rerender transcript rows.

The styled `MessageScroller.Item` also ships with `content-visibility: auto` and
`contain-intrinsic-size`. Rows stay in the DOM for selection, copy,
find-in-page, SSR, and assistive tech, but the browser can skip rendering work
for rows far outside the viewport.

Visibility tracking is pay-for-what-you-use. A jump menu or active
turn indicator costs nothing until something subscribes to
`useMessageScrollerVisibility`.

This is comfortable for the expected range of a chat transcript: hundreds to low
thousands of turns, including messages with markdown and composed components.

## Virtualization

Virtualization is intentionally left outside the primitive. `MessageScroller`
renders real DOM rows and stays fast well into the thousands of turns (see
[Performance](#performance)), so most transcripts never need it.

When a transcript is large enough to need virtualization, use
`MessageScroller.Viewport` as the scroll element and let the virtualizer own the
rows.

```svelte
<script lang="ts">
  import { useVirtualizer } from '@shadcn-svelte/primitives/svelte-virtual';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  let {
    messages
  }: {
    messages: Array<{ id: string; content: import('svelte').Snippet }>;
  } = $props();

  let viewport = $state<HTMLDivElement | null>(null);

  const virtualizer = useVirtualizer({
    get count() {
      return messages.length;
    },
    getScrollElement: () => viewport,
    estimateSize: () => 86,
    getItemKey: (index) => messages[index]?.id ?? index,
    overscan: 8
  });
</script>

<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport bind:ref={viewport}>
      <MessageScroller.Content class="block min-h-full">
        <div class="relative w-full" style="height: {virtualizer.getTotalSize()}px">
          {#each virtualizer.getVirtualItems() as virtualItem (virtualItem.key)}
            {const message = $derived(messages[virtualItem.index])}
            {#if message}
              <div
                data-index={virtualItem.index}
                class="absolute start-0 top-0 w-full"
                style="transform: translateY({virtualItem.start}px)"
                {@attach (node) => virtualizer.measureElement(node)}
              >
                <Message.Root>{@render message.content()}</Message.Root>
              </div>
            {/if}
          {/each}
        </div>
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

## Accessibility

`MessageScroller` keeps the scroll container keyboard reachable and the
transcript announceable without forcing a specific message UI.

`MessageScroller.Viewport` is a labelled, keyboard-focusable scroll region by
default. It uses `role="region"`, `aria-label="Messages"`, and `tabindex={0}`,
so keyboard users can focus the transcript and scroll it directly.

`MessageScroller.Content` marks the transcript as a live region with
`role="log"` and `aria-relevant="additions"`. New rows can be announced, but
streamed text mutations do not have to be announced token by token.

```svelte
<MessageScroller.Content aria-busy={status === 'streaming'}>
  <!-- messages -->
</MessageScroller.Content>
```

Pass `aria-busy` while a turn streams if announcements should wait for the
completed message row.

`MessageScroller.Button` renders a real button. When there is nothing to scroll
toward, it sets `inert`, uses `tabindex={-1}`, and exposes `data-active="false"`
so inactive scroll controls do not create extra focus stops.

## Unstyled

The behavior in `MessageScroller` comes from the `@shadcn-svelte/primitives` package. Import the
headless parts from `@shadcn-svelte/primitives/message-scroller` when you want your own markup
and styles.

## API Reference

The props, data attributes, and hooks for every part live on the unstyled
`MessageScroller` primitives in `@shadcn-svelte/primitives/message-scroller`. They are identical
for the styled component and the unstyled parts.

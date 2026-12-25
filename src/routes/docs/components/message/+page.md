---
title: Message
description: Displays a message in a conversation, with optional avatar, header, footer, and alignment.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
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
```

The `Message` component lays out a single message in a conversation. It handles the avatar, alignment, header, and footer around the message surface.

## Installation

<InstallCommand name="message" />

## Usage

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<Message.Root>
  <Message.Avatar>
    <Avatar.Root>
      <Avatar.Fallback>R</Avatar.Fallback>
    </Avatar.Root>
  </Message.Avatar>
  <Message.Content>
    <Bubble.Root>
      <Bubble.Content>How can I help you today?</Bubble.Content>
    </Bubble.Root>
  </Message.Content>
</Message.Root>
```

**Note:** `Message` owns the row layout—avatar, alignment, header, and footer.
Render the visible message surface inside it with
[`Bubble`](/docs/components/bubble).

## Composition

Use the following composition to build a message:

```text
Message.Root
├── Message.Avatar
└── Message.Content
    ├── Message.Header
    ├── Bubble.Root
    └── Message.Footer
```

Use `Message.Group` to stack consecutive messages from the same sender:

```text
Message.Group
├── Message.Root
└── Message.Root
```

## Features

- Start and end alignment for sender and receiver rows via the `align` prop
- Avatar slot that anchors to the bottom of the message and stays clear of the footer
- Header and footer slots for sender names, status, and message actions
- Footer follows the message side; actions stay aligned on `align="end"` rows
- Group wrapper for stacking consecutive messages from the same sender
- Customizable styling through the `class` prop on every part

## Avatar

Use `Message.Avatar` to render an avatar next to the message. Set `align="end"` on the message to align the avatar to the end of the message.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-6">
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root variant="outline">
        <Bubble.Content>The build failed during dependency installation.</Bubble.Content>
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
        <Bubble.Content>Can you share the exact error?</Bubble.Content>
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
      <Bubble.Group>
        <Bubble.Root variant="outline">
          <Bubble.Content>Here's the error from the logs.</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root variant="outline">
          <Bubble.Content>
            Something went wrong with the build. The libraries are not installed correctly. Try
            running the build again.
          </Bubble.Content>
        </Bubble.Root>
      </Bubble.Group>
    </Message.Content>
  </Message.Root>
</div>
```

| align   | Description                                         |
| ------- | --------------------------------------------------- |
| `start` | Align the message to the start of the conversation. |
| `end`   | Align the message to the end of the conversation.   |

## Group

Use `Message.Group` to stack consecutive messages from the same sender. Render an empty `Message.Avatar` on the earlier messages to keep them aligned with the avatar on the last one.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-6">
  <Message.Group>
    <Message.Root>
      <Message.Avatar />
      <Message.Content>
        <Bubble.Root variant="outline">
          <Bubble.Content>I checked the registry addresses.</Bubble.Content>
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
          <Bubble.Content>
            The component and example JSON now live under the UI registry.
          </Bubble.Content>
        </Bubble.Root>
      </Message.Content>
    </Message.Root>
  </Message.Group>
</div>
```

## Header and Footer

Use `Message.Header` for a sender name and `Message.Footer` for metadata such as a delivery or read status.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Message.Root>
    <Message.Content>
      <Message.Header>Olivia</Message.Header>
      <Bubble.Root variant="outline">
        <Bubble.Content>I already checked the logs.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Send the report to the team. Ping Emma if you need help.</Bubble.Content>
      </Bubble.Root>
      <Message.Footer>
        <div>
          Read <span class="font-normal">Yesterday</span>
        </div>
      </Message.Footer>
    </Message.Content>
  </Message.Root>
</div>
```

## Actions

Place message-level actions in `Message.Footer`, such as copy, retry, or feedback buttons.

```svelte run
<script lang="ts">
  import CopyIcon from '@lucide/svelte/icons/copy';
  import RefreshCcwIcon from '@lucide/svelte/icons/refresh-ccw';
  import ThumbsDownIcon from '@lucide/svelte/icons/thumbs-down';
  import ThumbsUpIcon from '@lucide/svelte/icons/thumbs-up';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Message.Root>
    <Message.Content>
      <Bubble.Root variant="outline">
        <Bubble.Content>The install failure is coming from the workspace package.</Bubble.Content>
      </Bubble.Root>
      <Message.Footer class="-mx-2">
        <Button variant="ghost" size="icon-sm" aria-label="Copy" title="Copy">
          <CopyIcon />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Like" title="Like">
          <ThumbsUpIcon />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Dislike" title="Dislike">
          <ThumbsDownIcon />
        </Button>
      </Message.Footer>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Okay drop me a link. Taking a look...</Bubble.Content>
      </Bubble.Root>
      <Message.Footer class="gap-1">
        <span class="text-destructive-ink">Failed to send</span>
        <Button variant="ghost" size="icon-xs" title="Retry" aria-label="Retry">
          <RefreshCcwIcon />
        </Button>
      </Message.Footer>
    </Message.Content>
  </Message.Root>
</div>
```

## Attachment

```svelte run
<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';

  // An inline placeholder, so the example needs no remote file.
  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="#ffffff" d="M0 0h16v16H0z"/><path fill="#d8120b" d="M6 0h10v9H6z"/><path fill="#1b3a98" d="M0 10h5v6H0z"/><path fill="#f7c600" d="M14 13h2v3h-2z"/><path fill="#0b0b0c" d="M5 0h1v16H5zM0 9h16v1H0zM13 10h1v6h-1zM0 4h5v1H0zM14 12h2v1h-2z"/></svg>'
    );
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Message.Root align="end">
    <Message.Content>
      <Attachment.Root orientation="vertical">
        <Attachment.Media variant="image">
          <img src={image} alt="Workspace" />
        </Attachment.Media>
      </Attachment.Root>
      <Bubble.Root>
        <Bubble.Content>
          Here's the image. Can you add it to the PDF? Use it for the cover page.
        </Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content>
      <Bubble.Root variant="outline">
        <Bubble.Content>
          Done. Here's the PDF with the image added as the cover page.
        </Bubble.Content>
      </Bubble.Root>
      <Attachment.Root>
        <Attachment.Media class="bg-primary text-primary-foreground">
          <FileTextIcon />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>sales-dashboard.pdf</Attachment.Title>
          <Attachment.Description>PDF · 2.4 MB</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action title="Download" aria-label="Download">
            <DownloadIcon />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Thanks. Looks good.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
</div>
```

## Accessibility

`Message` is a presentational layout wrapper. Accessibility comes from the content you place inside it.

### Label icon-only actions

Action buttons in `Message.Footer` are usually icon-only, so give each one an `aria-label`.

```svelte
<Message.Footer>
  <Button variant="ghost" size="icon" aria-label="Copy">
    <CopyIcon />
  </Button>
</Message.Footer>
```

### Status updates

For in-progress messages, use a [`Marker`](/docs/components/marker) with `role="status"` so assistive tech announces the update as it appears.

```svelte
<Message.Root>
  <Marker.Root role="status">
    <Marker.Icon>
      <Spinner />
    </Marker.Icon>
    <Marker.Content>Checking the logs...</Marker.Content>
  </Marker.Root>
</Message.Root>
```

## API Reference

### Message

The message row wrapper.

<div class="overflow-x-auto">

| Prop    | Type               | Default   | Description                                       |
| ------- | ------------------ | --------- | ------------------------------------------------- |
| `align` | `"start" \| "end"` | `"start"` | The alignment of the message in the conversation. |
| `class` | `string`           | -         | Additional classes to apply to the row.           |

</div>

### Message.Group

Groups consecutive messages from the same sender.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                    |
| ------- | -------- | ------- | ---------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the group root. |

</div>

### Message.Avatar

The avatar slot, aligned to the bottom of the message. When the message has a `Message.Footer`, the avatar shifts up to stay aligned with the message surface instead of the footer.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                     |
| ------- | -------- | ------- | ----------------------------------------------- |
| `class` | `string` | -       | Additional classes to apply to the avatar slot. |

</div>

### Message.Content

Wraps the header, message surface, and footer.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                      |
| ------- | -------- | ------- | ------------------------------------------------ |
| `class` | `string` | -       | Additional classes to apply to the content slot. |

</div>

### Message.Header

Displays content above the message, such as a sender name. Stays aligned to the start regardless of `align`.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                |
| ------- | -------- | ------- | ------------------------------------------ |
| `class` | `string` | -       | Additional classes to apply to the header. |

</div>

### Message.Footer

Displays content below the message, such as status or actions. Aligns to the message side.

<div class="overflow-x-auto">

| Prop    | Type     | Default | Description                                |
| ------- | -------- | ------- | ------------------------------------------ |
| `class` | `string` | -       | Additional classes to apply to the footer. |

</div>

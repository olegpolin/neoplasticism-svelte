<script lang="ts">
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import XIcon from '@lucide/svelte/icons/x';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  // Inline placeholders, so the example needs no remote files.
  const placeholder = (color: string) =>
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="#ffffff" d="M0 0h16v16H0z"/><path fill="${color}" d="M6 0h10v9H6z"/><path fill="#0b0b0c" d="M5 0h1v16H5zM0 9h16v1H0z"/></svg>`,
    );

  const images = [
    { name: 'workspace.png', meta: 'PNG · 820 KB', src: placeholder('#d8120b') },
    { name: 'desk-reference.jpg', meta: 'JPG · 1.1 MB', src: placeholder('#1b3a98') },
    { name: 'office-reference.jpg', meta: 'JPG · 940 KB', src: placeholder('#f7c600') },
  ];
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Attachment.Group>
    {#each images as image (image.name)}
      <Attachment.Root orientation="vertical">
        <Attachment.Media variant="image">
          <img src={image.src} alt="" />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>{image.name}</Attachment.Title>
          <Attachment.Description>{image.meta}</Attachment.Description>
        </Attachment.Content>
      </Attachment.Root>
    {/each}
  </Attachment.Group>
  <Attachment.Root state="uploading" class="w-full">
    <Attachment.Media>
      <Spinner />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>sales-dashboard.pdf</Attachment.Title>
      <Attachment.Description>Uploading · 64%</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Cancel upload">
        <XIcon />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root class="w-full">
    <Attachment.Media class="bg-primary text-primary-foreground">
      <FileCodeIcon />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>message-renderer.tsx</Attachment.Title>
      <Attachment.Description>TypeScript · 12 KB</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Remove message-renderer.tsx">
        <XIcon />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
</div>

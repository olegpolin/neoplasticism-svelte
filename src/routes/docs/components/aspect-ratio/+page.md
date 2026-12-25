---
title: Aspect Ratio
description: Displays content within a desired ratio.
doc: https://bits-ui.com/docs/components/aspect-ratio
api: https://bits-ui.com/docs/components/aspect-ratio#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';

  // An inline placeholder, so the example needs no remote file.
  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><path fill="#0b0b0c" d="M0 0h96v96H0z"/><path fill="#fff" d="M0 0h36v40H0zM0 41h36v23H0zM37 65h22v31H37z"/><path fill="#d8120b" d="M37 0h59v64H37z"/><path fill="#1b3a98" d="M0 65h36v31H0z"/><path fill="#f7c600" d="M60 65h36v31H60z"/></svg>'
    );
</script>

<div class="w-full max-w-sm border-3">
  <AspectRatio ratio={16 / 9}>
    <img src={image} alt="Abstract composition" class="size-full object-cover" />
  </AspectRatio>
</div>
```

## Installation

<InstallCommand name="aspect-ratio" />

## Usage

```svelte
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<AspectRatio ratio={16 / 9}>
  <img src="..." alt="Image" class="size-full object-cover" />
</AspectRatio>
```

## Square

Use `ratio={1 / 1}` for square content.

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';

  // An inline placeholder, so the example needs no remote file.
  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><path fill="#0b0b0c" d="M0 0h96v96H0z"/><path fill="#fff" d="M0 0h36v40H0zM0 41h36v23H0zM37 65h22v31H37z"/><path fill="#d8120b" d="M37 0h59v64H37z"/><path fill="#1b3a98" d="M0 65h36v31H0z"/><path fill="#f7c600" d="M60 65h36v31H60z"/></svg>'
    );
</script>

<div class="w-full max-w-48 border-3">
  <AspectRatio ratio={1 / 1}>
    <img src={image} alt="Abstract composition" class="size-full object-cover" />
  </AspectRatio>
</div>
```

## Portrait

Use `ratio={9 / 16}` for portrait content.

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';

  // An inline placeholder, so the example needs no remote file.
  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><path fill="#0b0b0c" d="M0 0h96v96H0z"/><path fill="#fff" d="M0 0h36v40H0zM0 41h36v23H0zM37 65h22v31H37z"/><path fill="#d8120b" d="M37 0h59v64H37z"/><path fill="#1b3a98" d="M0 65h36v31H0z"/><path fill="#f7c600" d="M60 65h36v31H60z"/></svg>'
    );
</script>

<div class="w-full max-w-40 border-3">
  <AspectRatio ratio={9 / 16}>
    <img src={image} alt="Abstract composition" class="size-full object-cover" />
  </AspectRatio>
</div>
```

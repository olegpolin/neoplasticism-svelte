<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import FolderIcon from '@lucide/svelte/icons/folder';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root class="max-w-md">
  <Empty.Header>
    <Empty.Media variant="icon">
      <FolderIcon />
    </Empty.Media>
    <Empty.Title>No projects yet</Empty.Title>
    <Empty.Description>
      Create your first project, or import one you already have.
    </Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button variant="outline" size="cell">Import</Button>
    <Button size="cell">Create <ArrowRightIcon /></Button>
  </Empty.Content>
</Empty.Root>

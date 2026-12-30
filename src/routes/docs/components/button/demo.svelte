<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button>Save changes</Button>
  <Button variant="outline">Cancel</Button>
  <Button variant="outline" size="icon" aria-label="Upload">
    <ArrowUpIcon />
  </Button>
</div>

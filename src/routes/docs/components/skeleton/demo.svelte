<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex items-center gap-4">
  <Skeleton class="size-12" />
  <div class="flex flex-col gap-2">
    <Skeleton class="h-4 w-40 sm:w-60" />
    <Skeleton class="h-4 w-32 sm:w-48" />
  </div>
</div>

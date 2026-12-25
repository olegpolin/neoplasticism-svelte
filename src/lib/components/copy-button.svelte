<script lang="ts">
  import { CopyButton } from '#lib/components/ui/code-block/index.js';

  let { text }: { text: string } = $props();
</script>

<!-- As tall as the code next to it. The icon stays in view while a long block scrolls by. -->
<CopyButton
  value={text}
  variant="outline"
  size="cell"
  class="h-auto min-h-14 w-14 flex-none items-start justify-center px-0 py-5 *:sticky *:top-19.75"
/>

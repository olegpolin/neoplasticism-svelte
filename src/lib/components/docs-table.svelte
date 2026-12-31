<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
</script>

<!-- Replaces every markdown table, so that a wide one scrolls on its own. -->
<div>
  <table>
    {@render children()}
  </table>
</div>

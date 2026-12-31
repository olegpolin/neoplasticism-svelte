<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(75);
</script>

<Slider type="single" bind:value max={100} step={1} aria-label="Volume" class="w-full max-w-xs" />

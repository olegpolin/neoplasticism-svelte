<script lang="ts">
  import MoonIcon from '@lucide/svelte/icons/moon';
  import SunIcon from '@lucide/svelte/icons/sun';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="outline"
  size="cell"
  class="w-12 flex-none justify-center px-0 sm:w-14"
  title="Toggle theme"
  aria-label="Toggle theme"
  onclick={toggleMode}
>
  <SunIcon class="dark:hidden" />
  <MoonIcon class="hidden dark:block" />
</Button>

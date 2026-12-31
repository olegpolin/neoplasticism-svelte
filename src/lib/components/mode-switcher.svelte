<script lang="ts">
  import MoonIcon from '@lucide/svelte/icons/moon';
  import SunIcon from '@lucide/svelte/icons/sun';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';
  import { isShortcut } from '#lib/shortcut.js';

  function onkeydown(e: KeyboardEvent) {
    if ((e.key === 'd' || e.key === 'D') && isShortcut(e)) toggleMode();
  }
</script>

<svelte:window {onkeydown} />

<Button
  variant="outline"
  size="cell"
  class="w-12 flex-none justify-center px-0 sm:w-14"
  title="Toggle theme (D)"
  aria-label="Toggle theme"
  aria-keyshortcuts="D"
  onclick={toggleMode}
>
  <SunIcon class="dark:hidden" />
  <MoonIcon class="hidden dark:block" />
</Button>

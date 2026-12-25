<script lang="ts">
  import MoonIcon from '@lucide/svelte/icons/moon';
  import SunIcon from '@lucide/svelte/icons/sun';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';

  function onkeydown(e: KeyboardEvent) {
    if (e.key.toLowerCase() !== 'd' || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    // Ignore typing in fields and type-to-select in menus.
    if (
      (e.target as Element).closest(
        'input, textarea, select, [contenteditable], [role=menu], [role=combobox]',
      )
    )
      return;
    toggleMode();
  }
</script>

<svelte:window {onkeydown} />

<Button
  variant="outline"
  size="cell"
  class="w-12 flex-none justify-center px-0 sm:w-14"
  title="Toggle theme (D)"
  aria-label="Toggle theme"
  aria-keyshortcuts="d"
  onclick={toggleMode}
>
  <SunIcon class="dark:hidden" />
  <MoonIcon class="hidden dark:block" />
</Button>

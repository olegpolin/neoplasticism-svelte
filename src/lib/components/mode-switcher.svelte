<script lang="ts">
  import MoonIcon from '@lucide/svelte/icons/moon';
  import SunIcon from '@lucide/svelte/icons/sun';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';

  // Places where letters are typed, or used to jump to an item.
  const typing =
    'input, textarea, select, [contenteditable], [role="menu"], [aria-haspopup="listbox"]';

  function onkeydown(e: KeyboardEvent) {
    if (e.key !== 'd' && e.key !== 'D') return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    if (e.target instanceof Element && e.target.closest(typing)) return;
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
  aria-keyshortcuts="D"
  onclick={toggleMode}
>
  <SunIcon class="dark:hidden" />
  <MoonIcon class="hidden dark:block" />
</Button>

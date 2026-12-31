// Where letters are typed, or used to jump to an item.
const typing =
  'input, textarea, select, [contenteditable], [role="menu"], [aria-haspopup="listbox"]';

/** Whether a key is pressed on its own, and not to type. */
export function isShortcut(e: KeyboardEvent) {
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return false;
  return !(e.target instanceof Element && e.target.closest(typing));
}

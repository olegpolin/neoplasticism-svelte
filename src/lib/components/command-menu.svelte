<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import { docsNav, examples } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Command from '#lib/components/ui/command/index.js';
  import { isShortcut } from '#lib/shortcut.js';

  let open = $state(false);

  function onkeydown(e: KeyboardEvent) {
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && isShortcut(e))) {
      e.preventDefault();
      open = !open;
    }
  }
</script>

<svelte:window {onkeydown} />

<Button
  variant="outline"
  size="cell"
  class="w-12 flex-none justify-center px-0 font-normal text-muted-foreground focus-visible:outline-ring sm:w-14 xl:flex-1 xl:justify-start xl:px-6"
  title="Search (Ctrl K or /)"
  aria-label="Search docs"
  aria-haspopup="dialog"
  aria-keyshortcuts="Control+K Meta+K /"
  onclick={() => (open = true)}
>
  <SearchIcon />
  <span class="max-xl:hidden">Search docs</span>
</Button>

<Command.Dialog bind:open title="Search docs" description="Find a page and open it.">
  <Command.Input placeholder="Search docs" />
  <div role="status"><Command.Empty>No results found.</Command.Empty></div>
  <Command.List>
    {#each [...docsNav, examples] as group (group.title)}
      <Command.Group heading={group.title}>
        {#each group.items as { title, href, keywords } (href)}
          <Command.LinkItem {href} value={title} {keywords} onSelect={() => (open = false)}>
            {title}
          </Command.LinkItem>
        {/each}
      </Command.Group>
    {/each}
  </Command.List>
</Command.Dialog>

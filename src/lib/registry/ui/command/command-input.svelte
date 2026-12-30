<script lang="ts">
  import { Command as CommandPrimitive } from 'bits-ui';
  import SearchIcon from '@lucide/svelte/icons/search';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: CommandPrimitive.InputProps = $props();
</script>

<div
  data-slot="command-input-wrapper"
  class="flex h-10 shrink-0 items-center gap-3 border-b-2 border-input px-3 has-focus-visible:-outline-offset-4 has-focus-visible:outline-2 in-data-[slot=dialog-content]:h-14 in-data-[slot=dialog-content]:px-6"
>
  <SearchIcon class="size-4 shrink-0 text-muted-foreground" />
  <CommandPrimitive.Input
    data-slot="command-input"
    class={cn(
      'size-full bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      className,
    )}
    bind:ref
    bind:value
    {...restProps}
  />
</div>

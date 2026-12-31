<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
  import { cn } from '#lib/utils.js';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Input> = $props();
</script>

<Input
  bind:ref
  data-slot="input-group-control"
  class={cn(
    'h-8 min-h-8 flex-1 border-0 bg-transparent focus-visible:outline-0 disabled:opacity-100',
    className,
  )}
  bind:value
  {...props}
/>

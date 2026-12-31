<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import { cn, type WithoutChild } from '#lib/utils.js';
  import TraceIcon from './trace-icon.svelte';
  import type { Collapsible as CollapsiblePrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<CollapsiblePrimitive.TriggerProps> = $props();
</script>

<Collapsible.Trigger
  bind:ref
  data-slot="trace-collapsible-trigger"
  class={cn(
    'group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-2 text-start text-foreground focus-visible:outline-2 focus-visible:outline-offset-2',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
  <TraceIcon>
    <PlusIcon class="group-aria-expanded/trace-collapsible-trigger:hidden" />
    <MinusIcon class="hidden group-aria-expanded/trace-collapsible-trigger:block" />
  </TraceIcon>
</Collapsible.Trigger>

<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { cn, type WithoutChild } from '#lib/utils.js';
  import type { Collapsible as CollapsiblePrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<CollapsiblePrimitive.ContentProps> = $props();
</script>

<Collapsible.Content
  bind:ref
  data-slot="trace-collapsible-content"
  class="min-w-0 overflow-hidden duration-150 [--bits-accordion-content-height:var(--bits-collapsible-content-height)] data-open:animate-accordion-down data-closed:animate-accordion-up"
  {...restProps}
>
  <div
    data-slot="trace-collapsible-content-inner"
    class={cn(
      'min-w-0 pt-3 pe-1 pb-1 ps-8.5 text-sm wrap-break-word text-muted-foreground',
      className,
    )}
  >
    {@render children?.()}
  </div>
</Collapsible.Content>

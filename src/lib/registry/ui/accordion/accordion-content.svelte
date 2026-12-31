<script lang="ts">
  import { Accordion as AccordionPrimitive } from 'bits-ui';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<AccordionPrimitive.ContentProps> = $props();
</script>

<AccordionPrimitive.Content
  bind:ref
  data-slot="accordion-content"
  class="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
  {...restProps}
>
  <div
    class={cn(
      'border-t-3 p-6 [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4',
      className,
    )}
  >
    {@render children?.()}
  </div>
</AccordionPrimitive.Content>

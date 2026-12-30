<script lang="ts">
  import { Accordion as AccordionPrimitive } from 'bits-ui';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    level = 3,
    children,
    ...restProps
  }: WithoutChild<AccordionPrimitive.TriggerProps> & {
    level?: AccordionPrimitive.HeaderProps['level'];
  } = $props();
</script>

<AccordionPrimitive.Header {level} class="flex">
  <AccordionPrimitive.Trigger
    data-slot="accordion-trigger"
    bind:ref
    class={cn(
      'group/accordion-trigger flex min-w-0 flex-1 items-center justify-between gap-6 bg-card py-4 ps-6 text-left text-sm font-medium transition-colors duration-150 hover:bg-muted active:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-6 disabled:pointer-events-none disabled:bg-secondary disabled:text-muted-foreground',
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
    <PlusIcon
      data-slot="accordion-trigger-icon"
      class="pointer-events-none -my-4 h-auto w-14.75 shrink-0 self-stretch border-s-3 px-5 group-aria-expanded/accordion-trigger:hidden"
    />
    <MinusIcon
      data-slot="accordion-trigger-icon"
      class="pointer-events-none -my-4 h-auto w-14.75 shrink-0 self-stretch border-s-3 px-5 hidden bg-accent text-accent-foreground group-aria-expanded/accordion-trigger:block"
    />
  </AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>

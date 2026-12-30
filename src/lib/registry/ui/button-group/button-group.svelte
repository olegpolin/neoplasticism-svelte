<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const buttonGroupVariants = tv({
    base: "group/button-group isolate flex w-fit items-stretch *:focus-visible:z-10 *:has-focus-visible:z-10 *:disabled:-z-1 *:aria-invalid:z-1 has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    variants: {
      orientation: {
        // Neighbors overlap by one line, so they share it.
        horizontal: '[&>*:not(:first-child,[data-slot=button-group])]:-ms-0.5',
        vertical: 'flex-col [&>*:not(:first-child,[data-slot=button-group])]:-mt-0.5',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  });

  export type ButtonGroupOrientation = VariantProps<typeof buttonGroupVariants>['orientation'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    orientation = 'horizontal',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    orientation?: ButtonGroupOrientation;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="button-group"
  data-orientation={orientation}
  class={cn(buttonGroupVariants({ orientation }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

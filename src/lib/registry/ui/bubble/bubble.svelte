<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const bubbleVariants = tv({
    base: 'group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full',
    variants: {
      variant: {
        default:
          '*:data-[slot=bubble-content]:tone-primary [&>[data-slot=bubble-content]:is(button,a)]:hover:brightness-90 dark:[&>[data-slot=bubble-content]:is(button,a)]:hover:brightness-115',
        secondary:
          '*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground [&>[data-slot=bubble-content]:is(button,a)]:hover:brightness-95 dark:[&>[data-slot=bubble-content]:is(button,a)]:hover:brightness-120',
        muted:
          '*:data-[slot=bubble-content]:bg-muted [&>[data-slot=bubble-content]:is(button,a)]:hover:bg-secondary',
        tinted:
          '*:data-[slot=bubble-content]:border-primary-ink *:data-[slot=bubble-content]:bg-card *:data-[slot=bubble-content]:text-primary-ink [&>[data-slot=bubble-content]:is(button,a)]:hover:bg-muted',
        outline:
          '*:data-[slot=bubble-content]:border-input *:data-[slot=bubble-content]:bg-card [&>[data-slot=bubble-content]:is(button,a)]:hover:bg-muted',
        ghost:
          '*:data-[slot=bubble-content]:border-0 *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a)]:hover:bg-muted',
        destructive:
          '*:data-[slot=bubble-content]:tone-destructive [&>[data-slot=bubble-content]:is(button,a)]:hover:brightness-90 dark:[&>[data-slot=bubble-content]:is(button,a)]:hover:brightness-115',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type BubbleVariant = VariantProps<typeof bubbleVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    align = 'start',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: BubbleVariant;
    align?: 'start' | 'end';
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="bubble"
  data-variant={variant}
  data-align={align}
  class={cn(bubbleVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

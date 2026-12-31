<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const bubbleReactionsVariants = tv({
    base: 'relative flex w-fit shrink-0 border-2 border-input bg-card text-sm text-card-foreground *:flex *:h-7 *:min-w-7 *:items-center *:justify-center *:border-0 *:border-input *:px-1.5 *:not-first:border-s-2',
    variants: {
      side: {
        top: 'order-first -mb-0.5',
        bottom: '-mt-0.5',
      },
      align: {
        start: 'self-start',
        end: 'self-end',
      },
    },
    defaultVariants: {
      side: 'bottom',
      align: 'end',
    },
  });

  export type BubbleReactionsSide = VariantProps<typeof bubbleReactionsVariants>['side'];
  export type BubbleReactionsAlign = VariantProps<typeof bubbleReactionsVariants>['align'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    side = 'bottom',
    align = 'end',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    side?: BubbleReactionsSide;
    align?: BubbleReactionsAlign;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="bubble-reactions"
  data-align={align}
  data-side={side}
  class={cn(bubbleReactionsVariants({ side, align }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

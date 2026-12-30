<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const codeBlockVariants = tv({
    base: 'group/code-block relative flex w-full min-w-0 flex-col divide-y-3 divide-border border-3 bg-card text-card-foreground has-[>[data-slot=code-block-content]:focus-visible]:outline-2 has-[>[data-slot=code-block-content]:focus-visible]:outline-offset-2 [--code-spacing:--spacing(6)] data-[size=sm]:[--code-spacing:--spacing(4)]',
    variants: {
      variant: {
        default: '',
        destructive: 'text-destructive-ink',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type CodeBlockVariant = VariantProps<typeof codeBlockVariants>['variant'];
  export type CodeBlockSize = 'default' | 'sm';
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    size = 'default',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: CodeBlockVariant;
    size?: CodeBlockSize;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="code-block"
  data-variant={variant}
  data-size={size}
  class={cn(codeBlockVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

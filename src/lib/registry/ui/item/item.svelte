<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const itemVariants = tv({
    base: 'group/item flex w-full flex-wrap items-center text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-6',
    variants: {
      variant: {
        default: '[a]:hover:bg-current/10 [a]:active:bg-current/20',
        outline: 'border-3 bg-card text-card-foreground [a]:hover:bg-muted [a]:active:bg-secondary',
        muted:
          'bg-secondary text-secondary-foreground [a]:hover:brightness-95 dark:[a]:hover:brightness-120',
      },
      size: {
        default: 'gap-4 px-6 py-4',
        sm: 'gap-3 px-4 py-3',
        xs: 'gap-2 px-3 py-2 in-data-[slot=dropdown-menu-content]:p-0 in-data-[slot=menu-content]:p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  });

  export type ItemSize = VariantProps<typeof itemVariants>['size'];
  export type ItemVariant = VariantProps<typeof itemVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    child,
    variant,
    size,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
    variant?: ItemVariant;
    size?: ItemSize;
  } = $props();

  const mergedProps = $derived({
    class: cn(itemVariants({ variant, size }), className),
    'data-slot': 'item',
    'data-variant': variant,
    'data-size': size,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <div bind:this={ref} {...mergedProps}>
    {@render mergedProps.children?.()}
  </div>
{/if}

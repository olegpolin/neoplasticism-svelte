<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const markerVariants = tv({
    base: "group/marker relative flex min-h-4 w-full items-center gap-2 text-start text-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 [a,button]:w-fit [a,button]:transition-colors [a,button]:duration-150 [a,button]:hover:text-foreground [a]:underline [a]:underline-offset-4 [&_svg:not([class*='size-'])]:size-4",
    variants: {
      variant: {
        default: '',
        separator:
          'before:me-1 before:h-0.5 before:min-w-0 before:flex-1 before:bg-input after:ms-1 after:h-0.5 after:min-w-0 after:flex-1 after:bg-input',
        border: 'border-b border-foreground/15 pb-3',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type MarkerVariant = VariantProps<typeof markerVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    child,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: MarkerVariant;
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const mergedProps = $derived({
    class: cn(markerVariants({ variant }), className),
    'data-slot': 'marker',
    'data-variant': variant,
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

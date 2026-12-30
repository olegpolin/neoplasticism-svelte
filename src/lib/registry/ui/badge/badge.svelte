<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const badgeVariants = tv({
    base: 'group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border-2 border-transparent px-1.5 text-xs font-medium whitespace-nowrap transition-[background-color,color,filter] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:border-destructive-ink [&>svg]:pointer-events-none [&>svg]:size-3!',
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground [a]:hover:brightness-90 dark:[a]:hover:brightness-115',
        secondary:
          'bg-secondary text-secondary-foreground [a]:hover:brightness-95 dark:[a]:hover:brightness-120',
        accent: 'bg-accent text-accent-foreground [a]:hover:brightness-95',
        destructive: 'bg-destructive text-destructive-foreground [a]:hover:brightness-90',
        outline: 'border-input bg-card text-foreground [a]:hover:bg-muted',
        ghost: '[a]:hover:bg-current/10',
        link: 'text-primary-ink underline decoration-2 underline-offset-4 [a]:hover:text-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAnchorAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    href,
    class: className,
    variant = 'default',
    children,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    variant?: BadgeVariant;
  } = $props();
</script>

<svelte:element
  this={href ? 'a' : 'span'}
  bind:this={ref}
  data-slot="badge"
  {href}
  class={cn(badgeVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</svelte:element>

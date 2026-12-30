<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

  export const buttonVariants = tv({
    base: "group/button inline-flex shrink-0 items-center justify-center border-2 border-transparent text-sm font-medium whitespace-nowrap transition-[background-color,color,filter] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:border-transparent disabled:bg-secondary disabled:text-foreground/60 aria-disabled:pointer-events-none aria-disabled:border-transparent aria-disabled:bg-secondary aria-disabled:text-foreground/60 aria-invalid:border-destructive-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:brightness-90 active:brightness-80 dark:hover:brightness-115 dark:active:brightness-130',
        outline:
          'border-input bg-card text-foreground hover:bg-muted active:bg-secondary aria-expanded:bg-muted',
        secondary:
          'bg-secondary text-secondary-foreground hover:brightness-95 active:brightness-90 dark:hover:brightness-120 dark:active:brightness-140',
        ghost: 'hover:bg-current/10 active:bg-current/20 aria-expanded:bg-current/10',
        destructive:
          'bg-destructive text-destructive-foreground hover:brightness-90 active:brightness-80',
        link: 'text-primary-ink underline decoration-2 underline-offset-4 hover:text-foreground in-[[class*=tone-]]:text-inherit!',
      },
      size: {
        default:
          'h-9 gap-2 px-3.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
        xs: "h-6 gap-1 px-1.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-10 gap-2 px-4.5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4',
        // Fills a cell of a card, dialog or sheet.
        cell: 'min-h-14 flex-1 justify-between gap-2 border-0 px-6 text-left focus-visible:-outline-offset-6 focus-visible:outline-current',
        icon: 'size-9',
        'icon-xs': "size-6 [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  });

  export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
  export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

  export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
    WithElementRef<HTMLAnchorAttributes> & {
      variant?: ButtonVariant;
      size?: ButtonSize;
    };
</script>

<script lang="ts">
  let {
    class: className,
    variant = 'default',
    size = 'default',
    ref = $bindable(null),
    href = undefined,
    type = 'button',
    disabled,
    children,
    ...restProps
  }: ButtonProps = $props();
</script>

{#if href}
  <a
    bind:this={ref}
    data-slot="button"
    data-size={size}
    class={cn(buttonVariants({ variant, size }), className)}
    href={disabled ? undefined : href}
    aria-disabled={disabled}
    role={disabled ? 'link' : undefined}
    tabindex={disabled ? -1 : undefined}
    {...restProps}
  >
    {@render children?.()}
  </a>
{:else}
  <button
    bind:this={ref}
    data-slot="button"
    data-size={size}
    class={cn(buttonVariants({ variant, size }), className)}
    {type}
    {disabled}
    {...restProps}
  >
    {@render children?.()}
  </button>
{/if}

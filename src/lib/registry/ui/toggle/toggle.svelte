<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const toggleVariants = tv({
    base: "group/toggle inline-flex items-center justify-center gap-2 border-2 border-transparent text-sm font-medium whitespace-nowrap transition-[background-color,color,filter] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 not-has-[>svg]:px-3 aria-invalid:border-destructive-ink data-[state=on]:bg-accent data-[state=on]:text-accent-foreground data-[state=on]:hover:brightness-95 in-[.tone-accent]:data-[state=on]:border-current [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    variants: {
      variant: {
        default: 'hover:bg-current/10 active:bg-current/20',
        outline: 'border-input bg-card text-foreground hover:bg-muted active:bg-secondary',
      },
      size: {
        default: 'h-9 min-w-9 px-2',
        sm: "h-8 min-w-8 px-1.75 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-10 min-w-10 px-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  });

  export type ToggleVariant = VariantProps<typeof toggleVariants>['variant'];
  export type ToggleSize = VariantProps<typeof toggleVariants>['size'];
  export type ToggleVariants = VariantProps<typeof toggleVariants>;
</script>

<script lang="ts">
  import { Toggle as TogglePrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    pressed = $bindable(false),
    class: className,
    size = 'default',
    variant = 'default',
    ...restProps
  }: TogglePrimitive.RootProps & {
    variant?: ToggleVariant;
    size?: ToggleSize;
  } = $props();
</script>

<TogglePrimitive.Root
  bind:ref
  bind:pressed
  data-slot="toggle"
  class={cn(toggleVariants({ variant, size }), className)}
  {...restProps}
/>

<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const alertVariants = tv({
    base: 'group/alert relative grid w-full gap-x-6 border-3 bg-card px-6 py-5 text-start text-sm text-card-foreground has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:ps-0 sm:has-data-[slot=alert-action]:grid-cols-[1fr_auto] sm:has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto] *:[svg]:row-span-3 *:[svg]:-my-5 *:[svg]:h-[calc(100%+--spacing(10))] *:[svg]:w-14.75 *:[svg]:border-e-3 *:[svg]:px-4.5',
    variants: {
      variant: {
        default: '*:[svg]:bg-primary *:[svg]:text-primary-foreground',
        destructive:
          '*:data-[slot=alert-title]:text-destructive-ink *:[svg]:bg-destructive *:[svg]:text-destructive-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type AlertVariant = VariantProps<typeof alertVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: AlertVariant;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="alert"
  role="alert"
  class={cn(alertVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

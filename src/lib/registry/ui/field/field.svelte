<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const fieldVariants = tv({
    base: 'group/field flex w-full data-[invalid=true]:text-destructive-ink',
    variants: {
      orientation: {
        vertical: 'flex-col gap-1 *:w-full [&>.sr-only]:w-auto',
        horizontal:
          'flex-row items-center gap-3 *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],&>[role=switch]]:mt-0.5 has-[>[data-slot=field-content]]:[&>[role=radio]]:mt-1',
        responsive:
          'flex-col gap-1 *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-3 @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],&>[role=switch]]:mt-0.5 @md/field-group:has-[>[data-slot=field-content]]:[&>[role=radio]]:mt-1 [&>.sr-only]:w-auto',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  });

  export type FieldOrientation = VariantProps<typeof fieldVariants>['orientation'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    orientation = 'vertical',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    orientation?: FieldOrientation;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="field"
  data-orientation={orientation}
  class={cn(fieldVariants({ orientation }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

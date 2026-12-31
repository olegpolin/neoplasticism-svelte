<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';
  export const inputGroupAddonVariants = tv({
    base: "flex cursor-text items-center justify-center gap-2 text-sm text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>svg:not([class*='size-'])]:size-4",
    variants: {
      align: {
        'inline-start': 'order-first pl-2.5 has-[>button]:pl-1 has-[>button[data-size$=sm]]:pl-0',
        'inline-end': 'order-last pr-2.5 has-[>button]:pr-1 has-[>button[data-size$=sm]]:pr-0',
        'block-start':
          'order-first min-h-8 w-full justify-start border-b-2 border-inherit pl-2.5 has-[>button]:pr-1 has-[>button[data-size$=sm]]:pr-0',
        'block-end':
          'order-last min-h-8 w-full justify-start border-t-2 border-inherit pl-2.5 has-[>button]:pr-1 has-[>button[data-size$=sm]]:pr-0',
      },
    },
    defaultVariants: {
      align: 'inline-start',
    },
  });

  export type InputGroupAddonAlign = VariantProps<typeof inputGroupAddonVariants>['align'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    align = 'inline-start',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    align?: InputGroupAddonAlign;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="input-group-addon"
  data-align={align}
  class={cn(inputGroupAddonVariants({ align }), className)}
  onclick={(e) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    e.currentTarget.parentElement?.querySelector('input')?.focus();
  }}
  {...restProps}
>
  {@render children?.()}
</div>

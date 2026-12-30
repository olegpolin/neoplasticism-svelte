<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const tabsListVariants = tv({
    base: 'group/tabs-list inline-flex self-start group-data-vertical/tabs:flex-col',
    variants: {
      variant: {
        // Directly in a card, the tabs become cells of that card.
        default:
          'gap-0.5 border-2 border-input bg-input *:min-h-8 *:px-4 group-data-vertical/tabs:*:px-6 [[data-slot=card]>*>&]:gap-0.75 [[data-slot=card]>*>&]:self-stretch [[data-slot=card]>*>&]:border-0 [[data-slot=card]>*>&]:bg-border [[data-slot=card]>*>&]:*:min-h-14',
        line: 'gap-6 *:h-9 *:border-transparent group-data-horizontal/tabs:*:border-b-3 group-data-vertical/tabs:gap-1 group-data-vertical/tabs:*:border-e-3 group-data-vertical/tabs:*:pe-4',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type TabsListVariant = VariantProps<typeof tabsListVariants>['variant'];
</script>

<script lang="ts">
  import { Tabs as TabsPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    variant = 'default',
    class: className,
    ...restProps
  }: TabsPrimitive.ListProps & {
    variant?: TabsListVariant;
  } = $props();
</script>

<TabsPrimitive.List
  bind:ref
  data-slot="tabs-list"
  data-variant={variant}
  class={cn(tabsListVariants({ variant }), className)}
  {...restProps}
/>

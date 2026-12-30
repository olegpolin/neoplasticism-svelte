<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const attachmentMediaVariants = tv({
    base: "relative flex w-14 shrink-0 items-center justify-center self-stretch overflow-hidden border-e-2 border-input bg-muted text-foreground group-data-[orientation=vertical]/attachment:aspect-square group-data-[orientation=vertical]/attachment:w-full group-data-[orientation=vertical]/attachment:border-e-0 group-data-[orientation=vertical]/attachment:not-last:border-b-2 group-data-[size=sm]/attachment:w-11 group-data-[size=xs]/attachment:w-7 group-data-[state=error]/attachment:tone-destructive group-data-[state=idle]/attachment:bg-card group-data-[state=processing]/attachment:tone-accent group-data-[state=uploading]/attachment:tone-accent [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6",
    variants: {
      variant: {
        icon: '',
        image: '*:[img]:size-full *:[img]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'icon',
    },
  });

  export type AttachmentMediaVariant = VariantProps<typeof attachmentMediaVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'icon',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: AttachmentMediaVariant;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="attachment-media"
  data-variant={variant}
  class={cn(attachmentMediaVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

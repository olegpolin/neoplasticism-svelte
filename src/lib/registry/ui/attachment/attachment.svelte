<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const attachmentVariants = tv({
    base: 'group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 border-2 border-input bg-card text-card-foreground transition-colors duration-150 has-[>a,>button]:hover:bg-muted',
    variants: {
      size: {
        default: 'text-sm',
        sm: 'text-xs',
        xs: 'text-xs',
      },
      orientation: {
        horizontal: 'min-w-40',
        vertical: 'box-content w-24 flex-col has-data-[slot=attachment-content]:w-36',
      },
    },
  });

  export type AttachmentSize = VariantProps<typeof attachmentVariants>['size'];
  export type AttachmentOrientation = VariantProps<typeof attachmentVariants>['orientation'];
  export type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    state = 'done',
    size = 'default',
    orientation = 'horizontal',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    state?: AttachmentState;
    size?: AttachmentSize;
    orientation?: AttachmentOrientation;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="attachment"
  data-state={state}
  data-size={size}
  data-orientation={orientation}
  class={cn(attachmentVariants({ size, orientation }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

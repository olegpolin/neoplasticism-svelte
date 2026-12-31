<script lang="ts">
  import { Dialog as DialogPrimitive } from 'bits-ui';
  import { Button } from '#lib/components/ui/button/index.js';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    showCloseButton = false,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    showCloseButton?: boolean;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="dialog-footer"
  class={cn(
    '-mx-6 -mb-6 flex flex-col-reverse gap-0.75 overflow-clip border-t-3 border-input *:h-14 *:border-0 *:px-6 *:ring-3 *:ring-input *:focus-visible:-outline-offset-6 *:focus-visible:outline-current sm:flex-row sm:*:flex-1 [[data-slot=dialog-header]+&]:-mt-6 [[data-slot=dialog-header]+&]:border-t-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
  {#if showCloseButton}
    <DialogPrimitive.Close>
      {#snippet child({ props })}
        <Button variant="outline" {...props}>Close</Button>
      {/snippet}
    </DialogPrimitive.Close>
  {/if}
</div>

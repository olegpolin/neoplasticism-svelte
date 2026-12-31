<script lang="ts">
  import * as ResizablePrimitive from 'paneforge';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    withHandle = false,
    ...restProps
  }: WithoutChildrenOrChild<ResizablePrimitive.PaneResizerProps> & {
    withHandle?: boolean;
  } = $props();
</script>

<ResizablePrimitive.PaneResizer
  bind:ref
  data-slot="resizable-handle"
  class={cn(
    'relative z-10 flex w-0.75 items-center justify-center bg-border transition-colors duration-150 after:absolute after:inset-y-0 after:left-1/2 after:w-2 pointer-coarse:after:w-6 after:-translate-x-1/2 hover:bg-primary focus-visible:bg-ring focus-visible:outline-2 data-[active=pointer]:bg-primary data-[direction=vertical]:h-0.75 data-[direction=vertical]:w-full data-[direction=vertical]:after:inset-x-0 data-[direction=vertical]:after:inset-y-auto data-[direction=vertical]:after:h-2 pointer-coarse:data-[direction=vertical]:after:h-6 data-[direction=vertical]:after:w-full data-[direction=vertical]:after:translate-x-0',
    className,
  )}
  {...restProps}
>
  {#if withHandle}
    <div class="size-3.75 shrink-0 bg-inherit"></div>
  {/if}
</ResizablePrimitive.PaneResizer>

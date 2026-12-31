<script lang="ts" module>
  export type TraceLineStatus = 'running' | 'error' | 'pending';
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    status,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> & {
    status?: TraceLineStatus;
  } = $props();
</script>

<span
  bind:this={ref}
  data-slot="trace-line"
  data-status={status}
  class={cn(
    'flex w-fit max-w-full min-w-0 items-center gap-2.5 text-sm text-foreground data-[status=error]:text-destructive-ink data-[status=pending]:text-muted-foreground in-[a:hover,button:hover]:*:data-[slot=trace-title]:underline',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>

<script lang="ts">
  import { cn } from '#lib/utils.js';
  import type { SVGAttributes } from 'svelte/elements';

  let {
    class: className,
    role = 'status',
    'aria-label': ariaLabel = 'Loading',
    ...restProps
  }: SVGAttributes<SVGSVGElement> = $props();
</script>

<!-- A square whose highlighted corner steps clockwise. -->
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 16 16"
  {role}
  aria-label={ariaLabel}
  class={cn('size-4 animate-[spin_1s_steps(4)_infinite] motion-reduce:animate-pulse', className)}
  {...restProps}
>
  <path d="M1 1h14v14H1z" fill="none" stroke="currentColor" stroke-width="2" opacity="0.25" />
  <path d="M8 1h7v7" fill="none" stroke="currentColor" stroke-width="2" />
</svg>

<script lang="ts">
  import { Avatar as AvatarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AvatarPrimitive.FallbackProps = $props();
</script>

<AvatarPrimitive.Fallback
  bind:ref
  data-slot="avatar-fallback"
  class={cn(
    'flex size-full items-center justify-center bg-secondary text-xs font-medium text-secondary-foreground group-data-[size=sm]/avatar:text-[0.6875rem]',
    className,
  )}
  {...restProps}
/>

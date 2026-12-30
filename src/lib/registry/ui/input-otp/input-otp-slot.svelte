<script lang="ts">
  import { PinInput as InputOTPPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    cell,
    class: className,
    ...restProps
  }: InputOTPPrimitive.CellProps = $props();
</script>

<InputOTPPrimitive.Cell
  {cell}
  bind:ref
  data-slot="input-otp-slot"
  class={cn(
    'relative -ml-0.5 flex size-9 items-center justify-center border-2 border-input bg-card text-sm transition-colors duration-150 first:ml-0 aria-invalid:border-destructive-ink data-[active=true]:tone-accent',
    className,
  )}
  {...restProps}
>
  {#snippet child({ props })}
    <div {...props} data-active={cell.isActive}>
      {cell.char}
      {#if cell.hasFakeCaret}
        <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div class="h-4 w-0.5 animate-caret-blink bg-current duration-1000"></div>
        </div>
      {/if}
    </div>
  {/snippet}
</InputOTPPrimitive.Cell>

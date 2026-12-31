<script lang="ts">
  import { Switch as SwitchPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    checked = $bindable(false),
    size = 'default',
    ...restProps
  }: WithoutChildrenOrChild<SwitchPrimitive.RootProps> & {
    size?: 'sm' | 'default';
  } = $props();
</script>

<SwitchPrimitive.Root
  bind:ref
  bind:checked
  data-slot="switch"
  data-size={size}
  class={cn(
    'group/switch peer relative inline-flex shrink-0 items-center border-2 border-input bg-card p-0.5 transition-colors duration-150 group-has-[:focus-visible]/field-label:outline-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:border-destructive-ink aria-invalid:data-checked:bg-destructive-ink data-checked:border-primary-ink data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-5 data-[size=default]:w-10 data-[size=sm]:h-4 data-[size=sm]:w-8',
    className,
  )}
  {...restProps}
>
  <SwitchPrimitive.Thumb
    data-slot="switch-thumb"
    class="pointer-events-none block h-full w-1/2 bg-input transition-[translate,background-color] duration-150 group-aria-invalid/switch:bg-destructive-ink group-aria-invalid/switch:data-checked:bg-card data-checked:translate-x-full data-checked:bg-primary-foreground rtl:data-checked:-translate-x-full"
  />
</SwitchPrimitive.Root>

<script lang="ts">
  import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: RadioGroupPrimitive.RootProps = $props();
</script>

<RadioGroupPrimitive.Root
  bind:ref
  bind:value
  data-slot="radio-group"
  class={cn(
    'grid w-full gap-3 has-[>[data-slot=field-label]]:gap-0 has-[>[data-slot=field-label]]:ps-0.5 has-[>[data-slot=field-label]]:pt-0.5 *:data-[slot=field-label]:-ms-0.5 *:data-[slot=field-label]:-mt-0.5',
    className,
  )}
  {...restProps}
/>

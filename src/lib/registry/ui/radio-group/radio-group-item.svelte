<script lang="ts">
  import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> = $props();
</script>

<RadioGroupPrimitive.Item
  bind:ref
  data-slot="radio-group-item"
  class={cn(
    'group/radio-group-item peer relative mx-0.5 flex size-4 shrink-0 rotate-45 items-center justify-center border-2 border-input bg-card transition-colors duration-150 group-has-[:focus-visible]/field-label:outline-0 after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive-ink data-checked:border-primary-ink',
    className,
  )}
  {...restProps}
>
  {#snippet children({ checked })}
    {#if checked}
      <span
        data-slot="radio-group-indicator"
        class="size-2 bg-primary-ink group-aria-invalid/radio-group-item:bg-destructive-ink"
      ></span>
    {/if}
  {/snippet}
</RadioGroupPrimitive.Item>

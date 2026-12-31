<script lang="ts">
  import { Checkbox as CheckboxPrimitive } from 'bits-ui';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import CheckIcon from '@lucide/svelte/icons/check';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<CheckboxPrimitive.RootProps> = $props();
</script>

<CheckboxPrimitive.Root
  bind:ref
  data-slot="checkbox"
  class={cn(
    'peer relative flex size-5 shrink-0 items-center justify-center border-2 border-input bg-card transition-colors duration-150 group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:outline-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive-ink aria-invalid:text-card aria-invalid:not-data-unchecked:bg-destructive-ink not-data-unchecked:border-primary-ink not-data-unchecked:bg-primary not-data-unchecked:text-primary-foreground',
    className,
  )}
  bind:checked
  bind:indeterminate
  {...restProps}
>
  {#snippet children({ checked, indeterminate })}
    <div
      data-slot="checkbox-indicator"
      class="grid place-content-center text-current [&>svg]:size-4 [&>svg]:stroke-3"
    >
      {#if indeterminate}
        <MinusIcon />
      {:else if checked}
        <CheckIcon />
      {/if}
    </div>
  {/snippet}
</CheckboxPrimitive.Root>

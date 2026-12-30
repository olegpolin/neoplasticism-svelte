<script lang="ts">
  import { Slider as SliderPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    orientation = 'horizontal',
    class: className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    ...restProps
  }: WithoutChildrenOrChild<SliderPrimitive.RootProps> = $props();
</script>

<!--
Discriminated Unions + Destructing (required for bindable) do not
get along, so we shut typescript up by casting `value` to `never`.
-->
<SliderPrimitive.Root
  bind:ref
  bind:value={value as never}
  data-slot="slider"
  {orientation}
  class={cn(
    'relative flex touch-none items-center select-none data-disabled:opacity-50 data-horizontal:h-5 data-horizontal:w-full data-vertical:h-full data-vertical:min-h-40 data-vertical:w-5 data-vertical:flex-col',
    className,
  )}
  {...restProps}
>
  {#snippet children({ thumbItems })}
    <span
      data-slot="slider-track"
      data-orientation={orientation}
      class="relative grow bg-input data-horizontal:h-0.5 data-vertical:w-0.5"
    >
      <SliderPrimitive.Range
        data-slot="slider-range"
        class="bg-primary-ink data-horizontal:-top-0.5 data-horizontal:h-1.5 data-vertical:-left-0.5 data-vertical:w-1.5"
      />
    </span>
    {#each thumbItems as thumb (thumb.index)}
      <SliderPrimitive.Thumb
        data-slot="slider-thumb"
        index={thumb.index}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        class="block shrink-0 bg-foreground transition-colors duration-150 after:absolute after:-inset-2 hover:bg-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:pointer-events-none data-horizontal:h-5 data-horizontal:w-3 data-vertical:h-3 data-vertical:w-5"
      />
    {/each}
  {/snippet}
</SliderPrimitive.Root>

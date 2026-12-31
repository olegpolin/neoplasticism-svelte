<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import {
    buttonVariants,
    type ButtonSize,
    type ButtonVariant,
  } from '#lib/components/ui/button/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    size = 'cell',
    variant = 'default',
    ...restProps
  }: QuestionnairePrimitive.NextProps & {
    size?: ButtonSize;
    variant?: ButtonVariant;
  } = $props();
</script>

<QuestionnairePrimitive.Next
  bind:ref
  data-slot="questionnaire-next"
  data-size={size}
  data-variant={variant}
  class={cn(buttonVariants({ size, variant }), className)}
  {...restProps}
/>

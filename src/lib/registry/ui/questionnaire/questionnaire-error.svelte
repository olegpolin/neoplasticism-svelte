<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.ErrorProps = $props();
</script>

<QuestionnairePrimitive.Error
  bind:ref
  data-slot="questionnaire-error"
  class={cn('border-t-3 px-6 py-4 text-sm font-medium tone-destructive', className)}
  {...restProps}
/>

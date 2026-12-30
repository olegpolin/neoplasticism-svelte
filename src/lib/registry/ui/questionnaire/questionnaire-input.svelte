<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.InputProps = $props();
</script>

<!-- The input only has a name while its text is the chosen answer. -->
<div
  data-slot="questionnaire-input-wrapper"
  class="w-full min-w-0 in-data-[slot=questionnaire-choices]:border-t-0 border-t-3"
>
  <QuestionnairePrimitive.Input
    bind:ref
    data-slot="questionnaire-input"
    class={cn(
      'h-14 w-full min-w-0 bg-transparent px-6 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-6 disabled:cursor-not-allowed disabled:opacity-50 data-filled:[&[name]]:tone-accent md:text-sm',
      className,
    )}
    {...restProps}
  />
</div>

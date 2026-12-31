<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import CheckIcon from '@lucide/svelte/icons/check';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...restProps
  }: QuestionnairePrimitive.ChoiceProps = $props();
</script>

<QuestionnairePrimitive.Choice
  bind:ref
  data-slot="questionnaire-choice"
  class={cn(
    'group/questionnaire-choice relative flex min-h-14 cursor-pointer items-start gap-3 px-6 py-4 text-start text-sm transition-colors duration-150 select-none has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:-outline-offset-6 data-unchecked:hover:bg-muted data-checked:tone-accent data-disabled:pointer-events-none data-disabled:*:not-[input]:opacity-50',
    className,
  )}
  {...restProps}
>
  <QuestionnairePrimitive.ChoiceInput
    data-slot="questionnaire-choice-input"
    class="absolute inset-0 z-10 size-full cursor-pointer appearance-none opacity-0"
  />
  <span
    aria-hidden="true"
    data-slot="questionnaire-choice-indicator"
    class="pointer-events-none mx-0.5 my-1 flex size-4 shrink-0 items-center justify-center border-2 border-input group-data-checked/questionnaire-choice:border-current group-data-invalid/questionnaire-choice:border-destructive-ink group-data-[type=checkbox]/questionnaire-choice:mx-0 group-data-[type=checkbox]/questionnaire-choice:my-0.5 group-data-[type=checkbox]/questionnaire-choice:size-5 group-data-[type=radio]/questionnaire-choice:rotate-45"
  >
    <span
      data-slot="questionnaire-choice-indicator-dot"
      class="hidden size-2 bg-current group-data-checked/questionnaire-choice:block group-data-[type=checkbox]/questionnaire-choice:hidden"
    ></span>
    <CheckIcon
      data-slot="questionnaire-choice-indicator-check"
      class="hidden size-4 stroke-3 group-data-checked/questionnaire-choice:block group-data-[type=radio]/questionnaire-choice:hidden"
    />
  </span>
  <QuestionnairePrimitive.ChoiceLabel
    data-slot="questionnaire-choice-label"
    class="flex min-w-0 flex-1 flex-col"
  >
    {@render children?.()}
  </QuestionnairePrimitive.ChoiceLabel>
  <QuestionnairePrimitive.ChoiceShortcut
    data-slot="questionnaire-choice-shortcut"
    class="pointer-events-none hidden size-6 shrink-0 items-center justify-center bg-secondary text-xs font-medium text-secondary-foreground group-data-checked/questionnaire-choice:bg-card group-data-[shortcut]/questionnaire-choice:inline-flex"
  />
</QuestionnairePrimitive.Choice>

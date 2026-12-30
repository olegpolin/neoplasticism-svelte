<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    {
      choices: [{ value: 'timeline' }, { value: 'approvals' }, { value: 'handoffs' }],
      name: 'direction',
      required: true,
    },
    {
      choices: [
        { value: 'progress' },
        { value: 'decisions' },
        { value: 'risks' },
        { value: 'next-step' },
      ],
      name: 'signals',
    },
    {
      choices: [{ value: 'now' }, { value: 'next-cycle' }, { value: 'backlog' }],
      name: 'timing',
      required: true,
    },
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const answers = {
      direction: formData.get('direction'),
      signals: formData.getAll('signals'),
      timing: formData.get('timing'),
    };

    toast('Plan saved', {
      description: `Direction: ${answers.direction ?? 'None'} · Progress signals: ${answers.signals.join(', ') || 'None'} · Timing: ${answers.timing ?? 'None'}`,
    });
  }
</script>

<Questionnaire.Root
  class="max-w-md"
  defaultItem="direction"
  {items}
  shortcuts="letters"
  onSubmit={handleSubmit}
>
  <Questionnaire.Progress />

  <Questionnaire.Item name="direction" required>
    <Questionnaire.Title>What should we build next?</Questionnaire.Title>
    <Questionnaire.Description>
      Choose a direction or describe another task.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="timeline">
        <span class="font-medium">Activity timeline</span>
        <span class="text-muted-foreground">Show what changed and who changed it.</span>
      </Questionnaire.Choice>
      <Questionnaire.Choice value="approvals">
        <span class="font-medium">Approval checkpoints</span>
        <span class="text-muted-foreground">Ask before sensitive or destructive actions.</span>
      </Questionnaire.Choice>
      <Questionnaire.Choice value="handoffs">
        <span class="font-medium">Team handoffs</span>
        <span class="text-muted-foreground">
          Make delegated work and results easier to follow.
        </span>
      </Questionnaire.Choice>
      <Questionnaire.Input aria-label="Another feature" placeholder="Describe another feature…" />
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="signals" multiple>
    <Questionnaire.Title>What should every progress update include?</Questionnaire.Title>
    <Questionnaire.Description>
      Select all that apply, or skip this question.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="progress">Progress</Questionnaire.Choice>
      <Questionnaire.Choice value="decisions">Decisions</Questionnaire.Choice>
      <Questionnaire.Choice value="risks">Risks</Questionnaire.Choice>
      <Questionnaire.Choice value="next-step">Next step</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="timing" required>
    <Questionnaire.Title>When should work begin?</Questionnaire.Title>
    <Questionnaire.Description>
      Choose when the team should begin the work.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="now">Start now</Questionnaire.Choice>
      <Questionnaire.Choice value="next-cycle">Next development cycle</Questionnaire.Choice>
      <Questionnaire.Choice value="backlog">Add it to the backlog</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Actions>
    <Questionnaire.Previous />
    <Questionnaire.Skip />
    <Questionnaire.Next>Next</Questionnaire.Next>
    <Questionnaire.Submit>Save plan</Questionnaire.Submit>
  </Questionnaire.Actions>
</Questionnaire.Root>

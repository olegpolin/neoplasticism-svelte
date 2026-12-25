---
title: Questionnaire
description: A multi-step questionnaire with single-choice, multiple-choice, freeform, and skippable questions.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
  import { Toaster } from '#lib/components/ui/sonner/index.js';
</script>

<Toaster />

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    {
      choices: [{ value: 'timeline' }, { value: 'approvals' }, { value: 'handoffs' }],
      name: 'direction',
      required: true
    },
    {
      choices: [
        { value: 'progress' },
        { value: 'decisions' },
        { value: 'risks' },
        { value: 'next-step' }
      ],
      name: 'signals'
    },
    {
      choices: [{ value: 'now' }, { value: 'next-cycle' }, { value: 'backlog' }],
      name: 'timing',
      required: true
    }
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const answers = {
      direction: formData.get('direction'),
      signals: formData.getAll('signals'),
      timing: formData.get('timing')
    };

    toast('Plan saved', {
      description: `Direction: ${answers.direction ?? 'None'} · Progress signals: ${answers.signals.join(', ') || 'None'} · Timing: ${answers.timing ?? 'None'}`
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
      <Questionnaire.Input
        aria-label="Another feature"
        placeholder="Describe another feature…"
      />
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
```

## Installation

<InstallCommand name="questionnaire" />

## Usage

```svelte
<script lang="ts">
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  // Passed to the root for progress and actions, then mapped into the parts.
  const items = [
    {
      name: 'direction',
      required: true,
      prompt: 'What should we prototype next?',
      description: 'Choose a direction or write your own.',
      choices: [
        {
          value: 'delegation',
          label: 'Delegation',
          description: 'Show how work moves to a specialist.'
        },
        {
          value: 'questions',
          label: 'Question cards',
          description: 'Show choices while the interface waits.'
        },
        { value: 'both', label: 'Both together' }
      ],
      input: { label: 'Another answer', placeholder: 'Type another answer…' }
    },
    {
      name: 'detail',
      required: false,
      prompt: 'How much detail should it include?',
      description: 'Skip this if you are not sure yet.',
      choices: [
        { value: 'focused', label: 'Focused' },
        { value: 'complete', label: 'Complete flow' }
      ]
    }
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const answers = new FormData(event.currentTarget as HTMLFormElement);
    // answers.get('direction'), answers.getAll(...) for multiple items.
  }
</script>

<Questionnaire.Root {items} onSubmit={handleSubmit}>
  <Questionnaire.Progress />
  {#each items as question (question.name)}
    <Questionnaire.Item name={question.name} required={question.required}>
      <Questionnaire.Title>{question.prompt}</Questionnaire.Title>
      <Questionnaire.Description>{question.description}</Questionnaire.Description>
      <Questionnaire.Choices>
        {#each question.choices as choice (choice.value)}
          <Questionnaire.Choice value={choice.value}>
            <span class="font-medium">{choice.label}</span>
            {#if 'description' in choice}
              <span class="text-muted-foreground">{choice.description}</span>
            {/if}
          </Questionnaire.Choice>
        {/each}
        {#if 'input' in question}
          <Questionnaire.Input
            aria-label={question.input.label}
            placeholder={question.input.placeholder}
          />
        {/if}
      </Questionnaire.Choices>
      <Questionnaire.Error />
    </Questionnaire.Item>
  {/each}
  <Questionnaire.Actions>
    <Questionnaire.Previous />
    <Questionnaire.Skip />
    <Questionnaire.Next />
    <Questionnaire.Submit />
  </Questionnaire.Actions>
</Questionnaire.Root>
```

## Composition

```text
Questionnaire.Root
├── Questionnaire.Progress
├── Questionnaire.Item
│   ├── Questionnaire.Title
│   ├── Questionnaire.Description
│   ├── Questionnaire.Choices
│   │   ├── Questionnaire.Choice
│   │   │   └── Questionnaire.ChoiceDescription
│   │   └── Questionnaire.Input
│   └── Questionnaire.Error
└── Questionnaire.Actions
    ├── Questionnaire.Previous
    ├── Questionnaire.Skip
    ├── Questionnaire.Next
    └── Questionnaire.Submit
```

Questionnaire owns the ordered items, active item, answer state, validation,
progress, and navigation. The containing page, card, dialog, or drawer owns
close and cancellation behavior, persistence, transport, and branching.

## Server Rendering

Pass `items` to server-render the active item, progress, actions, and answer
shortcuts. See `@shadcn-svelte/primitives/questionnaire` for the complete behavior.

## Multiple Selection

Use `multiple` for an item that accepts more than one fixed answer.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    {
      choices: [{ value: 'source' }, { value: 'tests' }, { value: 'docs' }, { value: 'history' }],
      name: 'context',
      required: true
    }
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const context = new FormData(event.currentTarget as HTMLFormElement).getAll('context');
    toast('Context selected', {
      description: `Context: ${context.join(', ') || 'None'}`
    });
  }
</script>

<Questionnaire.Root class="max-w-md" {items} shortcuts="letters" onSubmit={handleSubmit}>
  <Questionnaire.Item name="context" multiple required>
    <Questionnaire.Title>What should the reviewer read first?</Questionnaire.Title>
    <Questionnaire.Description>
      Select every source that may affect the implementation.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="source">Relevant source files</Questionnaire.Choice>
      <Questionnaire.Choice value="tests">Existing tests</Questionnaire.Choice>
      <Questionnaire.Choice value="docs">Architecture documentation</Questionnaire.Choice>
      <Questionnaire.Choice value="history">Recent commit history</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Actions>
    <Questionnaire.Submit>Share context</Questionnaire.Submit>
  </Questionnaire.Actions>
</Questionnaire.Root>
```

## Freeform Answer

Add `Questionnaire.Input` after the fixed choices so people can write their own answer. It shares the item's name, so the form data holds either the choice or the text.

```svelte
<Questionnaire.Choices>
  <Questionnaire.Choice value="incremental">Make the smallest safe change</Questionnaire.Choice>
  <Questionnaire.Choice value="module">Refactor one module at a time</Questionnaire.Choice>
  <Questionnaire.Input
    aria-label="Another refactoring approach"
    placeholder="Describe another approach…"
  />
</Questionnaire.Choices>
```

## Explicit Skip

Add `Questionnaire.Skip` to the actions to let people pass on an optional item. It is hidden while a required item is active. Use `onStatusChange` to tell a skipped item from one that was never answered.

```svelte
<script lang="ts">
  import type { QuestionnaireItemStatus } from '@shadcn-svelte/primitives/questionnaire';

  let status = $state<QuestionnaireItemStatus>('unanswered');
</script>

<Questionnaire.Item name="constraints" onStatusChange={(value) => (status = value)}>
  <!-- ... -->
</Questionnaire.Item>

<Questionnaire.Actions>
  <Questionnaire.Skip />
  <Questionnaire.Next />
</Questionnaire.Actions>
```

## Shortcuts

Assign a letter or number key to each answer with `shortcuts`.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';
  import type { QuestionnaireShortcutMode } from '@shadcn-svelte/primitives/questionnaire';

  const items = [
    {
      choices: [{ value: 'inspect' }, { value: 'tests' }, { value: 'patch' }],
      name: 'action',
      required: true
    }
  ] as const;

  let shortcutSelect = $state('letters');
  const shortcuts = $derived(
    shortcutSelect === 'letters' || shortcutSelect === 'numbers'
      ? (shortcutSelect as QuestionnaireShortcutMode)
      : undefined
  );

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const action = new FormData(event.currentTarget as HTMLFormElement).get('action');
    toast('Next action selected', {
      description: `Action: ${action ?? 'None'} · Shortcuts: ${shortcuts ?? 'none'}`
    });
  }
</script>

<div class="flex w-full max-w-md flex-col gap-6">
  <NativeSelect.Root aria-label="Shortcut style" class="self-end" bind:value={shortcutSelect}>
    <NativeSelect.Option value="none">No shortcuts</NativeSelect.Option>
    <NativeSelect.Option value="letters">Letters</NativeSelect.Option>
    <NativeSelect.Option value="numbers">Numbers</NativeSelect.Option>
  </NativeSelect.Root>

  <Questionnaire.Root {items} {shortcuts} onSubmit={handleSubmit}>
    <Questionnaire.Item name="action" required>
      <Questionnaire.Title>What should happen next?</Questionnaire.Title>
      <Questionnaire.Description>
        Use the displayed shortcut or navigate with the keyboard.
      </Questionnaire.Description>
      <Questionnaire.Choices>
        <Questionnaire.Choice value="inspect">Inspect the implementation</Questionnaire.Choice>
        <Questionnaire.Choice value="tests">Run the relevant tests</Questionnaire.Choice>
        <Questionnaire.Choice value="patch">Prepare the patch</Questionnaire.Choice>
      </Questionnaire.Choices>
      <Questionnaire.Error />
    </Questionnaire.Item>

    <Questionnaire.Actions>
      <Questionnaire.Submit>Confirm action</Questionnaire.Submit>
    </Questionnaire.Actions>
  </Questionnaire.Root>
</div>
```

## Custom Validation

Bind `item` to control which question is active. Check the answers on submit, set an error and return to the item that needs a change. The same works with a schema library: map its issues to item names.

Choose "Concise summary" and "Public audience" to see the error.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    { name: 'detail', required: true },
    { name: 'audience', required: true }
  ] as const;

  let item = $state('detail');
  let error = $state('');

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const answers = new FormData(event.currentTarget as HTMLFormElement);

    if (answers.get('audience') === 'public' && answers.get('detail') === 'summary') {
      error = 'Public answers need more context. Choose a complete answer.';
      item = 'detail';
      return;
    }

    toast('Answers saved', {
      description: `Detail: ${answers.get('detail')} · Audience: ${answers.get('audience')}`
    });
  }
</script>

<Questionnaire.Root class="max-w-md" bind:item {items} onSubmit={handleSubmit}>
  <Questionnaire.Progress />

  <Questionnaire.Item name="detail" invalid={error !== ''} required>
    <Questionnaire.Title>How much detail should the answer include?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="summary" onChange={() => (error = '')}>
        Concise summary
      </Questionnaire.Choice>
      <Questionnaire.Choice value="complete" onChange={() => (error = '')}>
        Complete answer
      </Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error>{error}</Questionnaire.Error>
  </Questionnaire.Item>

  <Questionnaire.Item name="audience" required>
    <Questionnaire.Title>Who will read the answer?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="team">My team</Questionnaire.Choice>
      <Questionnaire.Choice value="public">Public audience</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Actions>
    <Questionnaire.Previous />
    <Questionnaire.Next>Next</Questionnaire.Next>
    <Questionnaire.Submit>Save answers</Questionnaire.Submit>
  </Questionnaire.Actions>
</Questionnaire.Root>
```

## Resume

Restore a saved active item and default answers, then reset changes back to that saved state.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const items = [
    { name: 'change', required: true },
    { name: 'verification', required: true },
    { name: 'notes' }
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const answers = {
      change: formData.get('change'),
      verification: formData.getAll('verification'),
      notes: formData.get('notes')
    };

    toast('Draft updated', {
      description: `Migration: ${answers.change ?? 'None'} · Verification: ${answers.verification.join(', ') || 'None'} · Notes: ${answers.notes || 'None'}`
    });
  }
</script>

<Questionnaire.Root
  class="max-w-md"
  defaultItem="verification"
  {items}
  onReset={() => toast('Saved answers restored')}
  onSubmit={handleSubmit}
>
  <Questionnaire.Progress />

  <Questionnaire.Item name="change" required>
    <Questionnaire.Title>What kind of migration is this?</Questionnaire.Title>
    <Questionnaire.Description>
      This answer was saved during the previous session.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="incremental" defaultChecked>
        Incremental migration
      </Questionnaire.Choice>
      <Questionnaire.Choice value="cutover">Single cutover</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="verification" multiple required>
    <Questionnaire.Title>How should the migration be verified?</Questionnaire.Title>
    <Questionnaire.Description>
      These checks were selected during the previous session.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="tests" defaultChecked>Run migration tests</Questionnaire.Choice>
      <Questionnaire.Choice value="typecheck" defaultChecked>
        Run the typecheck
      </Questionnaire.Choice>
      <Questionnaire.Choice value="manual">Perform a manual smoke test</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="notes">
    <Questionnaire.Title>Anything else to keep in mind?</Questionnaire.Title>
    <Questionnaire.Description>This note was saved with the draft.</Questionnaire.Description>
    <Questionnaire.Input
      aria-label="Saved migration note"
      defaultValue="Keep the existing public API stable."
    />
  </Questionnaire.Item>

  <Questionnaire.Actions>
    <Button type="reset" variant="outline" size="cell">Reset</Button>
    <Questionnaire.Previous />
    <Questionnaire.Next>Next</Questionnaire.Next>
    <Questionnaire.Submit>Update draft</Questionnaire.Submit>
  </Questionnaire.Actions>
</Questionnaire.Root>
```

## Conditional Items

Disable items that do not apply to the user's earlier answers.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  let runtime = $state('local');
  const items = $derived([
    { name: 'runtime', required: true },
    {
      disabled: runtime !== 'cloud',
      name: 'environment',
      required: true
    },
    { name: 'approval', required: true }
  ]);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    toast('Execution plan saved', {
      description: `Runtime: ${formData.get('runtime') ?? 'None'} · Environment: ${formData.get('environment') ?? 'Not applicable'} · Approval: ${formData.get('approval') ?? 'None'}`
    });
  }
</script>

<Questionnaire.Root class="max-w-md" defaultItem="runtime" {items} onSubmit={handleSubmit}>
  <Questionnaire.Progress />

  <Questionnaire.Item name="runtime" required>
    <Questionnaire.Title>Where should the job run?</Questionnaire.Title>
    <Questionnaire.Description>
      Cloud runs add an environment question to this flow.
    </Questionnaire.Description>
    <Questionnaire.Choices>
      <Questionnaire.Choice
        checked={runtime === 'local'}
        value="local"
        onChange={() => (runtime = 'local')}
      >
        Local workspace
      </Questionnaire.Choice>
      <Questionnaire.Choice
        checked={runtime === 'cloud'}
        value="cloud"
        onChange={() => (runtime = 'cloud')}
      >
        Cloud workspace
      </Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item disabled={runtime !== 'cloud'} name="environment" required>
    <Questionnaire.Title>Which cloud environment should it use?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="preview">Preview</Questionnaire.Choice>
      <Questionnaire.Choice value="staging">Staging</Questionnaire.Choice>
      <Questionnaire.Choice value="isolated">Isolated sandbox</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="approval" required>
    <Questionnaire.Title>When should it ask for approval?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="writes">Before writing files</Questionnaire.Choice>
      <Questionnaire.Choice value="commands">Before running commands</Questionnaire.Choice>
      <Questionnaire.Choice value="sensitive">Only for sensitive actions</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Actions>
    <Questionnaire.Previous />
    <Questionnaire.Next>Next</Questionnaire.Next>
    <Questionnaire.Submit>Save execution plan</Questionnaire.Submit>
  </Questionnaire.Actions>
</Questionnaire.Root>
```

## Custom Progress

Use the Progress `child` snippet to build a custom progress indicator.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    { name: 'scope', required: true },
    { name: 'strategy', required: true },
    { name: 'tests', required: true },
    { name: 'delivery', required: true }
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    toast('Pull request plan ready', {
      description: `Scope: ${formData.get('scope') ?? 'None'} · Commits: ${formData.get('strategy') ?? 'None'} · Tests: ${formData.get('tests') ?? 'None'} · Delivery: ${formData.get('delivery') ?? 'None'}`
    });
  }
</script>

<Questionnaire.Root class="max-w-md" defaultItem="scope" {items} onSubmit={handleSubmit}>
  <Questionnaire.Progress class="p-0">
    {#snippet child({ props, current, total })}
      <div {...props}>
        <div class="flex h-3 divide-x-3 divide-border border-b-3" aria-hidden="true">
          {#each { length: total }, index}
            <span class={['flex-1', index < current && 'bg-primary']}></span>
          {/each}
        </div>
        <p class="px-6 py-3.5">Checkpoint {current} of {total}</p>
      </div>
    {/snippet}
  </Questionnaire.Progress>

  <Questionnaire.Item name="scope" required>
    <Questionnaire.Title>How large is the change?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="small">Small patch</Questionnaire.Choice>
      <Questionnaire.Choice value="medium">Feature-sized change</Questionnaire.Choice>
      <Questionnaire.Choice value="large">Cross-package change</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="strategy" required>
    <Questionnaire.Title>How should commits be organized?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="single">Single commit</Questionnaire.Choice>
      <Questionnaire.Choice value="logical">Logical commits</Questionnaire.Choice>
      <Questionnaire.Choice value="squash">Squash before review</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="tests" required>
    <Questionnaire.Title>Which tests should run?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="targeted">Targeted tests</Questionnaire.Choice>
      <Questionnaire.Choice value="package">Package suite</Questionnaire.Choice>
      <Questionnaire.Choice value="workspace">Full workspace</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Item name="delivery" required>
    <Questionnaire.Title>How should the work be delivered?</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="patch">Patch only</Questionnaire.Choice>
      <Questionnaire.Choice value="commit">Committed locally</Questionnaire.Choice>
      <Questionnaire.Choice value="branch">Push a review branch</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error />
  </Questionnaire.Item>

  <Questionnaire.Actions>
    <Questionnaire.Previous />
    <Questionnaire.Next>Next</Questionnaire.Next>
    <Questionnaire.Submit>Finish plan</Questionnaire.Submit>
  </Questionnaire.Actions>
</Questionnaire.Root>
```

## Animated Items

Animate the active item with the `data-active` attribute. Progress and navigation stay in place.

```svelte
<Questionnaire.Item
  name="task"
  class="motion-reduce:animate-none data-active:animate-in data-active:duration-150 data-active:fade-in-0"
>
  <!-- ... -->
</Questionnaire.Item>
```

## Card

`Questionnaire.Root` is framed like a card on its own. To use the slots of [Card](/docs/components/card), remove its border and keep the question title and description semantic with the `child` snippet.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    {
      choices: [{ value: 'fix' }, { value: 'refactor' }, { value: 'docs' }],
      name: 'task',
      required: true
    },
    {
      choices: [{ value: 'summary' }, { value: 'files' }, { value: 'review' }],
      name: 'output',
      required: true
    }
  ] as const;

  const uid = $props.id();
  const taskTitleId = `${uid}-task`;
  const outputTitleId = `${uid}-output`;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    toast('Task created', {
      description: `Task: ${formData.get('task') ?? 'None'} · Handoff: ${formData.get('output') ?? 'None'}`
    });
  }
</script>

<Questionnaire.Root
  class="max-w-md border-0"
  defaultItem="task"
  {items}
  shortcuts="numbers"
  onSubmit={handleSubmit}
>
  <Card.Root>
    <Questionnaire.Item aria-labelledby={taskTitleId} name="task" required>
      <Card.Header>
        <Questionnaire.Title class="p-0" id={taskTitleId}>
          {#snippet child({ props })}
            <Card.Title {...props}>What should we work on?</Card.Title>
          {/snippet}
        </Questionnaire.Title>
        <Questionnaire.Description class="p-0">
          {#snippet child({ props })}
            <Card.Description {...props}>
              Choose the task that should be handled next.
            </Card.Description>
          {/snippet}
        </Questionnaire.Description>
        <Card.Action>
          <Questionnaire.Progress class="p-0" />
        </Card.Action>
      </Card.Header>
      <Questionnaire.Choices>
        <Questionnaire.Choice value="fix">Fix the failing tests</Questionnaire.Choice>
        <Questionnaire.Choice value="refactor">Refactor the data layer</Questionnaire.Choice>
        <Questionnaire.Choice value="docs">Update the integration guide</Questionnaire.Choice>
      </Questionnaire.Choices>
      <Questionnaire.Error />
    </Questionnaire.Item>

    <Questionnaire.Item aria-labelledby={outputTitleId} name="output" required>
      <Card.Header>
        <Questionnaire.Title class="p-0" id={outputTitleId}>
          {#snippet child({ props })}
            <Card.Title {...props}>What should the final handoff include?</Card.Title>
          {/snippet}
        </Questionnaire.Title>
        <Questionnaire.Description class="p-0">
          {#snippet child({ props })}
            <Card.Description {...props}>
              Pick the level of detail needed for review.
            </Card.Description>
          {/snippet}
        </Questionnaire.Description>
        <Card.Action>
          <Questionnaire.Progress class="p-0" />
        </Card.Action>
      </Card.Header>
      <Questionnaire.Choices>
        <Questionnaire.Choice value="summary">Summary only</Questionnaire.Choice>
        <Questionnaire.Choice value="files">Summary and changed files</Questionnaire.Choice>
        <Questionnaire.Choice value="review">Full review handoff</Questionnaire.Choice>
      </Questionnaire.Choices>
      <Questionnaire.Error />
    </Questionnaire.Item>

    <Card.Footer>
      <Questionnaire.Actions>
        <Questionnaire.Previous />
        <Questionnaire.Next>Next</Questionnaire.Next>
        <Questionnaire.Submit>Create task</Questionnaire.Submit>
      </Questionnaire.Actions>
    </Card.Footer>
  </Card.Root>
</Questionnaire.Root>
```

## Dialog

Inside a Dialog, remove the padding of `Dialog.Content` and the border of the questionnaire. Setting `--border` gives the inner lines the color of floating layers. The dialog still owns cancellation and dismissal.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const items = [
    { name: 'scope', required: true },
    { name: 'tests', required: true }
  ] as const;

  let open = $state(false);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    open = false;
    toast('Clarification sent', {
      description: `Scope: ${formData.get('scope') ?? 'None'} · Verification: ${formData.get('tests') ?? 'None'}`
    });
  }
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline">Open clarification</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content class="p-0 [--border:var(--input)]">
    <Questionnaire.Root
      class="border-0 bg-transparent"
      defaultItem="scope"
      {items}
      onSubmit={handleSubmit}
    >
      <Questionnaire.Progress />

      <Questionnaire.Item name="scope" required>
        <Questionnaire.Title>
          {#snippet child({ props })}
            <Dialog.Title {...props}>Which files are in scope?</Dialog.Title>
          {/snippet}
        </Questionnaire.Title>
        <Questionnaire.Description>
          {#snippet child({ props })}
            <Dialog.Description {...props}>
              Choose how much of the workspace may change.
            </Dialog.Description>
          {/snippet}
        </Questionnaire.Description>
        <Questionnaire.Choices>
          <Questionnaire.Choice value="component">Component only</Questionnaire.Choice>
          <Questionnaire.Choice value="feature">Complete feature directory</Questionnaire.Choice>
          <Questionnaire.Choice value="workspace">Any related workspace file</Questionnaire.Choice>
        </Questionnaire.Choices>
        <Questionnaire.Error />
      </Questionnaire.Item>

      <Questionnaire.Item name="tests" required>
        <Questionnaire.Title>
          {#snippet child({ props })}
            <Dialog.Title {...props}>How much verification is needed?</Dialog.Title>
          {/snippet}
        </Questionnaire.Title>
        <Questionnaire.Description>
          {#snippet child({ props })}
            <Dialog.Description {...props}>
              Choose the checks to run before handoff.
            </Dialog.Description>
          {/snippet}
        </Questionnaire.Description>
        <Questionnaire.Choices>
          <Questionnaire.Choice value="targeted">Targeted tests</Questionnaire.Choice>
          <Questionnaire.Choice value="package">Package tests</Questionnaire.Choice>
          <Questionnaire.Choice value="full">Full workspace verification</Questionnaire.Choice>
        </Questionnaire.Choices>
        <Questionnaire.Error />
      </Questionnaire.Item>

      <Questionnaire.Actions>
        <Dialog.Close>
          {#snippet child({ props })}
            <Button {...props} variant="outline" size="cell" class="bg-popover">Cancel</Button>
          {/snippet}
        </Dialog.Close>
        <Questionnaire.Previous />
        <Questionnaire.Next>Next</Questionnaire.Next>
        <Questionnaire.Submit>Send answer</Questionnaire.Submit>
      </Questionnaire.Actions>
    </Questionnaire.Root>
  </Dialog.Content>
</Dialog.Root>
```

## Accessibility

`Questionnaire.Item` renders a `fieldset`, and `Questionnaire.Title` renders its
`legend`. Descriptions and active errors are associated with the current item,
and invalid items and answer controls expose `aria-invalid`.

Fixed choices preserve native radio and checkbox behavior. Progress is exposed
as a named progressbar, navigation uses real buttons, and inactive items and
actions are hidden and inert. Successful navigation focuses the newly active
item; failed validation focuses an available answer control.

Always give `Questionnaire.Input` an accessible name with a visible label,
`aria-label`, or `aria-labelledby`. A placeholder is not a label.

## Unstyled

The behavior in `Questionnaire` comes from the `@shadcn-svelte/primitives` package. Import the
headless parts from `@shadcn-svelte/primitives/questionnaire` when you want your own markup and styles.

## API Reference

The props, data attributes, and render states for every part live on the unstyled
`Questionnaire` primitives in `@shadcn-svelte/primitives/questionnaire`. The styled components
inherit the corresponding unstyled props. Navigation components also accept Button
`size` and `variant` props and default to `size="cell"`. `Questionnaire.Actions` is a styled-only layout helper.

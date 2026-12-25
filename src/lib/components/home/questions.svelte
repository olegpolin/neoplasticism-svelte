<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';

  const questions = [
    ['Is it accessible?', 'Yes. It follows the WAI-ARIA patterns and works from the keyboard.'],
    ['Can I change the colors?', 'Yes. Every color is a CSS variable in your own project.'],
    [
      'Do I own the code?',
      'Yes. The components are copied into your project, so edit them freely.',
    ],
  ];
</script>

<Accordion.Root type="single" value="Is it accessible?">
  {#each questions as [question, answer] (question)}
    <Accordion.Item value={question}>
      <Accordion.Trigger>{question}</Accordion.Trigger>
      <Accordion.Content>{answer}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>

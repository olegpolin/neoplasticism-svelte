<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import CheckIcon from '@lucide/svelte/icons/check';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  const diff = ' package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)';
  const error = 'npm error The package.json and package-lock.json files are not in sync.';
</script>

<Trace.Root class="max-w-md">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <CheckIcon />
        </Trace.Icon>
        <Trace.Title>Ran <span class="font-mono text-xs">git diff --stat</span></Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap code={diff} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Icon>
          <XIcon />
        </Trace.Icon>
        <Trace.Title>Failed to run npm ci</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm" variant="destructive">
        <CodeBlock.Content wrap code={error} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Line status="running">
    <Trace.Icon>
      <Spinner class="size-3" />
    </Trace.Icon>
    <Trace.Title>Updating package-lock.json</Trace.Title>
  </Trace.Line>
</Trace.Root>

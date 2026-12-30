<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download';
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import WrapTextIcon from '@lucide/svelte/icons/text-wrap';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/registry/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `import { json } from "@sveltejs/kit"
import type { RequestHandler } from "./$types"

export const GET: RequestHandler = async ({ url }) => {
  const query = url.searchParams.get("q") ?? ""

  const results = await search(query, {
    limit: 10,
    sort: "recent",
    fields: ["title", "description", "content"],
  })

  return json(results)
}`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <FileCodeIcon />
        src/routes/api/search/+server.ts
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Wrap lines"
          aria-pressed={wrap}
          class="aria-pressed:tone-accent"
          onclick={() => (wrap = !wrap)}
        >
          <WrapTextIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Download"
          onclick={() => download(code, '+server.ts')}
        >
          <DownloadIcon />
        </Button>
        <CodeBlock.CopyButton value={code} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {wrap} lineNumbers>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line
          variant={index >= 6 && index <= 10 ? 'highlighted' : 'default'}
          code={line}
        />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>

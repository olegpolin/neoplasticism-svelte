<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const codeBlockLineVariants = tv({
    base: "relative -mx-(--code-spacing) block min-h-lh px-(--code-spacing) before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:inset-y-0 after:start-0 after:w-[calc(var(--code-spacing)-6px)] after:text-center after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-4 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']",
    variants: {
      variant: {
        default: '',
        added: "bg-muted after:tone-primary after:content-['+']",
        removed: "bg-muted after:tone-destructive after:content-['−']",
        highlighted: "bg-muted after:w-0.75 after:bg-accent after:content-['']",
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type CodeBlockLineVariant = VariantProps<typeof codeBlockLineVariants>['variant'];

  // One highlighted token, such as one returned by `useHighlightedCode`.
  export type CodeBlockLineToken = {
    content: string;
    style?: string;
    class?: string;
  };
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    code,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> & {
    variant?: CodeBlockLineVariant;
    /** The line as plain text, or as highlighted tokens. When it is set, `children` is ignored. */
    code?: string | CodeBlockLineToken[];
  } = $props();

  const newline = '\n';
</script>

<!-- An empty line holds a newline so copying a selection keeps blank lines. -->
<span
  bind:this={ref}
  data-slot="code-block-line"
  data-variant={variant}
  class={cn(codeBlockLineVariants({ variant }), className)}
  {...restProps}
>
  <span data-slot="code-block-line-content" class="min-w-0">
    {#if typeof code === 'string'}
      {code || newline}
    {:else if code?.length}
      {#each code as token, index (index)}
        <span style={token.style} class={token.class}>{token.content}</span>
      {/each}
    {:else if code}
      {newline}
    {:else if children}
      {@render children()}
    {:else}
      {newline}
    {/if}
  </span>
</span>

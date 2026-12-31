<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import { cn } from '#lib/utils.js';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: ComponentProps<typeof Label> = $props();
</script>

<Label
  bind:ref
  data-slot="field-label"
  class={cn(
    'group/field-label peer/field-label flex w-fit gap-2 group-data-[disabled=true]/field:opacity-50',
    'has-[>[data-slot=field]]:w-auto has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:border-2 has-[>[data-slot=field]]:border-input has-[>[data-slot=field]]:bg-card has-[>[data-slot=field]]:transition-colors *:data-[slot=field]:p-4',
    'has-[>[data-slot=field]]:has-[:focus-visible]:outline-2 has-[>[data-slot=field]]:has-[:focus-visible]:-outline-offset-6 has-[>[data-slot=field]]:not-has-[:disabled,[data-state=checked]]:hover:bg-muted has-[>[data-slot=field]]:has-data-checked:tone-accent has-[>[data-slot=field]]:has-data-[invalid=true]:border-destructive-ink has-data-checked:*:data-[slot=field]:text-inherit',
    // On yellow a control keeps the colors it has in light mode.
    'has-[>[data-slot=field]]:has-data-checked:[--card:var(--primary-foreground)] has-[>[data-slot=field]]:has-data-checked:[--destructive-ink:var(--destructive)] has-[>[data-slot=field]]:has-data-checked:[--primary-ink:var(--primary)]',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</Label>

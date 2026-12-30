<script lang="ts">
  import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';

  let {
    ref = $bindable(null),
    variant = 'ghost',
    size = 'icon',
    ...restProps
  }: ButtonProps = $props();
</script>

<Button bind:ref data-slot="attachment-action" {variant} {size} {...restProps} />

<script lang="ts">
  import AlertIcon from '@lucide/svelte/icons/circle-alert';
  import InfoIcon from '@lucide/svelte/icons/info';
  import * as Alert from '#lib/components/ui/alert/index.js';

  let { failed = false }: { failed?: boolean } = $props();
</script>

{#if failed}
  <Alert.Root variant="destructive">
    <AlertIcon />
    <Alert.Title>Payment failed</Alert.Title>
    <Alert.Description>Your card was declined. Update it to keep your plan.</Alert.Description>
  </Alert.Root>
{:else}
  <Alert.Root>
    <InfoIcon />
    <Alert.Title>Release 2.1 is ready</Alert.Title>
    <Alert.Description>Review the changes before you publish them.</Alert.Description>
  </Alert.Root>
{/if}

<script lang="ts">
  import { mode } from 'mode-watcher';
  import { Toaster as Sonner, type ToasterProps as SonnerProps } from 'svelte-sonner';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import OctagonXIcon from '@lucide/svelte/icons/octagon-x';
  import InfoIcon from '@lucide/svelte/icons/info';
  import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
  import XIcon from '@lucide/svelte/icons/x';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  let { toastOptions, ...restProps }: SonnerProps = $props();

  const button =
    'flex shrink-0 items-center border-s-3 border-input px-4 font-medium hover:bg-current/10 active:bg-current/20 focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-current';
</script>

<!-- svelte-sonner's own rules are outside of any layer, so the few that still apply need `!` to override. -->
<Sonner
  theme={mode.current}
  class="toaster group"
  expand
  gap={8}
  toastOptions={{
    unstyled: true,
    ...toastOptions,
    classes: {
      toast:
        'group/toast w-(--width) font-sans text-sm shadow-none! has-data-content:flex has-data-content:border-3 has-data-content:border-input! has-data-content:bg-popover! has-data-content:text-popover-foreground! focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-ring!',
      icon: 'relative flex w-14.75 shrink-0 items-center justify-center border-e-3 border-input bg-primary text-primary-foreground group-data-[type=error]/toast:bg-destructive group-data-[type=error]/toast:text-destructive-foreground group-data-[type=loading]/toast:bg-popover group-data-[type=loading]/toast:text-popover-foreground group-data-[type=warning]/toast:bg-accent group-data-[type=warning]/toast:text-accent-foreground',
      content: 'flex min-h-14 min-w-0 flex-1 flex-col justify-center px-4 py-3',
      title: 'font-medium',
      description: 'text-muted-foreground!',
      actionButton: button,
      cancelButton: button,
      closeButton: `${button} order-last`,
      ...toastOptions?.classes,
    },
  }}
  {...restProps}
>
  {#snippet loadingIcon()}
    <Spinner class="size-5" />
  {/snippet}
  {#snippet successIcon()}
    <CircleCheckIcon class="size-5" />
  {/snippet}
  {#snippet errorIcon()}
    <OctagonXIcon class="size-5" />
  {/snippet}
  {#snippet infoIcon()}
    <InfoIcon class="size-5" />
  {/snippet}
  {#snippet warningIcon()}
    <TriangleAlertIcon class="size-5" />
  {/snippet}
  {#snippet closeIcon()}
    <XIcon class="size-4" />
  {/snippet}
</Sonner>

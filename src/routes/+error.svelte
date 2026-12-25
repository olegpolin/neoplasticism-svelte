<script lang="ts">
  import { page } from '$app/state';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
  <title>{page.status} - {page.error?.message}</title>
</svelte:head>

<div class="grid flex-1 gap-0.75 border-x-3 border-b-3 bg-border md:grid-cols-4">
  <div class="bg-card p-6 md:col-span-3">
    <h1 class="text-8xl font-medium sm:text-9xl">{page.status}</h1>
    <p class="mt-2 text-2xl">{page.error?.message}</p>
  </div>
  <Button size="cell" class="h-auto min-h-28 items-end p-6 text-2xl" href="/">
    Go home
    <ArrowRightIcon class="mb-2" />
  </Button>
</div>

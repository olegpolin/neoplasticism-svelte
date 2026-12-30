<script lang="ts">
  import { page } from '$app/state';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
  <title>{page.status} - {page.error?.message}</title>
</svelte:head>

<div class="grid flex-1 gap-0.75 bg-border max-md:grid-rows-[1fr_auto] md:grid-cols-4">
  <div class="content-end bg-card p-6 md:col-span-3 lg:p-8">
    <h1 class="text-8xl/none font-medium tracking-tighter sm:text-[12rem]/none">{page.status}</h1>
    <p class="mt-2 text-2xl">{page.error?.message}</p>
  </div>
  <div class="flex flex-col">
    <div class="flex-1 bg-tint max-md:hidden"></div>
    <Button
      size="cell"
      class="flex-none border-border p-6 text-2xl md:h-40 md:items-end md:border-t-9"
      href="/"
    >
      Go home <ArrowRightIcon class="size-5 md:mb-1.5" />
    </Button>
  </div>
</div>

<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { components } from '#lib/navigation.js';
  import Dates from '#lib/components/home/dates.svelte';
  import Invoices from '#lib/components/home/invoices.svelte';
  import Payout from '#lib/components/home/payout.svelte';
  import Questions from '#lib/components/home/questions.svelte';
  import Releases from '#lib/components/home/releases.svelte';
  import Workspace from '#lib/components/home/workspace.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Seo
  title="De Stijl for Svelte"
  description="The shadcn-svelte components with straight lines and primary colors."
/>

<!-- One plane rules. The lines are the background showing through the gaps, and the shortest is the heaviest. -->
<section
  class="grid gap-0.75 bg-border lg:h-[max(40rem,calc(100svh-10.5rem))] lg:grid-cols-[34%_24%_1fr_11.5%] lg:grid-rows-[1fr_10rem]"
>
  <h1
    class="content-end bg-card p-6 pt-20 text-6xl/none font-medium tracking-tighter min-[23rem]:text-[5rem]/none sm:text-[8rem]/none lg:col-span-2 lg:p-8 lg:text-[8rem]/[0.95] xl:text-[10.5rem]/[0.95] min-[88rem]:text-[12rem]/[0.95]"
  >
    De Stijl<br />for Svelte
  </h1>
  <p class="flex items-end bg-tint p-6 text-lg/7 text-pretty lg:px-8">
    The shadcn-svelte components with straight lines and primary colors. Copy the code and make it
    yours.
  </p>
  <Button size="cell" class="items-start p-6 text-2xl lg:px-8" href="/docs/installation">
    Get started <ArrowRightIcon class="mt-1.5 size-5" />
  </Button>
  <Button
    variant="destructive"
    size="cell"
    class="min-h-72 flex-col items-stretch p-6 text-2xl lg:col-span-2 lg:col-start-3 lg:row-start-1 lg:p-8"
    href="/docs/components"
  >
    <span class="flex items-center justify-between">
      Components <ArrowRightIcon class="size-5" />
    </span>
    <span class="text-8xl/[0.8] tracking-tighter tabular-nums xl:text-[9rem]/[0.8]">
      {components.length}
    </span>
  </Button>
  <Button
    variant="outline"
    size="cell"
    class="flex-col items-stretch bg-muted p-6 text-lg whitespace-normal hover:bg-secondary lg:px-8"
    href="/blocks"
  >
    <span class="flex items-center justify-between">Blocks <ArrowRightIcon class="size-5" /></span>
    <span class="text-base/6 font-normal">Whole pages to start from</span>
  </Button>
  <div class="flex flex-col">
    <div class="flex-1 bg-card max-lg:hidden"></div>
    <Button
      size="cell"
      class="flex-none border-border bg-accent text-lg text-accent-foreground lg:h-18 lg:border-t-9 lg:px-4"
      href="/charts"
    >
      Charts <ArrowRightIcon class="size-5" />
    </Button>
  </div>
</section>

{#snippet madeOf(names: string[])}
  <ul class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
    {#each names as name (name)}
      <li>
        <a
          href="/docs/components/{name.toLowerCase().replaceAll(' ', '-')}"
          class="underline underline-offset-4 hover:text-foreground"
        >
          {name}
        </a>
      </li>
    {/each}
  </ul>
{/snippet}

<section aria-labelledby="examples" class="py-16 lg:py-24">
  <div class="mb-10 flex flex-wrap items-end justify-between gap-4">
    <h2 id="examples" class="text-4xl font-medium tracking-tight">Examples</h2>
    <a
      href="/docs/components"
      class="flex items-center gap-2 font-medium underline-offset-4 hover:underline hover:decoration-2"
    >
      All components <ArrowRightIcon class="size-4" />
    </a>
  </div>
  <div
    class="grid grid-cols-1 gap-x-8 gap-y-14 *:flex *:min-w-0 *:flex-col *:gap-14 md:grid-cols-2 xl:grid-cols-3"
  >
    <div>
      <div><Workspace />{@render madeOf(['Field', 'Input', 'Select', 'Checkbox'])}</div>
    </div>
    <div>
      <div><Dates />{@render madeOf(['Range Calendar', 'Card'])}</div>
      <div><Releases />{@render madeOf(['Tabs', 'Badge'])}</div>
    </div>
    <div class="md:max-xl:hidden">
      <div><Payout />{@render madeOf(['Slider', 'Textarea', 'Button'])}</div>
      <div><Questions />{@render madeOf(['Accordion'])}</div>
    </div>
  </div>
  <div class="mt-14"><Invoices />{@render madeOf(['Table', 'Badge'])}</div>
</section>

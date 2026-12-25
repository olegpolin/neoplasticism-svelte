<script lang="ts">
  import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { components } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import Alerts from '#lib/components/home/alerts.svelte';
  import Buttons from '#lib/components/home/buttons.svelte';
  import Contributions from '#lib/components/home/contributions.svelte';
  import Dates from '#lib/components/home/dates.svelte';
  import Invoices from '#lib/components/home/invoices.svelte';
  import Notifications from '#lib/components/home/notifications.svelte';
  import Payout from '#lib/components/home/payout.svelte';
  import Project from '#lib/components/home/project.svelte';
  import Questions from '#lib/components/home/questions.svelte';
  import Releases from '#lib/components/home/releases.svelte';
  import SignIn from '#lib/components/home/sign-in.svelte';
  import Team from '#lib/components/home/team.svelte';
  import Upload from '#lib/components/home/upload.svelte';
  import Workspace from '#lib/components/home/workspace.svelte';
  import Seo from '#lib/components/seo.svelte';
</script>

<Seo
  title="Components in pure relation"
  description="Accessible Svelte components drawn from De Stijl."
/>

<!-- The lines are the background showing through the gaps, so cells next to each other always share one. -->
<div class="grid grid-cols-1 gap-0.75 border-x-3 border-b-3 bg-border">
  <section
    class="grid grid-cols-[2.5rem_1fr_2.5rem] gap-0.75 md:grid-cols-12 xl:grid-rows-[25rem_6rem_4.5rem_4.5rem]"
  >
    <h1
      class="col-span-full flex items-end bg-card p-6 text-5xl/none font-medium tracking-tighter min-[22rem]:text-6xl/none sm:text-8xl/none md:row-span-2 xl:col-span-6 xl:pb-10 xl:text-[7.25rem]/none"
    >
      Components in pure relation
    </h1>
    <div class="col-span-full h-36 tone-destructive md:h-64 xl:col-span-5 xl:h-auto"></div>
    <div class="bg-card max-xl:hidden"></div>
    <div class="row-span-3 bg-card max-xl:hidden"></div>
    <a
      href="/docs/components"
      class="group row-span-3 flex flex-col justify-between bg-card p-6 hover:bg-muted focus-visible:-outline-offset-6 max-xl:hidden xl:col-span-4"
    >
      <span class="flex items-center justify-between text-lg/6 font-medium">
        Components <ArrowRightIcon class="size-4" />
      </span>
      <span class="text-7xl font-medium tracking-tighter tabular-nums">{components.length}</span>
    </a>
    <div class="row-span-3 tone-accent max-xl:hidden"></div>
    <div class="row-span-2 tone-primary md:col-span-2 xl:col-span-1"></div>
    <p
      class="col-span-2 row-span-2 flex items-center bg-card px-6 py-4 text-base/6 md:col-span-5 xl:col-span-2"
    >
      Accessible Svelte components drawn from De Stijl. Copy the code, change it, make it yours.
    </p>
    <Button size="cell" href="/docs" class="col-span-full h-18 text-lg md:col-span-5 xl:col-span-3">
      Get Started <ArrowRightIcon />
    </Button>
    <Button
      size="cell"
      variant="outline"
      href="#components"
      class="col-span-full h-18 text-lg md:col-span-5 xl:col-span-3"
    >
      View Components <ArrowDownIcon />
    </Button>
  </section>

  <h2 id="components" class="sr-only">Components</h2>
  <div
    class="grid grid-cols-1 gap-0.75 *:flex *:min-w-0 *:flex-col *:gap-0.75 *:*:border-0 *:*:last:grow md:grid-cols-2 xl:grid-cols-4"
  >
    <div><Workspace /><Notifications /></div>
    <div><Buttons /><Dates /><SignIn /><Releases /></div>
    <div><Payout /><Alerts /><Upload /></div>
    <div>
      <Contributions />
      <Project />
      <Alerts failed />
      <Questions />
      <div class="bg-card max-xl:hidden"></div>
    </div>
  </div>
  <div class="grid grid-cols-1 gap-0.75 *:border-0 xl:grid-cols-4">
    <div class="flex flex-col *:grow *:border-0 xl:col-span-3"><Invoices /></div>
    <Team />
  </div>
</div>

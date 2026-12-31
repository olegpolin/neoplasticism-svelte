<script lang="ts">
  import type { Component } from 'svelte';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import SearchIcon from '@lucide/svelte/icons/search';
  import { goto } from '$app/navigation';
  import Seo from '#lib/components/seo.svelte';
  import { componentGroups, components } from '#lib/navigation.js';
  import type { PageProps, Snapshot } from './$types';

  type Item = (typeof components)[number];

  let { data }: PageProps = $props();

  const demos = import.meta.glob<Component>('./*/demo.svelte', { import: 'default' });

  // The place and color of each group, and the columns of its list. The heaviest line is above the last row.
  const planes: Record<string, [plane: string, list: string]> = {
    Forms: ['tone-destructive lg:row-span-2 lg:row-start-2', 'columns-2'],
    Actions: ['bg-tint lg:col-span-2 lg:col-start-3 lg:row-start-2', 'columns-2'],
    Overlays: ['bg-background lg:col-span-2 lg:col-start-3 lg:row-start-3', 'columns-2'],
    Navigation: ['tone-accent lg:col-start-3 lg:row-start-4 lg:border-t-6', 'max-lg:columns-2'],
    Content: ['bg-card lg:col-start-2 lg:row-start-4 lg:border-t-6', 'columns-2 sm:columns-3'],
    Feedback: ['bg-tint lg:row-start-4 lg:border-t-6', 'columns-2'],
    Chat: ['tone-primary lg:col-start-4 lg:row-start-4 lg:border-t-6', 'max-lg:columns-2'],
  };

  let query = $state('');
  const needle = $derived(query.trim().toLowerCase());
  const position = ({ title }: Item) => title.toLowerCase().indexOf(needle);
  const found = $derived(
    components.filter((item) => position(item) >= 0).sort((a, b) => position(a) - position(b)),
  );

  function search(value: string) {
    query = value;
    if (needle && found.length) show(found[0]);
  }

  // Keeps the search when going back to this page.
  export const snapshot: Snapshot<string> = { capture: () => query, restore: search };

  let pointed = $state.raw<{ item: Item; Demo: Component }>();
  const shown = $derived(
    pointed ?? { item: components.find(({ title }) => title === 'Calendar')!, Demo: data.Calendar },
  );
  let latest: Item | undefined;
  let timeout: ReturnType<typeof setTimeout>;

  // Keeps the last example until the next one is there.
  async function show(item: Item) {
    latest = item;
    const Demo = await demos[`.${item.href.replace('/docs/components', '')}/demo.svelte`]();
    if (item === latest) pointed = { item, Demo };
  }

  // A tall example is scaled down, so that the planes keep their size.
  let room = $state(0);
  let height = $state(0);
</script>

<Seo title="Components" description="{components.length} components, by what they are for." />

<div
  class="grid gap-0.75 bg-border lg:grid-cols-[27%_minmax(0,1fr)_15%_14.5%] lg:grid-rows-[minmax(5.5rem,auto)_auto_minmax(12.5rem,1fr)_auto]"
>
  <h1
    class="flex items-end bg-card px-5 pt-14 pb-4 text-5xl/none font-medium tracking-tighter wrap-anywhere min-[23rem]:text-[3.35rem]/none lg:pt-0 lg:text-[2.75rem]/none xl:text-[3.25rem]/none min-[88rem]:text-6xl/none"
  >
    Components
  </h1>
  <form
    role="search"
    class="bg-background lg:col-span-3"
    onsubmit={(e) => {
      e.preventDefault();
      if (needle && found.length) goto(found[0].href);
    }}
  >
    <label
      class="flex h-full min-h-16 items-center gap-3 px-5 text-xl -outline-offset-6 has-focus-visible:outline-2"
    >
      <SearchIcon class="size-5 shrink-0" />
      <span class="sr-only">Find a component</span>
      <input
        bind:value={() => query, search}
        placeholder="Find a component"
        autocomplete="off"
        class="h-full min-w-0 flex-1 outline-none placeholder:text-muted-foreground"
      />
      <span role="status" class="text-base text-muted-foreground">
        {needle ? `${found.length || 'None'} found` : ''}
      </span>
    </label>
  </form>
  <!-- The biggest plane shows the component that is pointed at. -->
  <div class="flex flex-col bg-card max-lg:hidden lg:col-start-2 lg:row-span-2 lg:row-start-2">
    <div class="relative flex-1">
      <div
        inert
        class="absolute inset-x-4 top-8 bottom-2 flex items-center max-xl:[zoom:0.85] xl:inset-x-8"
        bind:clientHeight={room}
      >
        <div
          class="flex w-full shrink-0 justify-center"
          bind:clientHeight={height}
          style:scale={Math.min(1, room / height || 1)}
        >
          <shown.Demo />
        </div>
      </div>
    </div>
    <a
      href={shown.item.href}
      class="flex w-fit items-center gap-3 p-5 text-2xl font-medium underline-offset-4 hover:underline hover:decoration-2 focus-visible:-outline-offset-6"
    >
      {shown.item.title}
      <ArrowRightIcon class="size-6" />
    </a>
  </div>
  {#each componentGroups as { title, items } (title)}
    {const [plane, list] = $derived(planes[title])}
    <!-- Matches come first. The others keep their room, so that the planes keep their size. -->
    {const sorted = $derived(
      items.toSorted((a, b) => Number(found.includes(b)) - Number(found.includes(a))),
    )}
    {const empty = $derived(!found.includes(sorted[0]))}
    <section
      aria-label={title}
      class={['border-border p-5 lg:max-xl:p-4 lg:max-xl:text-sm', plane, empty && 'max-lg:hidden']}
    >
      <h2 class={['mb-2 text-xl font-medium', empty && 'invisible']}>{title}</h2>
      <ul class={['gap-4', list]}>
        {#each sorted as item (item.href)}
          <li class={['break-inside-avoid', !found.includes(item) && 'max-lg:hidden lg:invisible']}>
            <a
              href={item.href}
              onpointerenter={(e) => {
                if (e.pointerType === 'mouse') timeout = setTimeout(show, 100, item);
              }}
              onpointerleave={() => clearTimeout(timeout)}
              onfocus={() => show(item)}
              class={[
                'flex min-h-10 w-fit items-center underline-offset-4 hover:underline hover:decoration-2 lg:min-h-6.5',
                item === shown.item && 'lg:underline lg:decoration-2',
              ]}
            >
              {item.title}
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>

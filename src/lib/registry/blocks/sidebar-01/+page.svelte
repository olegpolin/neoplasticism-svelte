<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from './app-sidebar.svelte';

  const id = $props.id();
  const tasks = $state([
    { title: 'Choose the paper', done: true },
    { title: 'Set the titles', done: true },
    { title: 'Proof the red', done: false },
    { title: 'Book the printer', done: false },
    { title: 'Send the invitations', done: false },
  ]);
  const files = ['poster-1.pdf', 'poster-2.pdf', 'colors.csv'];
</script>

<Sidebar.Provider>
  <AppSidebar />
  <!-- The lines are the background showing through the gaps, so cells next to each other share one. -->
  <Sidebar.Inset class="min-w-0 gap-0.75 bg-border">
    <header class="flex h-14 shrink-0 gap-0.75">
      <div class="flex min-w-0 flex-1 items-center gap-3 bg-card px-3">
        <Sidebar.Trigger />
        <Breadcrumb.Root>
          <Breadcrumb.List class="flex-nowrap">
            <Breadcrumb.Item class="max-sm:hidden">
              <Breadcrumb.Link href="#">Projects</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Separator class="max-sm:hidden" />
            <Breadcrumb.Item><Breadcrumb.Page>Poster series</Breadcrumb.Page></Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
      </div>
      <Button variant="outline" size="cell" class="flex-none">Share <ArrowUpRightIcon /></Button>
    </header>
    <div class="grid flex-1 grid-cols-6 gap-0.75 lg:grid-rows-[1fr_auto_auto_6rem]">
      <h1
        class="col-span-6 bg-card p-6 text-5xl font-medium tracking-tighter sm:text-7xl lg:col-span-4"
      >
        Poster series
      </h1>
      <div
        class="col-span-6 flex flex-col justify-between gap-12 tone-primary p-6 lg:col-span-2 lg:row-span-2"
      >
        <p class="text-lg/6 font-medium">Until print</p>
        <p class="text-7xl font-medium tracking-tighter">12 days</p>
      </div>
      <div class="bg-muted"></div>
      <p class="col-span-5 bg-card p-6 text-lg/7 text-pretty lg:col-span-3">
        Three posters for the winter program, printed in two colors on 120 gram paper.
      </p>
      <section class="col-span-6 flex flex-col gap-6 bg-card p-6 lg:col-span-3 lg:row-span-2">
        <div>
          <h2 class="text-lg/6 font-medium">Tasks</h2>
          <p class="text-sm text-muted-foreground">
            {tasks.filter((task) => task.done).length} of {tasks.length} done
          </p>
        </div>
        <Field.Group class="gap-4">
          {#each tasks as task, i (task.title)}
            <Field.Field orientation="horizontal">
              <Checkbox id="task-{i}-{id}" bind:checked={task.done} />
              <Field.Label for="task-{i}-{id}" class="font-normal">{task.title}</Field.Label>
            </Field.Field>
          {/each}
        </Field.Group>
      </section>
      <section class="col-span-6 bg-card p-6 lg:col-span-3">
        <h2 class="text-lg/6 font-medium">Files</h2>
        <ul class="mt-2 divide-y divide-foreground/15 text-sm">
          {#each files as file (file)}
            <li class="flex h-12 items-center">{file}</li>
          {/each}
        </ul>
      </section>
      <div class="h-24 tone-accent max-lg:col-span-2"></div>
      <div class="col-span-4 bg-card lg:col-span-2"></div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>

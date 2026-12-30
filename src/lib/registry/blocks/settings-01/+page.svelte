<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';

  const pages = ['General', 'Members', 'Billing', 'Security'];
  const notifications = [
    {
      name: 'comments',
      title: 'Comments',
      description: 'When someone replies to you.',
      checked: true,
    },
    {
      name: 'invoices',
      title: 'Invoices',
      description: 'On the first day of the month.',
      checked: true,
    },
    { name: 'news', title: 'Product news', description: 'At most once a month.', checked: false },
  ];

  const id = $props.id();
</script>

<!-- The lines are the background showing through the gaps, so cells next to each other share one. -->
<main
  class="grid min-h-svh gap-0.75 bg-border lg:grid-cols-[1fr_2fr_1fr] lg:grid-rows-[auto_auto_auto_auto_auto_1fr]"
>
  <h1 class="bg-card p-6 text-5xl font-medium tracking-tighter sm:text-7xl lg:col-span-2">
    Settings
  </h1>
  <div class="bg-muted max-lg:hidden"></div>

  <nav aria-label="Settings" class="grid grid-cols-2 gap-0.75 sm:grid-cols-4 lg:col-span-2">
    {#each pages as page (page)}
      <Button
        variant="outline"
        size="cell"
        class="aria-[current]:tone-accent"
        href="#"
        aria-current={page === 'General' ? 'page' : undefined}
      >
        {page}
      </Button>
    {/each}
  </nav>
  <div class="bg-card max-lg:hidden"></div>

  <form class="contents">
    <div class="bg-card p-6">
      <h2 class="text-lg/6 font-medium">Workspace</h2>
      <p class="text-sm text-muted-foreground">Shown on invoices and receipts.</p>
    </div>
    <Field.Group class="bg-card p-6">
      <Field.Field>
        <Field.Label for="name-{id}">Name</Field.Label>
        <Input id="name-{id}" value="Studio Utrecht" required />
      </Field.Field>
      <Field.Field>
        <Field.Label for="email-{id}">Billing email</Field.Label>
        <Input id="email-{id}" type="email" value="billing@example.com" required />
      </Field.Field>
      <Field.Field>
        <Field.Label for="address-{id}">Address</Field.Label>
        <Textarea id="address-{id}" placeholder="Street, number, city" />
      </Field.Field>
    </Field.Group>
    <div class="flex flex-col justify-between gap-12 tone-primary p-6 lg:row-span-2">
      <div>
        <h2 class="text-lg/6 font-medium">Team plan</h2>
        <p class="text-sm">5 of 8 seats in use</p>
      </div>
      <div>
        <p class="text-7xl font-medium tracking-tighter">$96</p>
        <p class="text-sm">per month</p>
      </div>
    </div>

    <div class="bg-card p-6">
      <h2 class="text-lg/6 font-medium">Notifications</h2>
      <p class="text-sm text-muted-foreground">Sent to the billing email.</p>
    </div>
    <Field.Group class="bg-card p-6">
      {#each notifications as { name, title, description, checked } (name)}
        <Field.Field orientation="horizontal">
          <Field.Content>
            <Field.Label for="{name}-{id}">{title}</Field.Label>
            <Field.Description>{description}</Field.Description>
          </Field.Content>
          <Switch id="{name}-{id}" {checked} />
        </Field.Field>
      {/each}
    </Field.Group>

    <div class="bg-card max-lg:hidden"></div>
    <Button type="submit" size="cell" class="text-lg">Save changes</Button>
    <Button type="reset" variant="outline" size="cell" class="text-lg">Discard</Button>
  </form>

  <div class="tone-destructive p-6">
    <h2 class="text-lg/6 font-medium">Danger zone</h2>
  </div>
  <div class="flex flex-wrap items-start justify-between gap-4 bg-card p-6 text-sm lg:col-span-2">
    <p>Deleting the workspace removes its projects and files for all 5 members.</p>
    <AlertDialog.Root>
      <AlertDialog.Trigger>
        {#snippet child({ props })}
          <Button variant="destructive" {...props}>Delete workspace</Button>
        {/snippet}
      </AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete Studio Utrecht?</AlertDialog.Title>
          <AlertDialog.Description>
            All projects and files are lost. You can't undo this.
          </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action variant="destructive">Delete</AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  </div>
</main>

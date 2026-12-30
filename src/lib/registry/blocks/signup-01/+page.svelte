<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  const id = $props.id();
</script>

<!-- Every field is a cell. The lines are the background showing through the gaps. -->
<main class="grid min-h-svh gap-0.75 bg-border lg:grid-cols-[1fr_2fr] xl:grid-cols-[1fr_2fr_6rem]">
  <form class="grid gap-0.75 sm:grid-cols-2 lg:order-1 lg:grid-rows-[1fr_auto_auto_auto_6rem]">
    <h1 class="bg-card p-6 text-5xl font-medium tracking-tighter sm:col-span-2 sm:text-7xl">
      Create an account
    </h1>
    <Field.Field class="bg-card p-6">
      <Field.Label for="first-name-{id}">First name</Field.Label>
      <Input id="first-name-{id}" autocomplete="given-name" required />
    </Field.Field>
    <Field.Field class="bg-card p-6">
      <Field.Label for="last-name-{id}">Last name</Field.Label>
      <Input id="last-name-{id}" autocomplete="family-name" required />
    </Field.Field>
    <Field.Field class="bg-card p-6 sm:col-span-2">
      <Field.Label for="email-{id}">Email</Field.Label>
      <Input
        id="email-{id}"
        type="email"
        autocomplete="email"
        placeholder="you@example.com"
        required
      />
    </Field.Field>
    <Field.Field class="bg-card p-6">
      <Field.Label for="password-{id}">Password</Field.Label>
      <Input
        id="password-{id}"
        type="password"
        autocomplete="new-password"
        minlength={8}
        aria-describedby="password-hint-{id}"
        required
      />
    </Field.Field>
    <p
      id="password-hint-{id}"
      class="flex items-end bg-card p-6 pb-7.5 text-sm text-muted-foreground max-sm:hidden"
    >
      At least 8 characters.
    </p>
    <Field.Field orientation="horizontal" class="bg-card p-6">
      <Checkbox id="terms-{id}" required />
      <Field.Label for="terms-{id}" class="font-normal">I agree to the terms</Field.Label>
    </Field.Field>
    <Button type="submit" size="cell" class="h-24 text-lg">
      Create account <ArrowRightIcon />
    </Button>
  </form>
  <div class="grid grid-rows-[1fr_6rem] gap-0.75">
    <div class="flex min-h-64 flex-col justify-between gap-6 tone-accent p-6">
      <p class="text-lg/6 font-medium">Studio Utrecht</p>
      <p class="text-3xl font-medium text-balance">Free for 30 days. No card needed.</p>
    </div>
    <Button variant="outline" size="cell" class="text-lg" href="#">
      Log in instead <ArrowRightIcon />
    </Button>
  </div>
  <div class="order-2 grid grid-rows-[1fr_2fr_6rem] gap-0.75 max-xl:hidden">
    <div class="bg-card"></div>
    <div class="bg-muted"></div>
    <div class="tone-destructive"></div>
  </div>
</main>

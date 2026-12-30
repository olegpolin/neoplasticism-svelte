<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import KeyIcon from '@lucide/svelte/icons/key-round';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  const id = $props.id();
</script>

<!-- The lines are the background showing through the gaps, so cells next to each other share one. -->
<main
  class="grid min-h-svh gap-0.75 bg-border max-md:grid-rows-[auto_1fr] md:grid-cols-[22rem_1fr] lg:grid-cols-[28rem_1fr]"
>
  <form class="flex flex-col gap-0.75">
    <h1 class="bg-card p-6 text-5xl font-medium tracking-tighter md:pb-20 lg:text-6xl">
      Welcome back
    </h1>
    <Field.Group class="grow justify-end bg-card p-6">
      <Field.Field>
        <Field.Label for="email-{id}">Email</Field.Label>
        <Input
          id="email-{id}"
          type="email"
          autocomplete="email"
          placeholder="you@example.com"
          required
        />
      </Field.Field>
      <Field.Field>
        <div class="flex justify-between">
          <Field.Label for="password-{id}">Password</Field.Label>
          <Button variant="link" href="#" class="h-6 border-x-0 px-0 text-xs">Forgot it?</Button>
        </div>
        <Input id="password-{id}" type="password" autocomplete="current-password" required />
      </Field.Field>
    </Field.Group>
    <Button variant="outline" size="cell" class="flex-none">Use a passkey <KeyIcon /></Button>
    <Button type="submit" size="cell" class="h-24 flex-none text-lg">
      Log in <ArrowRightIcon />
    </Button>
  </form>
  <div class="grid grid-cols-[1fr_6rem] grid-rows-[1fr_6rem] gap-0.75">
    <div class="col-span-2 tone-destructive p-6 text-lg/6 font-medium">Studio Utrecht</div>
    <Button variant="outline" size="cell" class="text-lg" href="#">
      Create an account <ArrowRightIcon />
    </Button>
    <div class="tone-accent"></div>
  </div>
</main>

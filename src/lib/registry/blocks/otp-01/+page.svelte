<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
  import { Label } from '#lib/components/ui/label/index.js';

  const id = $props.id();
  let code = $state('');
</script>

<!-- The six digits are cells of the page. The next one to fill is yellow. -->
<main class="min-h-svh bg-border">
  <form class="grid min-h-svh grid-rows-[1fr_auto_6rem] gap-0.75">
    <div class="grid gap-0.75 max-md:grid-rows-[auto_1fr] md:grid-cols-3">
      <div class="flex flex-col justify-between gap-12 bg-card p-6 max-md:order-last md:col-span-2">
        <div>
          <h1 class="text-5xl font-medium tracking-tighter sm:text-7xl">Check your email</h1>
          <p class="mt-4 text-lg/7">We sent a code to you@example.com.</p>
        </div>
        <Label for="code-{id}" class="text-lg/6">Enter the 6 digits</Label>
      </div>
      <div class="min-h-24 tone-primary p-6 text-lg/6 font-medium">Studio Utrecht</div>
    </div>
    <InputOTP.Root
      bind:value={code}
      inputId="code-{id}"
      maxlength={6}
      autocomplete="one-time-code"
      required
    >
      {#snippet children({ cells })}
        <InputOTP.Group class="grow gap-0.75">
          {#each cells as cell, i (i)}
            <InputOTP.Slot
              {cell}
              class={[
                'ms-0 aspect-square h-auto max-h-60 w-auto flex-1 border-0 text-4xl data-[active=true]:outline-2 data-[active=true]:-outline-offset-6 data-[active=true]:outline-current sm:text-7xl',
                i === code.length && 'bg-accent text-accent-foreground',
              ]}
            />
          {/each}
        </InputOTP.Group>
      {/snippet}
    </InputOTP.Root>
    <div class="grid grid-cols-[1fr_1fr] gap-0.75 md:grid-cols-[6rem_1fr_1fr]">
      <div class="tone-destructive max-md:hidden"></div>
      <Button variant="outline" size="cell" class="text-lg">Send a new code</Button>
      <Button type="submit" size="cell" class="text-lg">Verify <ArrowRightIcon /></Button>
    </div>
  </form>
</main>

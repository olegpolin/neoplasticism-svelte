<script lang="ts">
  import { MediaQuery } from 'svelte/reactivity';
  import { toast } from 'svelte-sonner';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';

  const deliveryTimes = [
    {
      value: 'asap',
      id: 'delivery-asap',
      label: 'As soon as possible',
      description: '25–35 min · Driver assigned now',
      badge: 'Fastest',
    },
    {
      value: '5-00',
      id: 'delivery-5-00',
      label: '5:00 PM – 5:15 PM',
      description: 'Prep starts at 4:45 PM',
    },
    {
      value: '5-30',
      id: 'delivery-5-30',
      label: '5:30 PM – 5:45 PM',
      description: "Good if you're heading home",
    },
    {
      value: '6-00',
      id: 'delivery-6-00',
      label: '6:00 PM – 6:15 PM',
      description: 'Most popular · High demand',
    },
    {
      value: '6-30',
      id: 'delivery-6-30',
      label: '6:30 PM – 6:45 PM',
      description: 'Last slot before the kitchen closes',
    },
  ];

  let open = $state(false);
  let deliveryTime = $state('asap');
  const isMobile = new MediaQuery('max-width: 767px');

  function handleConfirm() {
    const selected = deliveryTimes.find((time) => time.value === deliveryTime);

    if (!selected) {
      return;
    }

    open = false;
    toast('Delivery time confirmed', {
      description: selected.label,
    });
  }
</script>

<Drawer.Root bind:open direction={isMobile.current ? 'bottom' : 'right'}>
  <Drawer.Trigger class={buttonVariants({ variant: 'outline' })}>Open drawer</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Pick a delivery time</Drawer.Title>
      <Drawer.Description>Choose when your order should arrive.</Drawer.Description>
    </Drawer.Header>
    <div class="flex-1 overflow-y-auto p-6">
      <RadioGroup.Root bind:value={deliveryTime} aria-label="Delivery time">
        {#each deliveryTimes as time (time.value)}
          <Field.Label for={time.id}>
            <Field.Field orientation="horizontal" role="presentation">
              <Field.Content>
                <Field.Title class="flex items-center gap-2">
                  {time.label}
                  {#if time.badge}
                    <Badge variant="secondary">{time.badge}</Badge>
                  {/if}
                </Field.Title>
                <Field.Description>{time.description}</Field.Description>
              </Field.Content>
              <RadioGroup.Item value={time.value} id={time.id} />
            </Field.Field>
          </Field.Label>
        {/each}
      </RadioGroup.Root>
    </div>
    <Drawer.Footer>
      <Drawer.Close class={buttonVariants({ variant: 'outline' })}>Cancel</Drawer.Close>
      <Button onclick={handleConfirm}>Confirm time</Button>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>

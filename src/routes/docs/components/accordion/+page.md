---
title: Accordion
description: A vertically stacked set of interactive headings that each reveal a section of content.
doc: https://bits-ui.com/docs/components/accordion
api: https://bits-ui.com/docs/components/accordion#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" value="shipping" class="max-w-lg">
  <Accordion.Item value="shipping">
    <Accordion.Trigger>What are your shipping options?</Accordion.Trigger>
    <Accordion.Content>
      We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on
      international orders.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.Trigger>What is your return policy?</Accordion.Trigger>
    <Accordion.Content>
      Returns accepted within 30 days. Items must be unused and in original packaging. Refunds
      processed within 5-7 business days.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="support">
    <Accordion.Trigger>How can I contact customer support?</Accordion.Trigger>
    <Accordion.Content>
      Reach us via email, live chat, or phone. We respond within 24 hours during business days.
    </Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Installation

<InstallCommand name="accordion" />

## Usage

```svelte
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single">
  <Accordion.Item value="item-1">
    <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
    <Accordion.Content>Yes. It adheres to the WAI-ARIA design pattern.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Basic

A basic accordion that shows one item at a time. The first item is open by default.

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';

  const items = [
    {
      value: 'item-1',
      trigger: 'How do I reset my password?',
      content:
        "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours."
    },
    {
      value: 'item-2',
      trigger: 'Can I change my subscription plan?',
      content:
        'Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.'
    },
    {
      value: 'item-3',
      trigger: 'What payment methods do you accept?',
      content:
        'We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.'
    }
  ];
</script>

<Accordion.Root type="single" value="item-1" class="max-w-lg">
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.Trigger>{item.trigger}</Accordion.Trigger>
      <Accordion.Content>{item.content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>
```

## Multiple

Use `type="multiple"` to allow multiple items to be open at the same time.

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';

  const items = [
    {
      value: 'notifications',
      trigger: 'Notification settings',
      content:
        'Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.'
    },
    {
      value: 'privacy',
      trigger: 'Privacy and security',
      content:
        'Control your privacy settings and security preferences. Enable two-factor authentication, manage connected devices, review active sessions, and configure data sharing preferences. You can also download your data or delete your account.'
    },
    {
      value: 'billing',
      trigger: 'Billing and subscription',
      content:
        'View your current plan, payment history, and upcoming invoices. Update your payment method, change your subscription tier, or cancel your subscription.'
    }
  ];
</script>

<Accordion.Root type="multiple" value={['notifications']} class="max-w-lg">
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.Trigger>{item.trigger}</Accordion.Trigger>
      <Accordion.Content>{item.content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>
```

## Disabled

Use the `disabled` prop on `Accordion.Item` to disable individual items.

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" class="max-w-lg">
  <Accordion.Item value="item-1">
    <Accordion.Trigger>Can I access my account history?</Accordion.Trigger>
    <Accordion.Content>
      Yes, you can view your complete account history including all transactions, plan changes, and
      support tickets in the Account History section of your dashboard.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="item-2" disabled>
    <Accordion.Trigger>Premium feature information</Accordion.Trigger>
    <Accordion.Content>
      This section contains information about premium features. Upgrade your plan to access this
      content.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="item-3">
    <Accordion.Trigger>How do I update my email address?</Accordion.Trigger>
    <Accordion.Content>
      You can update your email address in your account settings. You'll receive a verification
      email at your new address to confirm the change.
    </Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Card

Place the `Accordion.Root` directly in a `Card.Root`. Its items become cells of the card.

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const items = [
    {
      value: 'accessible',
      trigger: 'Is it accessible?',
      content: 'Yes. It follows the WAI-ARIA pattern and works from the keyboard.'
    },
    {
      value: 'colors',
      trigger: 'Can I change the colors?',
      content: 'Yes. Every color is a CSS variable in your own project.'
    },
    {
      value: 'code',
      trigger: 'Do I own the code?',
      content: 'Yes. The components are copied into your project, so edit them freely.'
    }
  ];
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header class="tone-primary">
    <Card.Title>Questions</Card.Title>
    <Card.Description>What people ask before they install.</Card.Description>
  </Card.Header>
  <Accordion.Root type="single" value="accessible">
    {#each items as item (item.value)}
      <Accordion.Item value={item.value}>
        <Accordion.Trigger>{item.trigger}</Accordion.Trigger>
        <Accordion.Content>{item.content}</Accordion.Content>
      </Accordion.Item>
    {/each}
  </Accordion.Root>
</Card.Root>
```

<script lang="ts">
  import ChartIcon from '@lucide/svelte/icons/chart-column';
  import PackageIcon from '@lucide/svelte/icons/package';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import TagIcon from '@lucide/svelte/icons/tag';
  import UserIcon from '@lucide/svelte/icons/user';
  import UsersIcon from '@lucide/svelte/icons/users';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const pages = [
    { title: 'Sales', url: '#', icon: ChartIcon, isActive: true },
    { title: 'Orders', url: '#', icon: PackageIcon },
    { title: 'Products', url: '#', icon: TagIcon },
    { title: 'Customers', url: '#', icon: UsersIcon },
  ];
  const account = [
    { title: 'Settings', url: '#', icon: SettingsIcon },
    { title: 'Anna Berg', url: '#', icon: UserIcon },
  ];
</script>

{#snippet menu(items: { title: string; url: string; icon: typeof ChartIcon; isActive?: boolean }[])}
  <Sidebar.Menu class="divide-y-3 divide-sidebar-border">
    {#each items as item (item.title)}
      <Sidebar.MenuItem>
        <Sidebar.MenuButton
          size="lg"
          class="px-5"
          isActive={item.isActive}
          tooltipContent={item.title}
        >
          {#snippet child({ props })}
            <a href={item.url} aria-current={item.isActive ? 'page' : undefined} {...props}>
              <item.icon />
              <span>{item.title}</span>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    {/each}
  </Sidebar.Menu>
{/snippet}

<Sidebar.Root collapsible="icon">
  <Sidebar.Header>
    <nav aria-label="Main">{@render menu(pages)}</nav>
  </Sidebar.Header>
  <Sidebar.Content />
  <Sidebar.Footer>
    <nav aria-label="Account">{@render menu(account)}</nav>
  </Sidebar.Footer>
  <Sidebar.Rail />
</Sidebar.Root>

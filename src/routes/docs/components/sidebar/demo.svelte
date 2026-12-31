<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import HouseIcon from '@lucide/svelte/icons/house';
  import InboxIcon from '@lucide/svelte/icons/inbox';
  import SearchIcon from '@lucide/svelte/icons/search';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import UserIcon from '@lucide/svelte/icons/user';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const pages = [
    { title: 'Home', icon: HouseIcon },
    { title: 'Inbox', icon: InboxIcon, badge: 12 },
    { title: 'Calendar', icon: CalendarIcon },
    { title: 'Search', icon: SearchIcon },
    { title: 'Settings', icon: SettingsIcon },
  ];

  let active = $state('Home');
</script>

<!-- The wrapper keeps the sidebar inside the example. In an app, leave out the wrapper and the height classes. -->
<div class="h-96 w-full overflow-hidden border-3 contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root collapsible="icon" class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              {#each pages as page (page.title)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton
                    isActive={active === page.title}
                    tooltipContent={page.title}
                    onclick={() => (active = page.title)}
                  >
                    <page.icon />
                    <span>{page.title}</span>
                  </Sidebar.MenuButton>
                  {#if page.badge}
                    <Sidebar.MenuBadge>{page.badge}</Sidebar.MenuBadge>
                  {/if}
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Footer>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton size="lg" class="px-5" tooltipContent="Anna Berg">
              <UserIcon />
              <span>Anna Berg</span>
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Footer>
      <Sidebar.Rail />
    </Sidebar.Root>
    <Sidebar.Inset>
      <div class="flex h-14.75 items-center gap-2 border-b-3 bg-card px-3">
        <Sidebar.Trigger />
        <span class="text-sm font-medium">{active}</span>
      </div>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>

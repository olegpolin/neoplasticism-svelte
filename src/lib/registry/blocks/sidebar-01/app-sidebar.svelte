<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
  import FolderIcon from '@lucide/svelte/icons/folder';
  import HouseIcon from '@lucide/svelte/icons/house';
  import InboxIcon from '@lucide/svelte/icons/inbox';
  import UserIcon from '@lucide/svelte/icons/user';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  type Item = {
    title: string;
    url: string;
    icon: typeof HouseIcon;
    badge?: number;
    isActive?: boolean;
  };

  const groups: { title: string; items: Item[] }[] = [
    {
      title: 'Workspace',
      items: [
        { title: 'Home', url: '#', icon: HouseIcon },
        { title: 'Inbox', url: '#', icon: InboxIcon, badge: 4 },
        { title: 'Calendar', url: '#', icon: CalendarIcon },
      ],
    },
    {
      title: 'Projects',
      items: [
        { title: 'Poster series', url: '#', icon: FolderIcon, isActive: true },
        { title: 'Spring catalog', url: '#', icon: FolderIcon },
        { title: 'Reading room', url: '#', icon: FolderIcon },
      ],
    },
  ];
  const workspaces = ['Studio Utrecht', 'Print shop'];

  let workspace = $state(workspaces[0]);
</script>

<Sidebar.Root collapsible="icon">
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            {#snippet child({ props })}
              <Sidebar.MenuButton size="lg" {...props}>
                <span
                  class="flex size-8 shrink-0 items-center justify-center bg-primary font-medium text-primary-foreground"
                >
                  {workspace[0]}
                </span>
                <span class="font-medium">{workspace}</span>
                <ChevronsUpDownIcon class="ms-auto" />
              </Sidebar.MenuButton>
            {/snippet}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content align="start" class="w-60">
            <DropdownMenu.RadioGroup bind:value={workspace}>
              {#each workspaces as name (name)}
                <DropdownMenu.RadioItem value={name}>{name}</DropdownMenu.RadioItem>
              {/each}
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    <nav aria-label="Main">
      {#each groups as group (group.title)}
        <Sidebar.Group>
          <Sidebar.GroupLabel>{group.title}</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              {#each group.items as item (item.title)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton isActive={item.isActive} tooltipContent={item.title}>
                    {#snippet child({ props })}
                      <a
                        href={item.url}
                        aria-current={item.isActive ? 'page' : undefined}
                        {...props}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    {/snippet}
                  </Sidebar.MenuButton>
                  {#if item.badge}
                    <Sidebar.MenuBadge>{item.badge}</Sidebar.MenuBadge>
                  {/if}
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      {/each}
    </nav>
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

---
title: Sidebar
description: A composable, themeable and customizable sidebar component.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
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
    { title: 'Settings', icon: SettingsIcon }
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
```

A sidebar holds the main navigation of an app. This one collapses to icons or slides away, turns into a sheet on small screens, and toggles with a button, a rail or a keyboard shortcut.

## Installation

<InstallCommand name="sidebar" />

## Usage

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from '#lib/components/app-sidebar.svelte';

  let { children } = $props();
</script>

<Sidebar.Provider>
  <AppSidebar />
  <main>
    <Sidebar.Trigger />
    {@render children?.()}
  </main>
</Sidebar.Provider>
```

```svelte title="src/lib/components/app-sidebar.svelte"
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Root>
  <Sidebar.Header />
  <Sidebar.Content>
    <Sidebar.Group />
    <Sidebar.Group />
  </Sidebar.Content>
  <Sidebar.Footer />
</Sidebar.Root>
```

## Structure

- **Sidebar.Provider** — Handles collapsible state and provides sidebar context to child components.
- **Sidebar.Root** — The main collapsible sidebar panel.
- **Sidebar.Header** — Sticky at the top; use for branding, titles, or workspace switchers.
- **Sidebar.Footer** — Sticky at the bottom; use for user menus, settings, or actions.
- **Sidebar.Content** — Scrollable region between the header and footer.
- **Sidebar.Group** — Groups related navigation with optional label, action, and content areas.
- **Sidebar.Menu** / **Sidebar.MenuItem** — Menu structure for links, badges, actions, and nested submenus.
- **Sidebar.Rail** — A thin edge along the sidebar that toggles it.
- **Sidebar.Inset** — Wraps main content when using the `inset` variant.
- **Sidebar.Trigger** — Control that toggles the sidebar open or collapsed.

## Sidebar.Provider

The `Sidebar.Provider` component is used to provide the sidebar context to the `Sidebar.Root` component. You should always wrap your application in a `Sidebar.Provider` component.

### Props

<div class="overflow-x-auto">

| Name           | Type                      | Description                                                                                                                             |
| -------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `open`         | `boolean`                 | Open state of the sidebar (bindable).                                                                                                   |
| `onOpenChange` | `(open: boolean) => void` | A callback fired _after_ the open state of the sidebar changes if uncontrolled, and _before_ the sidebar opens or closes if controlled. |

</div>

### Width

If you have a single sidebar in your application, you can use the `SIDEBAR_WIDTH`, `SIDEBAR_WIDTH_MOBILE` and `SIDEBAR_WIDTH_ICON` constants in `constants.ts` to set the width of the sidebar.

```ts title="src/lib/components/ui/sidebar/constants.ts"
export const SIDEBAR_WIDTH = '16rem';
export const SIDEBAR_WIDTH_MOBILE = '18rem';
export const SIDEBAR_WIDTH_ICON = '3.5rem';
```

For multiple sidebars in your application, you can use the `--sidebar-width` and `--sidebar-width-mobile` CSS variables in the `style` prop.

```svelte
<Sidebar.Provider style="--sidebar-width: 20rem; --sidebar-width-mobile: 20rem;">
  <Sidebar.Root />
</Sidebar.Provider>
```

### Keyboard Shortcut

The sidebar toggles with `cmd+b` on Mac and `ctrl+b` on Windows.

```ts title="src/lib/components/ui/sidebar/constants.ts"
export const SIDEBAR_KEYBOARD_SHORTCUT = 'b';
```

## Sidebar.Root

The main `Sidebar.Root` component used to render a collapsible sidebar.

### Props

<div class="overflow-x-auto">

| Property      | Type                              | Description                       |
| ------------- | --------------------------------- | --------------------------------- |
| `side`        | `left` or `right`                 | The side of the sidebar.          |
| `variant`     | `sidebar`, `floating`, or `inset` | The variant of the sidebar.       |
| `collapsible` | `offcanvas`, `icon`, or `none`    | Collapsible state of the sidebar. |

</div>

| Prop        | Description                                                  |
| ----------- | ------------------------------------------------------------ |
| `offcanvas` | A collapsible sidebar that slides in from the left or right. |
| `icon`      | A sidebar that collapses to icons.                           |
| `none`      | A non-collapsible sidebar.                                   |

> **Note:** If you use the `inset` variant, remember to wrap your main content in a `Sidebar.Inset` component.

```svelte
<Sidebar.Provider>
  <Sidebar.Root variant="inset" />
  <Sidebar.Inset>
    <main>
      {@render children?.()}
    </main>
  </Sidebar.Inset>
</Sidebar.Provider>
```

## useSidebar

The `useSidebar` function is used to control the sidebar. It returns a reactive class instance, so it _cannot_ be destructured. Additionally, it must be called during the lifecycle of the component.

```svelte
<script lang="ts">
  import { useSidebar } from '#lib/components/ui/sidebar/index.js';

  const sidebar = useSidebar();

  sidebar.state;
  sidebar.open;
  sidebar.setOpen(true);
  sidebar.openMobile;
  sidebar.setOpenMobile(true);
  sidebar.isMobile;
  sidebar.toggle();
</script>
```

<div class="overflow-x-auto">

| Property        | Type                      | Description                                   |
| --------------- | ------------------------- | --------------------------------------------- |
| `state`         | `expanded` or `collapsed` | The current state of the sidebar.             |
| `open`          | `boolean`                 | Whether the sidebar is open.                  |
| `setOpen`       | `(open: boolean) => void` | Sets the open state of the sidebar.           |
| `openMobile`    | `boolean`                 | Whether the sidebar is open on mobile.        |
| `setOpenMobile` | `(open: boolean) => void` | Sets the open state of the sidebar on mobile. |
| `isMobile`      | `boolean`                 | Whether the sidebar is on mobile.             |
| `toggle`        | `() => void`              | Toggles the sidebar. Desktop and mobile.      |

</div>

## Sidebar.Header

Use the `Sidebar.Header` component to add a sticky header to the sidebar. Its children are cells without padding: a menu button with `size="lg"` or a `Sidebar.Input` fills one.

```svelte title="src/lib/components/app-sidebar.svelte"
<Sidebar.Root>
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            {#snippet child({ props })}
              <Sidebar.MenuButton {...props} size="lg" class="px-5">
                <span>Select workspace</span>
                <ChevronDown class="ms-auto" />
              </Sidebar.MenuButton>
            {/snippet}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <span>Acme Inc</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
</Sidebar.Root>
```

## Sidebar.Footer

Use the `Sidebar.Footer` component to add a sticky footer to the sidebar.

```svelte
<Sidebar.Root>
  <Sidebar.Footer>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton>
          <User2 /> Username
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Footer>
</Sidebar.Root>
```

## Sidebar.Content

The `Sidebar.Content` component is used to wrap the content of the sidebar. This is where you add your `Sidebar.Group` components. It is scrollable.

```svelte
<Sidebar.Root>
  <Sidebar.Content>
    <Sidebar.Group />
    <Sidebar.Group />
  </Sidebar.Content>
</Sidebar.Root>
```

## Sidebar.Group

Use the `Sidebar.Group` component to create a section within the sidebar.

A `Sidebar.Group` has a `Sidebar.GroupLabel`, a `Sidebar.GroupContent` and an optional `Sidebar.GroupAction`.

```svelte
<Sidebar.Group>
  <Sidebar.GroupLabel>Application</Sidebar.GroupLabel>
  <Sidebar.GroupAction>
    <Plus /> <span class="sr-only">Add project</span>
  </Sidebar.GroupAction>
  <Sidebar.GroupContent></Sidebar.GroupContent>
</Sidebar.Group>
```

To make a `Sidebar.Group` collapsible, wrap it in a `Collapsible`.

```svelte
<Collapsible.Root open class="group/collapsible">
  <Sidebar.Group>
    <Sidebar.GroupLabel>
      {#snippet child({ props })}
        <Collapsible.Trigger {...props}>
          Help
          <Plus class="ms-auto group-data-[state=open]/collapsible:hidden" />
          <Minus class="ms-auto hidden group-data-[state=open]/collapsible:block" />
        </Collapsible.Trigger>
      {/snippet}
    </Sidebar.GroupLabel>
    <Collapsible.Content>
      <Sidebar.GroupContent />
    </Collapsible.Content>
  </Sidebar.Group>
</Collapsible.Root>
```

## Sidebar.Menu

The `Sidebar.Menu` component is used for building a menu within a `Sidebar.Group`.

```svelte
<Sidebar.Menu>
  {#each projects as project (project.name)}
    <Sidebar.MenuItem>
      <Sidebar.MenuButton>
        {#snippet child({ props })}
          <a href={project.url} {...props}>
            <project.icon />
            <span>{project.name}</span>
          </a>
        {/snippet}
      </Sidebar.MenuButton>
    </Sidebar.MenuItem>
  {/each}
</Sidebar.Menu>
```

## Sidebar.MenuButton

The `Sidebar.MenuButton` component is used to render a menu button within a `Sidebar.MenuItem`.

By default, the `Sidebar.MenuButton` renders a button but you can use the `child` snippet to render a different element such as an `<a>` tag.

Use the `isActive` prop to mark a menu item as active.

```svelte
<Sidebar.MenuButton isActive>
  {#snippet child({ props })}
    <a href="#top" {...props}>Home</a>
  {/snippet}
</Sidebar.MenuButton>
```

## Sidebar.MenuAction

The `Sidebar.MenuAction` component is used to render a menu action within a `Sidebar.MenuItem`.

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton>
    {#snippet child({ props })}
      <a href="#top" {...props}>
        <House />
        <span>Home</span>
      </a>
    {/snippet}
  </Sidebar.MenuButton>
  <Sidebar.MenuAction>
    <Plus /> <span class="sr-only">Add project</span>
  </Sidebar.MenuAction>
</Sidebar.MenuItem>
```

## Sidebar.MenuSub

The `Sidebar.MenuSub` component is used to render a submenu within a `Sidebar.Menu`.

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton />
  <Sidebar.MenuSub>
    <Sidebar.MenuSubItem>
      <Sidebar.MenuSubButton />
    </Sidebar.MenuSubItem>
  </Sidebar.MenuSub>
</Sidebar.MenuItem>
```

## Sidebar.MenuBadge

The `Sidebar.MenuBadge` component is used to render a badge within a `Sidebar.MenuItem`.

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton />
  <Sidebar.MenuBadge>24</Sidebar.MenuBadge>
</Sidebar.MenuItem>
```

## Sidebar.MenuSkeleton

The `Sidebar.MenuSkeleton` component is used to render a skeleton for a `Sidebar.Menu`.

```svelte
<Sidebar.Menu>
  {#each Array.from({ length: 5 }) as _, index (index)}
    <Sidebar.MenuItem>
      <Sidebar.MenuSkeleton />
    </Sidebar.MenuItem>
  {/each}
</Sidebar.Menu>
```

## Sidebar.Trigger

Use the `Sidebar.Trigger` component to render a button that toggles the sidebar.

```svelte
<Sidebar.Provider>
  <Sidebar.Root />
  <main>
    <Sidebar.Trigger />
  </main>
</Sidebar.Provider>
```

To use your own button, call `useSidebar` in a component inside the provider.

```svelte
<script lang="ts">
  import { useSidebar } from '#lib/components/ui/sidebar/index.js';

  const sidebar = useSidebar();
</script>

<button onclick={() => sidebar.toggle()}>Toggle Sidebar</button>
```

## Sidebar.Rail

The `Sidebar.Rail` component is used to render a rail within a `Sidebar.Root`. This rail can be used to toggle the sidebar.

```svelte
<Sidebar.Root>
  <Sidebar.Header />
  <Sidebar.Content>
    <Sidebar.Group />
  </Sidebar.Content>
  <Sidebar.Footer />
  <Sidebar.Rail />
</Sidebar.Root>
```

## Controlled Sidebar

Use `bind:open` to control the sidebar.

```svelte
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let open = $state(false);
</script>

<Sidebar.Provider bind:open>
  <Sidebar.Root />
</Sidebar.Provider>
```

## Theming

We use the following CSS variables to theme the sidebar.

```css
:root {
  --sidebar: #ffffff;
  --sidebar-foreground: #0b0b0c;
  --sidebar-primary: #1b3a98;
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: #f7c600;
  --sidebar-accent-foreground: #0b0b0c;
  --sidebar-border: #0b0b0c;
  --sidebar-ring: #1b3a98;
}

.dark {
  --sidebar: #1d1d1f;
  --sidebar-foreground: #f0f0ee;
  --sidebar-primary: #2c4ebb;
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: #efc111;
  --sidebar-accent-foreground: #0b0b0c;
  --sidebar-border: #000000;
  --sidebar-ring: #f0f0ee;
}
```

## Styling

Here are some tips for styling the sidebar based on different states.

```svelte
<Sidebar.Root collapsible="icon">
  <Sidebar.Content>
    <Sidebar.Group class="group-data-[collapsible=icon]:hidden" />
  </Sidebar.Content>
</Sidebar.Root>
```

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton />
  <Sidebar.MenuAction class="peer-data-[active=true]/menu-button:opacity-100" />
</Sidebar.MenuItem>
```

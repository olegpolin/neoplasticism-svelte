const pages = import.meta.glob<{ title: string; group: string }>(
  '/src/routes/docs/components/*/+page.md',
  {
    query: '?metadata',
    import: 'metadata',
    eager: true,
  },
);

export const components = Object.entries(pages)
  .map(([path, { title, group }]) => ({
    title,
    group,
    href: path.replace('/src/routes', '').replace('/+page.md', ''),
  }))
  .sort((a, b) => a.title.localeCompare(b.title, 'en'));

// Components by what they are for.
export const componentGroups = [
  'Forms',
  'Actions',
  'Overlays',
  'Feedback',
  'Content',
  'Navigation',
  'Chat',
].map((title) => ({ title, items: components.filter(({ group }) => group === title) }));

export const mainNav = [
  { title: 'Docs', href: '/docs' },
  { title: 'Components', href: '/docs/components' },
  { title: 'Blocks', href: '/blocks' },
  { title: 'Charts', href: '/charts' },
];

export const docsNav = [
  {
    title: 'Get started',
    items: [
      { title: 'Introduction', href: '/docs' },
      { title: 'Installation', href: '/docs/installation' },
      { title: 'Theming', href: '/docs/theming' },
      { title: 'Dark Mode', href: '/docs/dark-mode' },
      { title: 'CLI', href: '/docs/cli' },
      { title: 'Components', href: '/docs/components' },
    ],
  },
  ...componentGroups,
];

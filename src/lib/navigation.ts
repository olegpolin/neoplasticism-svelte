// Search also finds a page by its keywords.
type Page = { title: string; keywords?: string[] };
type Link = Page & { href: string };
type Group = { title: string; items: Link[] };

const pages = import.meta.glob<Page & { group: string }>('/src/routes/docs/components/*/+page.md', {
  query: '?metadata',
  import: 'metadata',
  eager: true,
});

export const components = Object.entries(pages)
  .map(([path, { title, keywords, group }]) => ({
    title,
    keywords,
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

export const examples: Group = {
  title: 'Examples',
  items: [
    { title: 'Blocks', href: '/blocks', keywords: ['dashboard', 'login', 'sign up', 'settings'] },
    {
      title: 'Charts',
      href: '/charts',
      keywords: ['area chart', 'bar chart', 'line chart', 'pie chart', 'radar chart', 'heatmap'],
    },
  ],
};

export const mainNav: Link[] = [
  { title: 'Docs', href: '/docs' },
  { title: 'Components', href: '/docs/components' },
  ...examples.items,
];

export const docsNav: Group[] = [
  {
    title: 'Get started',
    items: [
      { title: 'Introduction', href: '/docs' },
      { title: 'Installation', href: '/docs/installation' },
      { title: 'Theming', href: '/docs/theming', keywords: ['colors'] },
      { title: 'Dark Mode', href: '/docs/dark-mode' },
      { title: 'CLI', href: '/docs/cli' },
      { title: 'Components', href: '/docs/components' },
    ],
  },
  ...componentGroups,
];

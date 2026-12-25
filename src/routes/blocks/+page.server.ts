import { items } from '../../../registry.json';

export const load = () => ({
  blocks: items
    .filter(({ files }) => files.some(({ path }) => path.startsWith('src/lib/registry/blocks/')))
    .map(({ name, title = name, description = '', files }) => ({
      name,
      title,
      description,
      files: files.map(({ path }) => path),
    })),
});

import { items } from '../../../registry.json';

export const load = () => ({
  charts: items
    .filter(({ files }) => files.some(({ path }) => path.startsWith('src/lib/registry/charts/')))
    .map(({ name, title = name, description = '', files }) => ({
      name,
      title,
      description,
      path: files[0].path,
    })),
});

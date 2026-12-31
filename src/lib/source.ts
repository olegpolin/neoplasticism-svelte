const sources = import.meta.glob<string>('/src/lib/registry/{blocks,charts}/**', {
  query: '?raw',
  import: 'default',
});

// The code of a block or chart. It and the highlighter load when someone asks for it.
export async function loadSource(path: string) {
  const { highlightCode } = await import('#lib/registry/lib/highlighter.js');
  const code = await sources[`/${path}`]();
  return { code, lines: await highlightCode(code.trimEnd(), path.split('.').at(-1)!) };
}

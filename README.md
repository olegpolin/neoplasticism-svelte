# neoplasticism-svelte

[shadcn-svelte](https://shadcn-svelte.com) components in the style of De Stijl: straight lines, flat primary colors and plenty of white.

**[neoplasticism-svelte.flenze.com](https://neoplasticism-svelte.flenze.com)**

[![The home page, a composition of planes divided by black lines](static/showcase.png)](https://neoplasticism-svelte.flenze.com)

## Usage

In a SvelteKit project with [shadcn-svelte](https://shadcn-svelte.com/docs/installation), add the theme once:

```sh
npx shadcn-svelte@latest add https://neoplasticism-svelte.flenze.com/r/neoplasticism.json
```

Then add the components you need:

```sh
npx shadcn-svelte@latest add https://neoplasticism-svelte.flenze.com/r/button.json
```

The [installation guide](https://neoplasticism-svelte.flenze.com/docs/installation) covers the full setup.

## Developing

```sh
npm install
npm run dev
```

| Command                  | What it does                           |
| ------------------------ | -------------------------------------- |
| `npm run format`         | Formats the code with Oxfmt            |
| `npm run check`          | Checks types                           |
| `npm run registry:build` | Builds `registry.json` into `static/r` |
| `npm run build`          | Builds the registry and the site       |

Components live in `src/lib/registry/ui`, and their docs in `src/routes/docs/components`.

## License

[MIT](LICENSE)

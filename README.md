# Angular Three documentation

The documentation site for [Angular Three](https://angularthree.org), built with [Blume](https://blume.build), Astro, and Angular client islands.

## Development setup

This project uses [mise](https://mise.jdx.dev/) to manage Node.js and pnpm. The required versions are declared in [`mise.toml`](./mise.toml).

```shell
mise install
pnpm install --frozen-lockfile
pnpm dev
```

## Commands

| Command           | Action                                              |
| ----------------- | --------------------------------------------------- |
| `pnpm dev`        | Start the local Blume development server            |
| `pnpm check`      | Validate content and type-check the site            |
| `pnpm build`      | Build the static site to `dist/`                    |
| `pnpm preview`    | Preview the production build                        |
| `pnpm update-ngt` | Update the Angular Three packages used by the demos |

Site configuration lives in [`blume.config.ts`](./blume.config.ts), navigation in [`navigation.ts`](./navigation.ts), and documentation content in [`src/content/docs`](./src/content/docs).

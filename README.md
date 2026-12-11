# @befship/ui

English | [中文](./README.zh-CN.md)

**shadcn-style** React UI registry derived from the **Ant Design Open Source** Figma kit. Visual language follows the kit; source is copied into your app (you own and edit it). API shape is shadcn-like (React + Tailwind CSS + `class-variance-authority`), with Ant Design–familiar props where useful.

> This is **not** an npm runtime package. Install components with the [shadcn CLI](https://ui.shadcn.com/docs/cli) from the GitHub registry `befship/ui`.

## Use in another project

### Prerequisites

1. A React app with **Tailwind CSS v4**
2. A [`components.json`](https://ui.shadcn.com/docs/components-json) (run `npx shadcn@latest init` if you do not have one)
3. Access to this repo (private): authenticate once with GitHub CLI, or set `GH_TOKEN` / `GITHUB_TOKEN` in CI

```bash
gh auth login
```

### Install a component

```bash
npx shadcn@latest add befship/ui/button
npx shadcn@latest add befship/ui/table
npx shadcn@latest add befship/ui/styles   # theme CSS variables
```

Pin a branch, tag, or commit:

```bash
npx shadcn@latest add befship/ui/button#main
```

The CLI copies source into your project aliases (typically `@/components/ui`, `@/lib`, …) and installs npm deps listed on each item (`class-variance-authority`, Radix, …). Shared pieces such as `utils` and `icon` are pulled automatically via `registryDependencies`.

### Import locally

```tsx
import { Button } from "@/components/ui/button"
import { Table } from "@/components/ui/table"

export function Example() {
  return <Button variant="primary">Primary</Button>
}
```

Import the installed theme CSS from wherever `befship/ui/styles` wrote it (default target `src/styles/befship-ui.css`), e.g.:

```css
@import "./styles/befship-ui.css";
```

### Useful CLI commands

```bash
npx shadcn@latest list befship/ui
npx shadcn@latest search befship/ui --query table
npx shadcn@latest view befship/ui/button
npx shadcn@latest registry validate befship/ui
npx shadcn@latest add befship/ui/button --dry-run
```

Catalog: root [`registry.json`](./registry.json). Component docs for agents: [`llms.txt`](./llms.txt).

## Stack

| Layer | Choice |
| --- | --- |
| Components | React + TypeScript |
| Styling | Tailwind CSS v4 + CSS variables (`src/styles.css`) |
| Variants | `class-variance-authority` + `cn()` |
| Primitives | `@radix-ui/*` where needed |
| Distribution | shadcn GitHub registry (`befship/ui/<item>`) |
| Docs / demos | Storybook 8 |
| AI docs | `components/<name>/llm.txt` + [`llms.txt`](./llms.txt) |

## Layout

| Path | Purpose |
| --- | --- |
| `registry.json` | shadcn GitHub registry catalog (generated) |
| `scripts/generate-registry.mjs` | Rebuild `registry.json` from `src/components/ui` |
| `src/components/ui/` | Component source (copied into apps) |
| `src/lib/utils.ts` | `cn()` helper |
| `src/styles.css` | Theme tokens |
| `src/tokens/` | Typed color palettes |
| `src/icons/` | Icon glyph catalog (`registry.json` / `names.json`) |
| `stories/` | Storybook stories |
| `components/<name>/` | `llm.txt` + `meta.json` (Figma axes / tokens) |
| `figma/` | Optional page JSON exports used for generation |
| `.cursor/skills/antd-figma-to-shadcn/` | Agent skill: Figma page → component |

## Develop this kit

```bash
npm install
npm run storybook          # http://localhost:6006
npm run typecheck
npm run registry:generate  # refresh root registry.json
npm run build              # optional library build for local experiments
npm run extract:icons      # from Figma icon export → src/icons
```

### Figma → component pipeline

1. Export a kit **page** JSON into `figma/<page>.json`.
2. Follow `.cursor/skills/antd-figma-to-shadcn/` — Principles / Usage / Components drive `llm.txt`; `COMPONENT_SET` axes drive `cva` props.
3. Land files as:
   - `src/components/ui/<kebab>.tsx`
   - `components/<kebab>/{llm.txt,meta.json}`
   - `stories/<kebab>.stories.tsx`
   - exports in `src/index.ts` + line in `llms.txt`
4. Run `npm run registry:generate` so the GitHub registry stays in sync.

Do **not** call the Figma REST API; work from local JSON only.

## Components

Full index: [`llms.txt`](./llms.txt). Roughly 50+ UI items under `src/components/ui/`, plus foundation items `utils`, `colors`, `styles`, and `icon`.

## License

MIT — see [LICENSE](./LICENSE).

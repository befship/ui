# @befship/ui

English | [中文](./README.zh-CN.md)

React UI kit derived from the **Ant Design Open Source** Figma kit. Visual language follows the kit; API shape is **shadcn-like** (React + Tailwind CSS + `class-variance-authority`), with Ant Design–familiar prop names where useful.

> Private package (`0.0.1`). Import styles once; peer-depend on React 18+.

## Stack

| Layer | Choice |
| --- | --- |
| Components | React + TypeScript |
| Styling | Tailwind CSS v4 + CSS variables (`src/styles.css`) |
| Variants | `class-variance-authority` + `cn()` |
| Primitives | `@radix-ui/*` where needed |
| Docs / demos | Storybook 8 |
| AI docs | Per-component `components/<name>/llm.txt` + root [`llms.txt`](./llms.txt) |

## Layout

| Path | Purpose |
| --- | --- |
| `src/components/ui/` | Component implementations |
| `src/index.ts` | Package exports |
| `src/styles.css` | Theme tokens (from kit colors) |
| `src/tokens/` | Typed color palettes |
| `src/icons/` | Icon registry (outlined / filled / twoTone) |
| `stories/` | Storybook stories |
| `components/<name>/` | `llm.txt` + `meta.json` (Figma axes / tokens) |
| `figma/` | Optional page JSON exports used for generation |
| `.cursor/skills/antd-figma-to-shadcn/` | Agent skill: Figma page → component |

## Install

```bash
npm install
```

Peer: `react` / `react-dom` `^18` or `^19`.

## Usage

```tsx
import "@befship/ui/styles.css"
import { Button, Table, Tree } from "@befship/ui"

const columns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Age", dataIndex: "age", key: "age" },
]

export function Example() {
  return (
    <>
      <Button variant="primary">Primary</Button>
      <Table
        size="middle"
        dataSource={[{ key: "1", name: "Mike", age: 32 }]}
        columns={columns}
      />
    </>
  )
}
```

## Scripts

```bash
npm run storybook      # http://localhost:6006
npm run typecheck
npm run build          # typecheck + Vite library build → dist/
npm run build-storybook
npm run extract:icons  # from Figma icon export → src/icons
```

## Figma → component pipeline

1. Export a kit **page** JSON (schema from figma-node-schema-plugin) into `figma/<page>.json`.
2. Follow `.cursor/skills/antd-figma-to-shadcn/` — Principles / Usage / Components columns drive `llm.txt`; `COMPONENT_SET` axes drive `cva` props.
3. Land files as:
   - `src/components/ui/<kebab>.tsx`
   - `components/<kebab>/{llm.txt,meta.json}`
   - `stories/<kebab>.stories.tsx`
   - exports in `src/index.ts` + index line in `llms.txt`

Do **not** call the Figma REST API; work from local JSON only. Prefer extending an existing component over creating a parallel one.

## Components

Full index (with one-line descriptions): [`llms.txt`](./llms.txt).

Categories covered today include General, Layout, Navigation, Data Entry, Data Display (including **Table** / **Tree**), Feedback, and Other — roughly 50+ components under `src/components/ui/`.

## License

MIT — see [LICENSE](./LICENSE).

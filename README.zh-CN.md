# @befship/ui

[English](./README.md) | 中文

基于 **Ant Design Open Source** Figma 组件库导出的 React UI Kit。视觉对齐 kit；API 形态接近 **shadcn**（React + Tailwind CSS + `class-variance-authority`），并在合适处保留 Ant Design 语义 prop。

> 私有包（`0.0.1`）。需一次性引入样式；peer 依赖 React 18+。

## 技术栈

| 层级 | 选型 |
| --- | --- |
| 组件 | React + TypeScript |
| 样式 | Tailwind CSS v4 + CSS 变量（`src/styles.css`） |
| 变体 | `class-variance-authority` + `cn()` |
| 原语 | 按需使用 `@radix-ui/*` |
| 文档 / 演示 | Storybook 8 |
| AI 文档 | 每组件 `components/<name>/llm.txt` + 根目录 [`llms.txt`](./llms.txt) |

## 目录结构

| 路径 | 用途 |
| --- | --- |
| `src/components/ui/` | 组件实现 |
| `src/index.ts` | 包导出 |
| `src/styles.css` | 主题 token（来自 kit 色板） |
| `src/tokens/` | 类型化色板 |
| `src/icons/` | 图标注册表（outlined / filled / twoTone） |
| `stories/` | Storybook 故事 |
| `components/<name>/` | `llm.txt` + `meta.json`（Figma 变体轴 / token） |
| `figma/` | 可选：用于生成的页面 JSON 导出 |
| `.cursor/skills/antd-figma-to-shadcn/` | Agent Skill：Figma 页 → 组件 |

## 安装

```bash
npm install
```

Peer：`react` / `react-dom` `^18` 或 `^19`。

## 使用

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

## 脚本

```bash
npm run storybook      # http://localhost:6006
npm run typecheck
npm run build          # typecheck + Vite 库构建 → dist/
npm run build-storybook
npm run extract:icons  # 从 Figma 图标导出 → src/icons
```

## Figma → 组件流水线

1. 将 kit **整页** JSON（figma-node-schema-plugin schema）放到 `figma/<page>.json`。
2. 按 `.cursor/skills/antd-figma-to-shadcn/` 执行：Principles / Usage / Components 三栏写入 `llm.txt`；`COMPONENT_SET` 变体轴驱动 `cva` props。
3. 落盘：
   - `src/components/ui/<kebab>.tsx`
   - `components/<kebab>/{llm.txt,meta.json}`
   - `stories/<kebab>.stories.tsx`
   - 更新 `src/index.ts` 与 `llms.txt`

**禁止**调用 Figma REST；只基于本地 JSON。已有同名组件时定点扩展，不要平行再造。

## 组件一览

完整索引（含一行说明）：[`llms.txt`](./llms.txt)。

当前覆盖 General、Layout、Navigation、Data Entry、Data Display（含 **Table** / **Tree**）、Feedback、Other 等，约 50+ 组件位于 `src/components/ui/`。

## 许可证

MIT — 见 [LICENSE](./LICENSE)。

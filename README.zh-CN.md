# @befship/ui

[English](./README.md) | 中文

基于 **Ant Design Open Source** Figma 的 **shadcn 风格** React UI 注册表。视觉对齐 kit；组件以**源码拷贝**进业务项目（由你持有并可改）。API 接近 shadcn（React + Tailwind CSS + `class-variance-authority`），并在合适处保留 Ant Design 语义 prop。

> 这不是运行时 npm 包。请用 [shadcn CLI](https://ui.shadcn.com/docs/cli) 从 GitHub 注册表 `befship/ui` 安装组件。

## 在其他项目中使用

### 前置条件

1. 已配置 **Tailwind CSS v4** 的 React 应用
2. 已有 [`components.json`](https://ui.shadcn.com/docs/components-json)（没有则执行 `npx shadcn@latest init`）
3. 可访问本仓库（私有）：本地先 `gh auth login`，CI 设置 `GH_TOKEN` / `GITHUB_TOKEN`

```bash
gh auth login
```

### 安装组件

```bash
npx shadcn@latest add befship/ui/button
npx shadcn@latest add befship/ui/table
npx shadcn@latest add befship/ui/styles   # 主题 CSS 变量
```

固定分支 / tag / commit：

```bash
npx shadcn@latest add befship/ui/button#main
```

CLI 会把源码写入项目的 alias 路径（通常是 `@/components/ui`、`@/lib` 等），并安装条目声明的 npm 依赖。`utils`、`icon` 等共享项会通过 `registryDependencies` 自动拉取。

### 在业务代码中引用

```tsx
import { Button } from "@/components/ui/button"
import { Table } from "@/components/ui/table"

export function Example() {
  return <Button variant="primary">Primary</Button>
}
```

按 `befship/ui/styles` 写入的路径引入主题 CSS（默认目标 `src/styles/befship-ui.css`），例如：

```css
@import "./styles/befship-ui.css";
```

### 常用 CLI

```bash
npx shadcn@latest list befship/ui
npx shadcn@latest search befship/ui --query table
npx shadcn@latest view befship/ui/button
npx shadcn@latest registry validate befship/ui
npx shadcn@latest add befship/ui/button --dry-run
```

目录：根目录 [`registry.json`](./registry.json)。Agent 文档索引：[`llms.txt`](./llms.txt)。

## 技术栈

| 层级 | 选型 |
| --- | --- |
| 组件 | React + TypeScript |
| 样式 | Tailwind CSS v4 + CSS 变量（`src/styles.css`） |
| 变体 | `class-variance-authority` + `cn()` |
| 原语 | 按需 `@radix-ui/*` |
| 分发 | shadcn GitHub registry（`befship/ui/<item>`） |
| 文档 / 演示 | Storybook 8 |
| AI 文档 | `components/<name>/llm.txt` + [`llms.txt`](./llms.txt) |

## 目录结构

| 路径 | 用途 |
| --- | --- |
| `registry.json` | shadcn GitHub 注册表目录（生成） |
| `scripts/generate-registry.mjs` | 从 `src/components/ui` 重建 `registry.json` |
| `src/components/ui/` | 组件源码（拷贝进应用） |
| `src/lib/utils.ts` | `cn()` 工具 |
| `src/styles.css` | 主题 token |
| `src/tokens/` | 类型化色板 |
| `src/icons/` | 图标字形目录（`registry.json` / `names.json`） |
| `stories/` | Storybook 故事 |
| `components/<name>/` | `llm.txt` + `meta.json`（Figma 变体轴 / token） |
| `figma/` | 可选：用于生成的页面 JSON |
| `.cursor/skills/antd-figma-to-shadcn/` | Agent Skill：Figma 页 → 组件 |

## 开发本仓库

```bash
npm install
npm run storybook          # http://localhost:6006
npm run typecheck
npm run registry:generate  # 刷新根目录 registry.json
npm run build              # 可选：本地实验用库构建
npm run extract:icons      # 从 Figma 图标导出 → src/icons
```

### Figma → 组件流水线

1. 将 kit **整页** JSON 放到 `figma/<page>.json`。
2. 按 `.cursor/skills/antd-figma-to-shadcn/` 执行：Principles / Usage / Components 写入 `llm.txt`；`COMPONENT_SET` 驱动 `cva`。
3. 落盘：
   - `src/components/ui/<kebab>.tsx`
   - `components/<kebab>/{llm.txt,meta.json}`
   - `stories/<kebab>.stories.tsx`
   - 更新 `src/index.ts` 与 `llms.txt`
4. 运行 `npm run registry:generate`，保持 GitHub 注册表同步。

**禁止**调用 Figma REST；只基于本地 JSON。

## 组件一览

完整索引：[`llms.txt`](./llms.txt)。`src/components/ui/` 约 50+ UI 项，另有基础项 `utils`、`colors`、`styles`、`icon`。

## 许可证

MIT — 见 [LICENSE](./LICENSE)。

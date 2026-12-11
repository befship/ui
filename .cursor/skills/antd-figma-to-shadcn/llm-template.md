# llm.txt 模板（HeroUI / shadcn 风格）

每个 `components/<name>/llm.txt` 面向 **编码 Agent**：短、可扫描、带可复制示例与完整 props 表。

结构对齐 HeroUI 组件文档与 shadcn `llms.txt` 索引习惯；**正文必须来自该页 Figma JSON**（Principles + Usage + 生成后的真实 API）。

```markdown
# <ComponentName>

> <一句话：来自 Usage 开篇或 Principles Design Principal>

**Source**: Ant Design Open Source kit · page `<PageName>`
**Import**: `import { <ComponentName> } from "@/components/<kebab>"`  （按仓库真实路径改）

## Principles

- <bullet from Design Principal>
- <emphasis / hierarchy rules>
- …

## When to use

<Usage「When To Use」浓缩，保留类型语义：Primary / Default / …>

## Do & Don't

| Do | Don't |
| --- | --- |
| <from Principles> | <from Principles> |

## Examples

### Basic
\`\`\`tsx
<Button variant="default">Default</Button>
<Button variant="primary">Primary</Button>
\`\`\`

### Danger / Ghost / Loading
\`\`\`tsx
// 仅写 kit + 本组件 API 支持的组合
\`\`\`

### Icon
\`\`\`tsx
// Principles：icon-only 需 Tooltip —— 在此注明组合方式
\`\`\`

## API Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | … | … | 来自 Components Type 轴 |
| `size` | … | … | |
| `danger` | `boolean` | `false` | |
| `disabled` | `boolean` | `false` | |
| `loading` | `boolean` | `false` | Usage；对应 animating |
| `asChild` | `boolean` | `false` | shadcn Slot |
| `className` | `string` | | |
| `children` | `ReactNode` | | |

## Variants (design)

简要对照表：Figma `Type` / `Shape` / `Ghost` → 本组件 prop 值（与 meta.json 一致）。

## Accessibility

- 原生 `button` 语义；`disabled` 时同步 `aria-disabled`
- icon-only：必须有 `aria-label` 或外层 Tooltip（Principles）
- loading：`aria-busy` / 防止重复提交（Usage）

## Related

- `<ButtonGroup>`（若同页有附属 COMPONENT_SET）
```

## 根目录 `llms.txt`（索引）

```markdown
# UI Kit (Ant Design → shadcn)

> Components generated from Ant Design Open Source Figma kit pages.

## Components

- [Button](./components/button/llm.txt): …
```

## 写作规则

1. **不编造** kit 没有的 variant
2. 示例 API 必须与生成的 `.tsx` 一致
3. Principles 的「一节一个 Primary」等规则写进 Guidelines，不要写成运行时 assert
4. 可附一行 HeroUI/shadcn 差异说明（可选）：`Visual: Ant Design kit · API shape: shadcn-like`

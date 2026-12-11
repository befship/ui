---
name: antd-figma-to-shadcn
description: >-
  Parses Ant Design Open Source Figma kit page JSON (Principles / Usage /
  Components frames) into shadcn-style React+Tailwind+cva components and
  HeroUI-inspired per-component llm.txt. Use when given a kit page export like
  button.json, asked to generate shadcn from Ant Design Figma, or to write
  component llm.txt for AI consumers.
disable-model-invocation: true
---

# Ant Design Figma → shadcn + llm.txt

**唯一运行模式**：用 [figma-node-schema-plugin](https://github.com/) 从 **Ant Design Open Source** kit **整页导出** JSON → 放进本仓库 → Agent 解析并生成代码与文档。

**技术栈**：React + TSX + Tailwind + `class-variance-authority`（shadcn 风格）+ `@radix-ui` 原语（按需）

**禁止**：调 Figma REST / 公开链接；无本地 JSON 时猜测视觉。

**Demo 输入**：仓库根 `button.json`（Canvas `Button`）。

## 三栏 Frame 如何结合（核心）

Ant Design kit 每个组件页通常有三块（页面顶栏 TEXT：`Principles` / `Usage` / `Components`；内容 Frame 常无名，用 **x 坐标** 对齐）：

| 栏 | 典型 x（相对页） | 内容 | 在流水线中的角色 |
| --- | --- | --- | --- |
| **Principles** | 最左 | Design Principal、Types、Emphasis、Do & Don't | **软知识** → 写入 `llm.txt` 的原则 / 反例；**不**单独驱动样式 |
| **Usage** | 中间 | When To Use、Examples、组合、danger/loading/ghost | **语义与场景** → `llm.txt` 用法 + 示例；决定哪些 Figma State 升为 **prop**（如 `loading`） |
| **Components** | 最右 + 页内 `COMPONENT_SET` | Sticker sheet + 变体矩阵 | **硬契约** → `cva` variants、视觉 token、Props API |

**结合顺序（强制）**：

1. **Components 定 API** — 读 `COMPONENT_SET.componentPropertyDefinitions` + 变体名（`Type=…, Size=…`）→ 定 props / cva 轴
2. **Usage 定行为边界** — 把文档里的 `danger` / `ghost` / `disabled` / `loading` 映射到 prop 或 CSS state；摘录可运行示例意图
3. **Principles 定文档约束** — 写入「何时用 / 强调层级 / Do & Don't」；若与 Components 冲突，**以 Components 视觉与变体轴为准**，Principles 只作文案约束

```
Principles ──┐
             ├──► llm.txt（AI 使用说明）
Usage ───────┤
             │
Components ──┴──► <Component>.tsx（shadcn/cva）+ meta.json
```

HeroUI 参考点：只借 **文档骨架与 AI 可读性**（见 [llm-template.md](llm-template.md)），**不**抄 HeroUI 视觉或 API 命名。视觉以 Ant Design kit Components 为准；API 命名优先对齐 shadcn（`variant` / `size` / `asChild`），再保留 Ant Design 语义别名（如 `danger`）。

详细分段与映射见 [reference.md](reference.md)。

## 落盘约定（shadcn 项目）

本仓库是 **shadcn 风格组件库**（`components.json` + Vite + Tailwind v4）：

```
components.json
package.json
src/
  styles.css                 # @theme tokens（来自 kit）
  lib/utils.ts               # cn()
  components/ui/<kebab>.tsx  # shadcn 组件实现（CLI / @/components/ui）
  index.ts                   # 包导出
stories/<kebab>.stories.tsx  # Storybook（勿放进 src/components/ui）
components/<kebab-name>/
  llm.txt                    # AI 说明书（Principles + Usage + API）
  meta.json                  # 变体轴 / token 摘要
llms.txt                     # 组件索引
figma/<kebab>.json           # 可选：归档的 page 导出（现用根目录 button.json）
```

已有同名组件 → **定点扩变体 / 修样式**，禁止平行再造。

## 入参

```ts
type Input = {
  /** 仓库内路径，如 button.json */
  jsonPath: string;
  /** 缺省：取 document 下唯一 CANVAS，或 name trim 后的组件名 */
  pageName?: string;
  /** 组件 TSX 默认 src/components/ui/<kebab>.tsx；文档默认 components/<kebab>/ */
  outDir?: string;
};
```

缺 `jsonPath` → 先向用户索取。

## 执行清单

```
Task Progress:
- [ ] 1. 预检 JSON
- [ ] 2. 分段：Principles / Usage / Components
- [ ] 3. 抽取 COMPONENT_SET → props 轴
- [ ] 4. 抽取视觉 token（优先 State=normal）
- [ ] 5. 生成 src/components/ui/<name>.tsx（cva + Slot）
- [ ] 6. 生成 components/<name>/llm.txt（HeroUI 骨架 + 三栏内容）
- [ ] 7. 写 components/<name>/meta.json + 更新根 llms.txt
- [ ] 8. 验收（含 npm run typecheck）
```

### Step 1 — 预检

1. 可读；顶层含 `document`（及可选 `components` / `componentSets` / `styles`）
2. 定位目标 `CANVAS`（page）：`pageName` 或唯一业务页
3. 可用脚本快速分段：`python3 .cursor/skills/antd-figma-to-shadcn/scripts/segment_page.py <jsonPath>`

### Step 2 — 分段

1. 找顶层 TEXT：`Principles` / `Usage` / `Components` 的 `absoluteBoundingBox.x`
2. 把顶层 `FRAME` 按 x 落入最近栏；页内 `COMPONENT_SET` / 主组件实例归 **Components**
3. 各栏收集 `TEXT.characters`（按 y,x 排序）→ 文档语料
4. 忽略装饰性空名 Frame 的结构，只保留文本与 Component 树

### Step 3 — Props 轴

从主 `COMPONENT_SET`（通常与页同名，如 `Button`）读取：

- `componentPropertyDefinitions`：`VARIANT` → cva 轴；`BOOLEAN`/`TEXT` → 可选 prop
- 变体子节点名：`Type=primary, Size=medium, …`

**State 轴处理**：

| Figma State | 代码 |
| --- | --- |
| `normal` | 默认样式 |
| `hover or press` / `active` | CSS `:hover` / `:active` 或 `data-*`，一般**不是** prop |
| `disabled` | `disabled` / `aria-disabled` |
| `animating` | 常映射 `loading`（对照 Usage 文案） |

Ant Design → shadcn 命名建议见 [reference.md](reference.md)。

### Step 4 — Token

1. 对每个 **业务相关** 变体组合，取 `State=normal`（及 disabled）实例的 `fills` / `strokes` / `cornerRadius` / padding / typography
2. 映射到 CSS 变量或 Tailwind theme（`bg-primary` 等）；无法匹配时 `// TODO: unmatched token`
3. Sticker sheet（Components 栏里的 Standard / Dangerous / Ghost 网格）用于核对，**权威仍是 COMPONENT_SET**

### Step 5 — 生成组件

- `cva` + `VariantProps`；`cn()` 合并 className
- `React.forwardRef` + 原生 `button`（或 Radix Slot + `asChild`，与 shadcn Button 一致）
- 覆盖 Components 中的 Type / Size / Shape / Danger / Ghost 等；Usage 中的 loading 用 `disabled` + spinner 子节点或 `data-loading`
- 不把 Principles 文案写进运行时逻辑

### Step 6 — llm.txt

按 [llm-template.md](llm-template.md)：

- Overview ← Principles「Design Principal」+ Usage 一句话
- When to use / Guidelines / Do & Don't ← Principles + Usage「When To Use」
- Examples ← Usage Examples（描述 + 最小 JSX，用本组件 API）
- API Reference ← Components 变体轴（生成后的真实 props）
- Accessibility / Composition ← Principles（如 icon-only + Tooltip）与 Usage 组合规则

对照 HeroUI：章节齐全、表格化 props、示例可复制；内容必须来自本页 JSON，禁止编造 kit 里不存在的变体。

### Step 7 — meta + index

`meta.json` 至少包含：`sourcePage`、`componentSetId`、`axes`、`textStats`。  
根 `llms.txt`：一行一个组件链到 `components/<name>/llm.txt`。

### Step 8 — 验收

- [ ] 每个 VARIANT 轴在 cva 中有对应（或明确降级说明）
- [ ] hover/disabled 不靠错误的 prop 枚举暴露（除非产品要求）
- [ ] `llm.txt` 含 Principles 约束 + Usage 场景 + 真实 API 表
- [ ] 无 Figma API 调用；大 JSON 用脚本/分段读，避免整文件塞进上下文

## 降级

| 条件 | 动作 |
| --- | --- |
| 无三栏 TEXT，但有 COMPONENT_SET | 仍生成组件；llm.txt 标明 Principles/Usage 缺失 |
| 仅有贴纸无 COMPONENT_SET | 终止或仅出草稿 props，请用户补导出 |
| 多 COMPONENT_SET（如 Button + Button-Group） | 主名匹配页名优先；Group 可同批生成到相邻目录 |

## 附加资源

- [reference.md](reference.md) — 分段算法、命名映射、button.json 实例
- [llm-template.md](llm-template.md) — llm.txt 模板（HeroUI 风格）
- [scripts/segment_page.py](scripts/segment_page.py) — 分段与变体轴摘要

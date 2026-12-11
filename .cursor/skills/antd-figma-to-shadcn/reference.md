# Reference — 分段、映射、button.json

## Page 几何分段（Ant Design kit）

顶层 `CANVAS` 子节点常见形态（以 `button.json` 为例）：

| 节点 | 作用 |
| --- | --- |
| TEXT `Principles` / `Usage` / `Components` | 栏标题；用其 `absoluteBoundingBox.x` 作栏锚点 |
| 无名 FRAME（x 对齐各栏） | 栏内容：文档截图式说明、示例拼贴 |
| `COMPONENT_SET`（如 `Button`） | **代码权威源** |
| 附属 `COMPONENT_SET`（如 `Button-Group`） | 可选第二组件 |

分段算法：

1. 收集标题 TEXT 的 x：`anchors = {Principles, Usage, Components}`
2. 对每个顶层 FRAME / COMPONENT_SET，取自身 `absoluteBoundingBox.x`
3. 归入 **x 距离最近且 ≤ 节点中心** 的栏；COMPONENT_SET 一律标 `components`
4. 栏内 DFS 收集 `type==TEXT` 的 `characters`，按 `(y, x)` 排序去噪（丢弃单字符 `#`、纯项目符号可保留上下文）

Principles / Usage 文本用于文档；**不要**从装饰 INSTANCE 反推主 API。

## button.json 变体轴（实例）

`Button` COMPONENT_SET：

| Figma | 类型 | 选项 | → shadcn 建议 |
| --- | --- | --- | --- |
| `Type` | VARIANT | primary, secondary, dashed, link, text | `variant`（secondary≈`outline`/`secondary`，按视觉定） |
| `Size` | VARIANT | large, medium, small | `size`: `lg` / `default` / `sm` |
| `Shape` | VARIANT | standard, circle, square | `shape` 或 `size`+`icon` 组合；circle/square 常为 icon-only |
| `Danger` | VARIANT | true/false | `destructive` boolean 或 `variant="destructive"` |
| `Ghost` | VARIANT | true/false | `ghost` boolean 或并入 `variant` |
| `State` | VARIANT | normal, hover or press, disabled, active, animating | CSS / `disabled` / `loading` |
| `Icon` | BOOLEAN | | 插槽 `children` 或 `startIcon` |
| `Title` | TEXT | | `children` |

Usage 文案补充的属性（未必都是独立 VARIANT）：`danger`、`ghost`、`disabled`、`loading`。

## 视觉取样规则

1. 优先：`State=normal` + 目标 Type/Size/Shape/Danger/Ghost
2. 记录：`width`/`height`、`padding*`、`itemSpacing`、`cornerRadius`、`fills`、`strokes`、子 TEXT 的 `style`
3. `hover or press` / `active`：对比 normal 的 fill/stroke，写入 Tailwind `hover:` / `active:`
4. `disabled`：opacity / 灰底
5. `animating`：对照 Usage「loading」→ spinner，而不是永久 animating prop

颜色：Figma `r,g,b` ∈ [0,1] → `#rrggbb` 或 theme token。Ant primary 蓝约 `(0.094, 0.565, 1)`。

## Principles / Usage 写入 llm.txt 的切片

| 源标题（文本） | llm.txt 节 |
| --- | --- |
| Design Principal | Overview / Principles |
| Types / Common Button Types / Special… | Variants（语义说明） |
| Emphasis | Guidelines（层级：一节最多一个 primary） |
| Do & Don't | Do & Don't |
| When To Use | When to use |
| Examples 区标签 | Examples（改写成本组件 JSX） |

丢弃：纯展示用的重复「Button Title」、贴纸坐标标签（Ghost/Square 等若已在 API 表出现可不重复散文）。

## 与 befship-web `figma-json-to-react` 的边界

| | 本 skill（`ui` 仓） | `figma-json-to-react` |
| --- | --- | --- |
| 输入 | Ant Design kit **整页** JSON | 任意带前缀的业务导出 |
| 输出 | `components/*/tsx` + `llm.txt` | `packages/ui-app` / pages / e2e |
| 文档栏 | Principles + Usage 一等公民 | 通常无 |

本仓产物可日后再迁入 befship-web；迁移时改 import 路径即可。

## 大 JSON 注意

`button.json` 可达数万～数十万行。Agent **禁止**整文件 Read。应：

1. 先跑 `segment_page.py` 拿摘要
2. 再按需用脚本提取单个 COMPONENT 节点或文本语料到临时小文件

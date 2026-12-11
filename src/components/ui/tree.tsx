import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"
import { Checkbox } from "./checkbox"

/**
 * Tree — Ant Design Open Source kit (Figma page Tree).
 * API shape: Ant Design Tree (+ DirectoryTree). Visual from Tree /
 * Treenode/* / Component/Tree-Switcher.
 *
 * Figma axes → props:
 *   Show Icon → showIcon | ⬑ Leaf Only → showLeafIcon
 *   Checkable → checkable | Show Line → showLine
 *   Treenode Selected/Expanded/Disabled → selectedKeys / expandedKeys / disabled
 *   Tree-Switcher Type caret|cheveron|square → default / custom switcherIcon / showLine
 *   Usage: Basic, Controlled, loadData, draggable, Search, directory, multiple
 */

export type TreeDataNode = {
  key: React.Key
  title?: React.ReactNode
  disabled?: boolean
  selectable?: boolean
  checkable?: boolean
  disableCheckbox?: boolean
  icon?: React.ReactNode | ((props: TreeNodeIconProps) => React.ReactNode)
  isLeaf?: boolean
  children?: TreeDataNode[]
  className?: string
  style?: React.CSSProperties
}

export type TreeNodeIconProps = {
  expanded?: boolean
  selected?: boolean
  isLeaf?: boolean
}

export type TreeCheckInfo = {
  checked: boolean
  node: TreeDataNode
  checkedNodes: TreeDataNode[]
  event: "check"
}

export type TreeSelectInfo = {
  selected: boolean
  node: TreeDataNode
  selectedNodes: TreeDataNode[]
  event: "select"
  nativeEvent: React.MouseEvent
}

export type TreeExpandInfo = {
  expanded: boolean
  node: TreeDataNode
  nativeEvent: React.MouseEvent
}

const treeNodeVariants = cva(
  [
    "relative flex h-6 cursor-pointer select-none items-center gap-1 pr-2 text-sm leading-[22px] outline-none",
    "transition-colors",
  ].join(" "),
  {
    variants: {
      state: {
        default: "text-foreground hover:bg-muted",
        /** Figma Selected=true fill #bae7ff, radius 2 */
        selected: "rounded-sm bg-[#bae7ff] text-foreground font-medium",
        disabled: "cursor-not-allowed text-muted-foreground hover:bg-transparent",
      },
      directory: {
        true: "",
        false: "",
      },
    },
    defaultVariants: { state: "default", directory: false },
  }
)

export interface TreeProps {
  treeData?: TreeDataNode[]
  /** Figma Checkable */
  checkable?: boolean | React.ReactNode
  /** Figma Show Icon */
  showIcon?: boolean
  /** Figma ⬑ Leaf Only — leaf file icon when showIcon */
  showLeafIcon?: boolean | React.ReactNode
  /** Figma Show Line — square switcher + connector lines */
  showLine?: boolean | { showLeafIcon?: boolean | React.ReactNode }
  /** Usage multiple selection */
  multiple?: boolean
  selectable?: boolean
  disabled?: boolean
  /** Usage directory — folder/file icons + block selection */
  directory?: boolean
  /** Controlled / uncontrolled expand */
  expandedKeys?: React.Key[]
  defaultExpandedKeys?: React.Key[]
  defaultExpandAll?: boolean
  onExpand?: (expandedKeys: React.Key[], info: TreeExpandInfo) => void
  /** Controlled / uncontrolled select */
  selectedKeys?: React.Key[]
  defaultSelectedKeys?: React.Key[]
  onSelect?: (selectedKeys: React.Key[], info: TreeSelectInfo) => void
  /** Controlled / uncontrolled check */
  checkedKeys?: React.Key[] | { checked: React.Key[]; halfChecked: React.Key[] }
  defaultCheckedKeys?: React.Key[]
  onCheck?: (
    checked:
      | React.Key[]
      | { checked: React.Key[]; halfChecked: React.Key[] },
    info: TreeCheckInfo
  ) => void
  checkStrictly?: boolean
  /** Usage Expand to load / async */
  loadData?: (node: TreeDataNode) => Promise<void>
  loadedKeys?: React.Key[]
  /** Usage Searchable */
  filterTreeNode?:
    | boolean
    | ((node: TreeDataNode) => boolean)
  /** Custom switcher — Usage Customize collapse/expand icon */
  switcherIcon?:
    | React.ReactNode
    | ((props: { expanded: boolean; isLeaf?: boolean }) => React.ReactNode)
  /** Usage draggable — basic reorder callback (no DnD kit) */
  draggable?: boolean | ((node: TreeDataNode) => boolean)
  onDrop?: (info: {
    dragNode: TreeDataNode
    node: TreeDataNode
    dropPosition: number
    dropToGap: boolean
  }) => void
  /** Usage Virtual scroll — max height; native overflow (not windowed) */
  height?: number
  className?: string
  style?: React.CSSProperties
  titleRender?: (node: TreeDataNode) => React.ReactNode
  icon?: React.ReactNode | ((props: TreeNodeIconProps) => React.ReactNode)
  blockNode?: boolean
}

function toKeySet(keys: React.Key[] | undefined): Set<string> {
  return new Set((keys ?? []).map(String))
}

function flattenTree(
  nodes: TreeDataNode[],
  acc: TreeDataNode[] = []
): TreeDataNode[] {
  for (const n of nodes) {
    acc.push(n)
    if (n.children?.length) flattenTree(n.children, acc)
  }
  return acc
}

function findNode(
  nodes: TreeDataNode[],
  key: React.Key
): TreeDataNode | undefined {
  for (const n of nodes) {
    if (String(n.key) === String(key)) return n
    if (n.children?.length) {
      const found = findNode(n.children, key)
      if (found) return found
    }
  }
  return undefined
}

function collectKeys(node: TreeDataNode): React.Key[] {
  const out: React.Key[] = [node.key]
  for (const c of node.children ?? []) {
    out.push(...collectKeys(c))
  }
  return out
}

function normalizeChecked(
  value: TreeProps["checkedKeys"]
): { checked: React.Key[]; halfChecked: React.Key[] } {
  if (!value) return { checked: [], halfChecked: [] }
  if (Array.isArray(value)) return { checked: value, halfChecked: [] }
  return {
    checked: value.checked ?? [],
    halfChecked: value.halfChecked ?? [],
  }
}

function computeHalfChecked(
  treeData: TreeDataNode[],
  checked: Set<string>
): Set<string> {
  const half = new Set<string>()
  const walk = (nodes: TreeDataNode[]): { all: boolean; some: boolean } => {
    let all = true
    let some = false
    for (const n of nodes) {
      const kids = n.children ?? []
      if (kids.length) {
        const child = walk(kids)
        if (child.some && !child.all) half.add(String(n.key))
        if (child.all && kids.length) {
          // parent fully covered by children
        } else if (!child.all) {
          all = false
        }
        if (child.some || checked.has(String(n.key))) some = true
        if (!child.all && !checked.has(String(n.key))) all = false
        if (child.all) some = true
      } else {
        const isChecked = checked.has(String(n.key))
        if (!isChecked) all = false
        if (isChecked) some = true
      }
    }
    if (nodes.length === 0) return { all: true, some: false }
    return { all, some }
  }
  walk(treeData)
  return half
}

function filterNodes(
  nodes: TreeDataNode[],
  predicate: (node: TreeDataNode) => boolean
): TreeDataNode[] {
  const walk = (list: TreeDataNode[]): TreeDataNode[] => {
    const result: TreeDataNode[] = []
    for (const n of list) {
      const kids = n.children ? walk(n.children) : []
      if (predicate(n) || kids.length) {
        result.push({ ...n, children: kids.length ? kids : n.children })
      }
    }
    return result
  }
  return walk(nodes)
}

type TreeContextValue = {
  checkable: boolean
  showIcon: boolean
  showLeafIcon: boolean | React.ReactNode
  showLine: boolean
  selectable: boolean
  multiple: boolean
  disabled: boolean
  directory: boolean
  blockNode: boolean
  expanded: Set<string>
  selected: Set<string>
  checked: Set<string>
  halfChecked: Set<string>
  loadingKeys: Set<string>
  switcherIcon?: TreeProps["switcherIcon"]
  icon?: TreeProps["icon"]
  titleRender?: TreeProps["titleRender"]
  loadData?: TreeProps["loadData"]
  onToggleExpand: (node: TreeDataNode, e: React.MouseEvent) => void
  onSelectNode: (node: TreeDataNode, e: React.MouseEvent) => void
  onCheckNode: (node: TreeDataNode, checked: boolean) => void
}

const TreeContext = React.createContext<TreeContextValue | null>(null)

function Switcher({
  expanded,
  isLeaf,
  loading,
  showLine,
  switcherIcon,
  onClick,
}: {
  expanded: boolean
  isLeaf?: boolean
  loading?: boolean
  showLine?: boolean
  switcherIcon?: TreeProps["switcherIcon"]
  onClick: (e: React.MouseEvent) => void
}) {
  if (isLeaf && !showLine) {
    return <span className="inline-flex size-6 shrink-0" aria-hidden />
  }

  let content: React.ReactNode
  if (loading) {
    content = <Icon name="loading" size="xs" spin className="text-muted-foreground" />
  } else if (typeof switcherIcon === "function") {
    content = switcherIcon({ expanded, isLeaf })
  } else if (switcherIcon !== undefined) {
    content = switcherIcon
  } else if (showLine) {
    if (isLeaf) {
      content = (
        <Icon name="file" size="xs" className="text-muted-foreground" />
      )
    } else {
      content = (
        <Icon
          name={expanded ? "minus-square" : "plus-square"}
          size="xs"
          className="text-foreground-secondary"
        />
      )
    }
  } else {
    content = (
      <Icon
        name="caret-down"
        size="xs"
        className={cn(
          "text-muted-foreground transition-transform",
          !expanded && "-rotate-90"
        )}
      />
    )
  }

  if (isLeaf && showLine) {
    return (
      <span className="inline-flex size-6 shrink-0 items-center justify-center">
        {content}
      </span>
    )
  }

  return (
    <button
      type="button"
      className="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
      onClick={onClick}
      aria-label={expanded ? "Collapse" : "Expand"}
    >
      {content}
    </button>
  )
}

function NodeIcon({
  node,
  expanded,
  selected,
  isLeaf,
}: {
  node: TreeDataNode
  expanded: boolean
  selected: boolean
  isLeaf: boolean
}) {
  const ctx = React.useContext(TreeContext)!
  const props: TreeNodeIconProps = { expanded, selected, isLeaf }

  if (typeof node.icon === "function") return <>{node.icon(props)}</>
  if (node.icon !== undefined) return <>{node.icon}</>
  if (typeof ctx.icon === "function") return <>{ctx.icon(props)}</>
  if (ctx.icon !== undefined) return <>{ctx.icon}</>

  if (ctx.directory) {
    if (isLeaf) {
      return (
        <Icon name="file" size="sm" className="text-foreground-secondary" />
      )
    }
    return (
      <Icon
        name={expanded ? "folder-open" : "folder"}
        size="sm"
        className="text-primary"
      />
    )
  }

  if (!ctx.showIcon) return null

  if (isLeaf) {
    if (ctx.showLeafIcon === false) return null
    if (ctx.showLeafIcon !== true && ctx.showLeafIcon != null) {
      return <>{ctx.showLeafIcon}</>
    }
    return <Icon name="file" size="sm" className="text-foreground-secondary" />
  }

  return (
    <Icon
      name={expanded ? "folder-open" : "folder"}
      size="sm"
      className="text-primary"
    />
  )
}

function TreeNodeRow({
  node,
  depth,
}: {
  node: TreeDataNode
  depth: number
}) {
  const ctx = React.useContext(TreeContext)!
  const key = String(node.key)
  const hasChildren = !!node.children?.length
  const canLoad = !!ctx.loadData && !node.isLeaf && !hasChildren
  const isLeaf = node.isLeaf ?? (!hasChildren && !canLoad)
  const expanded = ctx.expanded.has(key)
  const selected = ctx.selected.has(key)
  const checked = ctx.checked.has(key)
  const half = ctx.halfChecked.has(key)
  const loading = ctx.loadingKeys.has(key)
  const nodeDisabled = ctx.disabled || !!node.disabled
  const canSelect = ctx.selectable && node.selectable !== false
  const showCheckbox =
    ctx.checkable && node.checkable !== false && !node.disableCheckbox

  const state: VariantProps<typeof treeNodeVariants>["state"] = nodeDisabled
    ? "disabled"
    : selected
      ? "selected"
      : "default"

  const title =
    ctx.titleRender?.(node) ?? node.title ?? String(node.key)

  const indent = depth * 24

  return (
    <li
      role="treeitem"
      aria-expanded={hasChildren || canLoad ? expanded : undefined}
      aria-selected={selected}
      aria-disabled={nodeDisabled || undefined}
      className="list-none"
    >
      <div
        className={cn(
          treeNodeVariants({ state, directory: ctx.directory }),
          ctx.blockNode && "w-full",
          node.className
        )}
        style={{ paddingLeft: indent, ...node.style }}
        onClick={(e) => {
          if (nodeDisabled || !canSelect) return
          ctx.onSelectNode(node, e)
        }}
      >
        <Switcher
          expanded={expanded}
          isLeaf={isLeaf && !canLoad}
          loading={loading}
          showLine={ctx.showLine}
          switcherIcon={ctx.switcherIcon}
          onClick={(e) => {
            e.stopPropagation()
            if (nodeDisabled) return
            ctx.onToggleExpand(node, e)
          }}
        />
        {showCheckbox ? (
          <span
            className="inline-flex size-6 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Checkbox
              checked={checked}
              indeterminate={!checked && half}
              disabled={nodeDisabled || node.disableCheckbox}
              onChange={(e) => ctx.onCheckNode(node, e.target.checked)}
            />
          </span>
        ) : null}
        <span className="inline-flex shrink-0 items-center gap-1">
          <NodeIcon
            node={node}
            expanded={expanded}
            selected={selected}
            isLeaf={!!isLeaf && !canLoad}
          />
        </span>
        <span className="min-w-0 flex-1 truncate">{title}</span>
      </div>
      {expanded && hasChildren ? (
        <ul role="group" className="relative m-0 list-none p-0">
          {ctx.showLine ? (
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-3 top-0 w-px bg-divider"
              style={{ left: indent + 11 }}
            />
          ) : null}
          {node.children!.map((child) => (
            <TreeNodeRow
              key={String(child.key)}
              node={child}
              depth={depth + 1}
            />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

const Tree = React.forwardRef<HTMLDivElement, TreeProps>(
  (
    {
      treeData = [],
      checkable = false,
      showIcon = false,
      showLeafIcon = true,
      showLine = false,
      multiple = false,
      selectable = true,
      disabled = false,
      directory = false,
      expandedKeys,
      defaultExpandedKeys,
      defaultExpandAll = false,
      onExpand,
      selectedKeys,
      defaultSelectedKeys,
      onSelect,
      checkedKeys,
      defaultCheckedKeys,
      onCheck,
      checkStrictly = false,
      loadData,
      filterTreeNode,
      switcherIcon,
      height,
      className,
      style,
      titleRender,
      icon,
      blockNode = false,
    },
    ref
  ) => {
    const isCheckable = !!checkable
    const showLineEnabled = !!showLine
    const showLineLeafIcon =
      typeof showLine === "object" && showLine
        ? (showLine.showLeafIcon ?? true)
        : true

    const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState<
      React.Key[]
    >(() => {
      if (defaultExpandAll) {
        return flattenTree(treeData)
          .filter((n) => n.children?.length)
          .map((n) => n.key)
      }
      return defaultExpandedKeys ?? []
    })
    const [uncontrolledSelected, setUncontrolledSelected] = React.useState<
      React.Key[]
    >(defaultSelectedKeys ?? [])
    const [uncontrolledChecked, setUncontrolledChecked] = React.useState<
      React.Key[]
    >(defaultCheckedKeys ?? [])
    const [loadingKeys, setLoadingKeys] = React.useState<Set<string>>(new Set())

    const expandedList = expandedKeys ?? uncontrolledExpanded
    const selectedList = selectedKeys ?? uncontrolledSelected
    const checkedNorm = normalizeChecked(
      checkedKeys !== undefined ? checkedKeys : uncontrolledChecked
    )

    const expanded = toKeySet(expandedList)
    const selected = toKeySet(selectedList)
    const checked = toKeySet(checkedNorm.checked)
    const halfChecked = checkStrictly
      ? toKeySet(checkedNorm.halfChecked)
      : computeHalfChecked(treeData, checked)

    const visibleData = React.useMemo(() => {
      if (filterTreeNode === false || filterTreeNode === undefined) {
        return treeData
      }
      if (typeof filterTreeNode === "function") {
        return filterNodes(treeData, filterTreeNode)
      }
      return treeData
    }, [treeData, filterTreeNode])

    const setExpandedKeys = (
      next: React.Key[],
      info: TreeExpandInfo
    ) => {
      if (expandedKeys === undefined) setUncontrolledExpanded(next)
      onExpand?.(next, info)
    }

    const onToggleExpand = async (
      node: TreeDataNode,
      e: React.MouseEvent
    ) => {
      const key = String(node.key)
      const hasChildren = !!node.children?.length
      const canLoad = !!loadData && !node.isLeaf && !hasChildren

      if (canLoad && !expanded.has(key)) {
        if (loadingKeys.has(key)) return
        setLoadingKeys((p) => new Set(p).add(key))
        try {
          await loadData!(node)
          const next = [...expandedList, node.key]
          setExpandedKeys(next, {
            expanded: true,
            node,
            nativeEvent: e,
          })
        } finally {
          setLoadingKeys((p) => {
            const n = new Set(p)
            n.delete(key)
            return n
          })
        }
        return
      }

      const isExpanded = expanded.has(key)
      const next = isExpanded
        ? expandedList.filter((k) => String(k) !== key)
        : [...expandedList, node.key]
      setExpandedKeys(next, {
        expanded: !isExpanded,
        node,
        nativeEvent: e,
      })
    }

    const onSelectNode = (node: TreeDataNode, e: React.MouseEvent) => {
      if (disabled || node.disabled || node.selectable === false) return
      if (directory && (node.children?.length || (!node.isLeaf && loadData))) {
        // DirectoryTree: click toggles expand as well
        void onToggleExpand(node, e)
      }
      const key = String(node.key)
      const already = selected.has(key)
      let next: React.Key[]
      if (multiple || (e.metaKey || e.ctrlKey)) {
        next = already
          ? selectedList.filter((k) => String(k) !== key)
          : [...selectedList, node.key]
      } else {
        next = already && selectedList.length === 1 ? [] : [node.key]
      }
      if (selectedKeys === undefined) setUncontrolledSelected(next)
      const selectedNodes = next
        .map((k) => findNode(treeData, k))
        .filter(Boolean) as TreeDataNode[]
      onSelect?.(next, {
        selected: !already,
        node,
        selectedNodes,
        event: "select",
        nativeEvent: e,
      })
    }

    const onCheckNode = (node: TreeDataNode, nextChecked: boolean) => {
      if (disabled || node.disabled || node.disableCheckbox) return
      let nextCheckedKeys: React.Key[]
      let nextHalf: React.Key[] = []

      if (checkStrictly) {
        nextCheckedKeys = nextChecked
          ? [...checkedNorm.checked, node.key]
          : checkedNorm.checked.filter((k) => String(k) !== String(node.key))
        nextHalf = checkedNorm.halfChecked
      } else {
        const keys = collectKeys(node)
        if (nextChecked) {
          const set = new Set(checkedNorm.checked.map(String))
          nextCheckedKeys = [...checkedNorm.checked]
          for (const k of keys) {
            if (!set.has(String(k))) nextCheckedKeys.push(k)
          }
        } else {
          const remove = new Set(keys.map(String))
          nextCheckedKeys = checkedNorm.checked.filter(
            (k) => !remove.has(String(k))
          )
        }
        // also sync ancestors: if all siblings checked, check parent — simplified via half compute on read
        const halfSet = computeHalfChecked(treeData, toKeySet(nextCheckedKeys))
        nextHalf = [...halfSet]
      }

      if (checkedKeys === undefined) setUncontrolledChecked(nextCheckedKeys)

      const checkedNodes = nextCheckedKeys
        .map((k) => findNode(treeData, k))
        .filter(Boolean) as TreeDataNode[]

      const payload = checkStrictly
        ? { checked: nextCheckedKeys, halfChecked: nextHalf }
        : nextCheckedKeys

      onCheck?.(payload, {
        checked: nextChecked,
        node,
        checkedNodes,
        event: "check",
      })
    }

    const ctx: TreeContextValue = {
      checkable: isCheckable,
      showIcon: showIcon || directory,
      showLeafIcon: showLineEnabled ? showLineLeafIcon : showLeafIcon,
      showLine: showLineEnabled,
      selectable,
      multiple,
      disabled,
      directory,
      blockNode: blockNode || directory,
      expanded,
      selected,
      checked,
      halfChecked,
      loadingKeys,
      switcherIcon,
      icon,
      titleRender,
      loadData,
      onToggleExpand,
      onSelectNode,
      onCheckNode,
    }

    return (
      <TreeContext.Provider value={ctx}>
        <div
          ref={ref}
          className={cn(
            "box-border text-sm leading-[22px] text-foreground",
            className
          )}
          style={{
            ...style,
            ...(height != null
              ? { maxHeight: height, overflow: "auto" }
              : null),
          }}
        >
          <ul role="tree" className="m-0 list-none p-0">
            {visibleData.length === 0 ? (
              <li className="px-2 py-1 text-muted-foreground">No data</li>
            ) : (
              visibleData.map((node) => (
                <TreeNodeRow key={String(node.key)} node={node} depth={0} />
              ))
            )}
          </ul>
        </div>
      </TreeContext.Provider>
    )
  }
)
Tree.displayName = "Tree"

/** Usage directory — Built-in directory tree */
const DirectoryTree = React.forwardRef<
  HTMLDivElement,
  Omit<TreeProps, "directory">
>((props, ref) => <Tree ref={ref} directory showIcon {...props} />)
DirectoryTree.displayName = "DirectoryTree"

const TreeNamespace = Object.assign(Tree, { DirectoryTree })

export { TreeNamespace as Tree, DirectoryTree, treeNodeVariants }

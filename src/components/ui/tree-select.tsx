import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"
import { Checkbox } from "./checkbox"
import {
  selectTriggerVariants,
  selectTagVariants,
  type SelectValue,
} from "./select"

/**
 * TreeSelect — Ant Design Open Source kit (Figma page TreeSelect).
 * API shape: Ant Design TreeSelect. Trigger reuses Select visually;
 * dropdown is a hierarchical tree (Expanded axis in kit).
 *
 * Figma axes → props:
 *   Expanded → open | Usage: Basic / Multiple / treeData / Checkable / loadData
 */

const treeNodeVariants = cva(
  [
    "relative flex cursor-pointer select-none items-center gap-1 py-[5px] pr-3 text-sm leading-[22px] outline-none",
  ].join(" "),
  {
    variants: {
      state: {
        default: "text-foreground hover:bg-muted",
        active: "bg-primary-bg text-foreground font-medium",
        disabled: "pointer-events-none text-muted-foreground",
      },
    },
    defaultVariants: { state: "default" },
  }
)

export type TreeSelectNode = {
  title?: React.ReactNode
  value: SelectValue
  disabled?: boolean
  children?: TreeSelectNode[]
  checkable?: boolean
  isLeaf?: boolean
  disableCheckbox?: boolean
}

export interface TreeSelectProps {
  treeData?: TreeSelectNode[]
  value?: SelectValue | SelectValue[]
  defaultValue?: SelectValue | SelectValue[]
  onChange?: (
    value: SelectValue | SelectValue[],
    labelList?: React.ReactNode[],
    extra?: { triggerValue?: SelectValue; checked?: boolean }
  ) => void
  multiple?: boolean
  treeCheckable?: boolean | React.ReactNode
  placeholder?: string
  disabled?: boolean
  size?: NonNullable<VariantProps<typeof selectTriggerVariants>["size"]>
  allowClear?: boolean
  showSearch?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  popupClassName?: string
  /** Async load children — Usage Asynchronous loading */
  loadData?: (treeNode: TreeSelectNode) => Promise<void>
  treeDefaultExpandAll?: boolean
  filterTreeNode?:
    | boolean
    | ((input: string, node: TreeSelectNode) => boolean)
  maxTagCount?: number
}

function toArray(value: SelectValue | SelectValue[] | undefined): SelectValue[] {
  if (value === undefined || value === null || value === "") return []
  return Array.isArray(value) ? value : [value]
}

function flattenTree(
  nodes: TreeSelectNode[],
  acc: TreeSelectNode[] = []
): TreeSelectNode[] {
  for (const n of nodes) {
    acc.push(n)
    if (n.children?.length) flattenTree(n.children, acc)
  }
  return acc
}

function findNode(
  nodes: TreeSelectNode[],
  value: SelectValue
): TreeSelectNode | undefined {
  for (const n of nodes) {
    if (String(n.value) === String(value)) return n
    if (n.children?.length) {
      const found = findNode(n.children, value)
      if (found) return found
    }
  }
  return undefined
}

function collectValues(node: TreeSelectNode): SelectValue[] {
  const out: SelectValue[] = [node.value]
  for (const c of node.children ?? []) {
    out.push(...collectValues(c))
  }
  return out
}

function defaultFilter(input: string, node: TreeSelectNode) {
  const title =
    typeof node.title === "string" ? node.title : String(node.value)
  return title.toLowerCase().includes(input.toLowerCase())
}

function filterTree(
  nodes: TreeSelectNode[],
  input: string,
  filterFn: (input: string, node: TreeSelectNode) => boolean
): TreeSelectNode[] {
  if (!input) return nodes
  const walk = (list: TreeSelectNode[]): TreeSelectNode[] => {
    const result: TreeSelectNode[] = []
    for (const n of list) {
      const kids = n.children ? walk(n.children) : []
      if (filterFn(input, n) || kids.length) {
        result.push({ ...n, children: kids.length ? kids : n.children })
      }
    }
    return result
  }
  return walk(nodes)
}

const TreeSelect = React.forwardRef<HTMLButtonElement, TreeSelectProps>(
  (
    {
      treeData = [],
      value,
      defaultValue,
      onChange,
      multiple = false,
      treeCheckable = false,
      placeholder = "Please select",
      disabled = false,
      size = "default",
      allowClear = false,
      showSearch = false,
      open: openProp,
      onOpenChange,
      className,
      popupClassName,
      loadData,
      treeDefaultExpandAll = false,
      filterTreeNode = true,
      maxTagCount,
    },
    ref
  ) => {
    const checkable = !!treeCheckable
    const isMultiple = multiple || checkable

    const [uncontrolled, setUncontrolled] = React.useState<SelectValue[]>(() =>
      toArray(defaultValue)
    )
    const [internalOpen, setInternalOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const [expanded, setExpanded] = React.useState<Set<string>>(() => {
      if (!treeDefaultExpandAll) return new Set()
      return new Set(
        flattenTree(treeData)
          .filter((n) => n.children?.length)
          .map((n) => String(n.value))
      )
    })
    const [loadingKeys, setLoadingKeys] = React.useState<Set<string>>(new Set())
    const searchRef = React.useRef<HTMLInputElement>(null)

    const selected = value !== undefined ? toArray(value) : uncontrolled
    const open = openProp ?? internalOpen
    const filled = selected.length > 0

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (!next) setSearch("")
      if (next && showSearch) {
        requestAnimationFrame(() => searchRef.current?.focus())
      }
    }

    const labelsFor = (vals: SelectValue[]) =>
      vals.map((v) => {
        const n = findNode(treeData, v)
        return n?.title ?? String(v)
      })

    const commit = (
      next: SelectValue[],
      extra?: { triggerValue?: SelectValue; checked?: boolean }
    ) => {
      if (value === undefined) setUncontrolled(next)
      if (isMultiple) {
        onChange?.(next, labelsFor(next), extra)
      } else {
        const v = next[0]
        onChange?.(v ?? "", labelsFor(next), extra)
      }
    }

    const isSelected = (v: SelectValue) =>
      selected.some((s) => String(s) === String(v))

    const toggleExpand = (node: TreeSelectNode) => {
      const key = String(node.value)
      setExpanded((prev) => {
        const next = new Set(prev)
        if (next.has(key)) next.delete(key)
        else next.add(key)
        return next
      })
    }

    const handleLoad = async (node: TreeSelectNode) => {
      if (!loadData || node.children?.length || node.isLeaf) {
        toggleExpand(node)
        return
      }
      const key = String(node.value)
      if (loadingKeys.has(key)) return
      setLoadingKeys((p) => new Set(p).add(key))
      try {
        await loadData(node)
        setExpanded((p) => new Set(p).add(key))
      } finally {
        setLoadingKeys((p) => {
          const n = new Set(p)
          n.delete(key)
          return n
        })
      }
    }

    const handleSelect = (node: TreeSelectNode) => {
      if (node.disabled) return
      if (checkable) {
        handleCheck(node, !isSelected(node.value))
        return
      }
      if (isMultiple) {
        const next = isSelected(node.value)
          ? selected.filter((s) => String(s) !== String(node.value))
          : [...selected, node.value]
        commit(next, { triggerValue: node.value })
      } else {
        commit([node.value], { triggerValue: node.value })
        setOpen(false)
      }
    }

    const handleCheck = (node: TreeSelectNode, checked: boolean) => {
      if (node.disabled || node.disableCheckbox) return
      const keys = collectValues(node)
      let next: SelectValue[]
      if (checked) {
        const set = new Set(selected.map(String))
        next = [...selected]
        for (const k of keys) {
          if (!set.has(String(k))) next.push(k)
        }
      } else {
        const remove = new Set(keys.map(String))
        next = selected.filter((s) => !remove.has(String(s)))
      }
      commit(next, { triggerValue: node.value, checked })
    }

    const removeTag = (v: SelectValue, e: React.MouseEvent) => {
      e.stopPropagation()
      commit(selected.filter((s) => String(s) !== String(v)), {
        triggerValue: v,
        checked: false,
      })
    }

    const filtered = React.useMemo(() => {
      if (filterTreeNode === false || !search) return treeData
      const fn =
        typeof filterTreeNode === "function" ? filterTreeNode : defaultFilter
      return filterTree(treeData, search, fn)
    }, [treeData, search, filterTreeNode])

    const visibleTags = (() => {
      if (!isMultiple) return []
      if (typeof maxTagCount === "number" && selected.length > maxTagCount) {
        return selected.slice(0, maxTagCount)
      }
      return selected
    })()
    const omitted =
      isMultiple && typeof maxTagCount === "number"
        ? Math.max(0, selected.length - maxTagCount)
        : 0

    const singleLabel = filled
      ? (findNode(treeData, selected[0])?.title ?? String(selected[0]))
      : placeholder

    const renderNodes = (nodes: TreeSelectNode[], depth = 0) =>
      nodes.map((node) => {
        const key = String(node.value)
        const hasChildren = !!node.children?.length
        const canLoad = !!loadData && !node.isLeaf && !hasChildren
        const isExpanded = expanded.has(key)
        const selectedHere = isSelected(node.value)
        const state = node.disabled
          ? "disabled"
          : selectedHere && !checkable
            ? "active"
            : "default"
        const showCheckbox =
          checkable && node.checkable !== false && !node.disableCheckbox

        return (
          <React.Fragment key={key}>
            <li
              role="treeitem"
              aria-expanded={hasChildren || canLoad ? isExpanded : undefined}
              aria-selected={selectedHere}
              className={cn(treeNodeVariants({ state }))}
              style={{ paddingLeft: 8 + depth * 16 }}
              onMouseDown={(e) => {
                e.preventDefault()
                handleSelect(node)
              }}
            >
              <button
                type="button"
                className={cn(
                  "inline-flex size-4 shrink-0 items-center justify-center border-0 bg-transparent p-0 text-muted-foreground",
                  !(hasChildren || canLoad) && "invisible"
                )}
                onMouseDown={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  void handleLoad(node)
                }}
                aria-label={isExpanded ? "Collapse" : "Expand"}
              >
                {loadingKeys.has(key) ? (
                  <Icon name="loading" size="xs" spin />
                ) : (
                  <Icon
                    name={isExpanded ? "down" : "right"}
                    size="xs"
                    aria-hidden
                  />
                )}
              </button>
              {showCheckbox ? (
                <span
                  onMouseDown={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                  }}
                >
                  <Checkbox
                    checked={selectedHere}
                    disabled={node.disabled || node.disableCheckbox}
                    onChange={(e) => handleCheck(node, e.target.checked)}
                  />
                </span>
              ) : null}
              <span className="min-w-0 flex-1 truncate">
                {node.title ?? String(node.value)}
              </span>
            </li>
            {isExpanded && hasChildren
              ? renderNodes(node.children!, depth + 1)
              : null}
          </React.Fragment>
        )
      })

    return (
      <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
        <PopoverPrimitive.Trigger asChild>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            data-state={open ? "open" : "closed"}
            className={cn(
              selectTriggerVariants({
                size,
                filled,
                multiple: isMultiple,
              }),
              className
            )}
          >
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1 text-left">
              {isMultiple ? (
                filled ? (
                  <>
                    {visibleTags.map((v) => {
                      const label =
                        findNode(treeData, v)?.title ?? String(v)
                      return (
                        <span
                          key={String(v)}
                          className={cn(
                            selectTagVariants({ size, disabled })
                          )}
                        >
                          <span className="truncate">{label}</span>
                          {!disabled ? (
                            <Icon
                              name="close"
                              size="xs"
                              className="shrink-0 hover:text-foreground"
                              onClick={(e) => removeTag(v, e)}
                            />
                          ) : null}
                        </span>
                      )
                    })}
                    {omitted > 0 ? (
                      <span
                        className={cn(selectTagVariants({ size, disabled }))}
                      >
                        +{omitted}...
                      </span>
                    ) : null}
                    {showSearch && open ? (
                      <input
                        ref={searchRef}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="min-w-[4px] flex-1 border-0 bg-transparent p-0 text-sm outline-none"
                        disabled={disabled}
                      />
                    ) : null}
                  </>
                ) : (
                  <span className="truncate">{placeholder}</span>
                )
              ) : showSearch && open ? (
                <input
                  ref={searchRef}
                  value={search}
                  placeholder={String(singleLabel)}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  disabled={disabled}
                />
              ) : (
                <span className="truncate">{singleLabel}</span>
              )}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-muted-foreground">
              {allowClear && filled ? (
                <Icon
                  name="close"
                  size="sm"
                  className="hover:text-foreground"
                  onClick={(e) => {
                    e.stopPropagation()
                    commit([])
                  }}
                />
              ) : null}
              <Icon name="down" size="sm" aria-hidden />
            </span>
          </button>
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            onOpenAutoFocus={(e) => {
              if (showSearch) e.preventDefault()
            }}
            className={cn(
              "z-50 max-h-64 min-w-[var(--radix-popover-trigger-width)] overflow-auto rounded-[2px] bg-background py-1",
              "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
              popupClassName
            )}
          >
            {showSearch ? (
              <div className="border-b border-divider px-2 py-1">
                <input
                  ref={searchRef}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search"
                  className="h-7 w-full rounded-[2px] border border-border bg-background px-2 text-sm outline-none focus:border-primary"
                />
              </div>
            ) : null}
            <ul role="tree" className="m-0 list-none p-0">
              {filtered.length === 0 ? (
                <li className="px-3 py-[5px] text-sm text-muted-foreground">
                  No data
                </li>
              ) : (
                renderNodes(filtered)
              )}
            </ul>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
TreeSelect.displayName = "TreeSelect"

export { TreeSelect, treeNodeVariants }

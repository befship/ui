import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Cascader — Ant Design Open Source kit (Figma page Cascader).
 * API shape: Ant Design Cascader. Visual from Cascader + Cascader-Menu-Item.
 *
 * Figma axes → props:
 *   Expaned → open | Filled → value present | Multiple → multiple
 *   Menu-Item State/Submenu/Selectable → item states / changeOnSelect
 *   Usage Size → size | Hover expand → expandTrigger
 */

const cascaderTriggerVariants = cva(
  [
    "relative flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[6px] border border-border bg-background text-sm leading-[22px]",
    "transition-colors outline-none",
    "hover:border-primary-hover",
    "focus-within:border-primary focus-within:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-6 rounded-[4px] px-[7px]",
        default: "h-8 px-[11px]",
        lg: "h-10 rounded-[8px] px-[11px] text-base leading-6",
      },
      filled: {
        true: "text-foreground",
        false: "text-muted-foreground",
      },
    },
    defaultVariants: { size: "default", filled: false },
  }
)

const cascaderMenuItemVariants = cva(
  [
    "relative flex h-8 cursor-pointer select-none items-center gap-2 px-3 text-sm leading-[22px] outline-none",
  ].join(" "),
  {
    variants: {
      state: {
        default: "bg-background text-foreground hover:bg-muted",
        active: "bg-primary-bg text-foreground",
        disabled: "pointer-events-none text-muted-foreground",
      },
    },
    defaultVariants: { state: "default" },
  }
)

export type CascaderOption = {
  value: string | number
  label?: React.ReactNode
  disabled?: boolean
  children?: CascaderOption[]
  isLeaf?: boolean
}

export type CascaderValue = Array<string | number>

export interface CascaderProps {
  options?: CascaderOption[]
  value?: CascaderValue
  defaultValue?: CascaderValue
  onChange?: (
    value: CascaderValue,
    selectedOptions: CascaderOption[]
  ) => void
  placeholder?: string
  disabled?: boolean
  /** Usage Size */
  size?: NonNullable<VariantProps<typeof cascaderTriggerVariants>["size"]>
  /** Usage Hover — hover to expand submenu */
  expandTrigger?: "click" | "hover"
  /** Usage Change on select — allow selecting parent */
  changeOnSelect?: boolean
  allowClear?: boolean
  displayRender?: (
    labels: React.ReactNode[],
    selectedOptions: CascaderOption[]
  ) => React.ReactNode
  className?: string
  popupClassName?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Custom trigger — Usage Custom trigger */
  children?: React.ReactNode
}

function findPath(
  options: CascaderOption[],
  value: CascaderValue
): CascaderOption[] {
  const path: CascaderOption[] = []
  let level = options
  for (const v of value) {
    const found = level.find((o) => String(o.value) === String(v))
    if (!found) break
    path.push(found)
    level = found.children ?? []
  }
  return path
}

function defaultDisplay(
  labels: React.ReactNode[],
  _selected: CascaderOption[]
) {
  return labels.map((l, i) => (
    <React.Fragment key={i}>
      {i > 0 ? <span className="mx-1 text-muted-foreground">/</span> : null}
      {l}
    </React.Fragment>
  ))
}

const Cascader = React.forwardRef<HTMLButtonElement, CascaderProps>(
  (
    {
      options = [],
      value,
      defaultValue = [],
      onChange,
      placeholder = "Please Select",
      disabled = false,
      size = "default",
      expandTrigger = "click",
      changeOnSelect = false,
      allowClear = false,
      displayRender = defaultDisplay,
      className,
      popupClassName,
      open: openProp,
      onOpenChange,
      children,
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] =
      React.useState<CascaderValue>(defaultValue)
    const [internalOpen, setInternalOpen] = React.useState(false)
    const [activePath, setActivePath] = React.useState<CascaderValue>([])

    const selected = value ?? uncontrolled
    const open = openProp ?? internalOpen
    const selectedOptions = findPath(options, selected)
    const filled = selected.length > 0

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (next) setActivePath(selected.length ? selected : [])
    }

    const commit = (next: CascaderValue, opts: CascaderOption[]) => {
      if (value === undefined) setUncontrolled(next)
      onChange?.(next, opts)
    }

    const columns = React.useMemo(() => {
      const cols: CascaderOption[][] = [options]
      let level = options
      for (const v of activePath) {
        const found = level.find((o) => String(o.value) === String(v))
        if (!found?.children?.length) break
        cols.push(found.children)
        level = found.children
      }
      return cols
    }, [options, activePath])

    const handleItem = (
      columnIndex: number,
      option: CascaderOption,
      action: "expand" | "select"
    ) => {
      if (option.disabled) return
      const nextPath = [...activePath.slice(0, columnIndex), option.value]
      setActivePath(nextPath)
      const pathOpts = findPath(options, nextPath)
      const isLeaf = !option.children?.length || option.isLeaf

      if (action === "expand") return

      if (isLeaf || changeOnSelect) {
        commit(nextPath, pathOpts)
        if (isLeaf) setOpen(false)
      }
    }

    const labels = selectedOptions.map((o) => o.label ?? String(o.value))
    const display = filled
      ? displayRender(labels, selectedOptions)
      : placeholder

    const triggerInner = children ? (
      children
    ) : (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        className={cn(
          cascaderTriggerVariants({ size, filled }),
          className
        )}
      >
        <span className="min-w-0 flex-1 truncate text-left">{display}</span>
        <span className="inline-flex shrink-0 items-center gap-1 text-muted-foreground">
          {allowClear && filled ? (
            <Icon
              name="close"
              size="sm"
              className="hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation()
                commit([], [])
                setActivePath([])
              }}
            />
          ) : null}
          <Icon name="down" size="sm" aria-hidden />
        </span>
      </button>
    )

    return (
      <PopoverPrimitive.Root
        open={open && !disabled}
        onOpenChange={setOpen}
      >
        <PopoverPrimitive.Trigger asChild>
          {React.isValidElement(triggerInner) ? (
            triggerInner
          ) : (
            <button type="button">{triggerInner}</button>
          )}
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            className={cn(
              "z-50 flex overflow-hidden rounded-[8px] bg-background",
              "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
              popupClassName
            )}
          >
            {columns.map((col, colIndex) => (
              <ul
                key={colIndex}
                role="menu"
                className="m-0 min-w-[111px] list-none border-r border-divider py-1 last:border-r-0"
              >
                {col.map((option) => {
                  const active =
                    String(activePath[colIndex]) === String(option.value)
                  const selectedHere =
                    String(selected[colIndex]) === String(option.value)
                  const hasSub = !!option.children?.length
                  const state = option.disabled
                    ? "disabled"
                    : active || selectedHere
                      ? "active"
                      : "default"

                  return (
                    <li
                      key={String(option.value)}
                      role="menuitem"
                      className={cn(cascaderMenuItemVariants({ state }))}
                      onClick={() => handleItem(colIndex, option, "select")}
                      onMouseEnter={
                        expandTrigger === "hover"
                          ? () => handleItem(colIndex, option, "expand")
                          : undefined
                      }
                    >
                      <span className="min-w-0 flex-1 truncate">
                        {option.label ?? String(option.value)}
                      </span>
                      {selectedHere && !hasSub ? (
                        <Icon
                          name="check"
                          size="xs"
                          className="text-primary"
                          aria-hidden
                        />
                      ) : null}
                      {hasSub ? (
                        <Icon
                          name="right"
                          size="xs"
                          className="text-muted-foreground"
                          aria-hidden
                        />
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            ))}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
Cascader.displayName = "Cascader"

export {
  Cascader,
  cascaderTriggerVariants,
  cascaderMenuItemVariants,
}

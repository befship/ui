import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Collapse — Ant Design Open Source kit (Figma page Collapse).
 * API shape: Ant Design Collapse. Visual from COMPONENT_SET Collapse + Collapse-Item.
 *
 * Figma axes → props:
 *   Borderless → bordered={false} / ghost
 *   Active → open panel keys
 *   Disabled → panel disabled
 *   Item Count → children / items length (not a prop)
 */

type CollapseKey = string | number
type CollapseActiveKey = CollapseKey | CollapseKey[]

export type CollapseExpandIconPosition = "left" | "right"
export type CollapseCollapsible = "header" | "icon" | "disabled"

export type CollapseItemType = {
  key: CollapseKey
  label?: React.ReactNode
  header?: React.ReactNode
  children?: React.ReactNode
  showArrow?: boolean
  extra?: React.ReactNode
  disabled?: boolean
  forceRender?: boolean
  collapsible?: CollapseCollapsible
  className?: string
  style?: React.CSSProperties
}

const collapseVariants = cva("box-border text-[14px] leading-[22px] text-foreground", {
  variants: {
    bordered: {
      true: "rounded-[2px] border border-solid border-border bg-transparent",
      false: "border-0 bg-transparent",
    },
    ghost: {
      true: "border-0 bg-transparent",
      false: "",
    },
  },
  defaultVariants: {
    bordered: true,
    ghost: false,
  },
})

const collapseItemVariants = cva("border-0 border-solid border-border", {
  variants: {
    bordered: {
      true: "border-b last:border-b-0",
      false: "border-b-0",
    },
    ghost: {
      true: "",
      false: "",
    },
    active: {
      true: "",
      false: "",
    },
    disabled: {
      true: "opacity-100",
      false: "",
    },
  },
  compoundVariants: [
    {
      bordered: false,
      active: true,
      class: "bg-[#fafafa]",
    },
    {
      bordered: true,
      active: true,
      class: "bg-white",
    },
  ],
  defaultVariants: {
    bordered: true,
    ghost: false,
    active: false,
    disabled: false,
  },
})

export interface CollapseProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof collapseVariants> {
  activeKey?: CollapseActiveKey
  defaultActiveKey?: CollapseActiveKey
  /** Accordion — only one panel open (Usage: 手风琴) */
  accordion?: boolean
  /** Figma Borderless inverse */
  bordered?: boolean
  /** Alias / Usage: 简洁风格 — no borders */
  ghost?: boolean
  expandIcon?: (panelProps: {
    isActive: boolean
    disabled?: boolean
    panelKey: CollapseKey
  }) => React.ReactNode
  expandIconPosition?: CollapseExpandIconPosition
  onChange?: (key: CollapseKey | CollapseKey[]) => void
  size?: "default" | "small" | "large"
  collapsible?: CollapseCollapsible
  items?: CollapseItemType[]
  children?: React.ReactNode
}

type CollapseContextValue = {
  activeKeys: CollapseKey[]
  accordion: boolean
  bordered: boolean
  ghost: boolean
  expandIcon?: CollapseProps["expandIcon"]
  expandIconPosition: CollapseExpandIconPosition
  collapsible?: CollapseCollapsible
  size: "default" | "small" | "large"
  toggle: (key: CollapseKey) => void
}

const CollapseContext = React.createContext<CollapseContextValue | null>(null)

function normalizeKeys(
  key: CollapseActiveKey | undefined,
  accordion: boolean
): CollapseKey[] {
  if (key === undefined || key === null) return []
  const list = Array.isArray(key) ? key : [key]
  if (accordion) return list.slice(0, 1)
  return list
}

function keysEqual(a: CollapseKey[], b: CollapseKey[]) {
  if (a.length !== b.length) return false
  return a.every((k, i) => String(k) === String(b[i]))
}

function DefaultExpandIcon({ isActive }: { isActive: boolean }) {
  return (
    <Icon
      name="right"
      className={cn(
        "size-3 text-[12px] text-foreground-secondary transition-transform duration-200",
        isActive && "rotate-90"
      )}
    />
  )
}

export interface CollapsePanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  header?: React.ReactNode
  /** @deprecated prefer header — Ant Design alias */
  label?: React.ReactNode
  panelKey?: CollapseKey
  /** React legacy — also accepted as `key` on element */
  id?: string
  showArrow?: boolean
  extra?: React.ReactNode
  disabled?: boolean
  forceRender?: boolean
  collapsible?: CollapseCollapsible
  children?: React.ReactNode
}

const CollapsePanel = React.forwardRef<HTMLDivElement, CollapsePanelProps>(
  (
    {
      className,
      style,
      header,
      label,
      panelKey,
      showArrow = true,
      extra,
      disabled = false,
      forceRender = false,
      collapsible: panelCollapsible,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(CollapseContext)
    if (!ctx) {
      throw new Error("Collapse.Panel must be used within Collapse")
    }

    const key = panelKey ?? ""
    const isActive = ctx.activeKeys.some((k) => String(k) === String(key))
    const collapsible = panelCollapsible ?? ctx.collapsible
    const isDisabled = disabled || collapsible === "disabled"
    const headerTitle = header ?? label

    const iconNode = showArrow
      ? ctx.expandIcon
        ? ctx.expandIcon({ isActive, disabled: isDisabled, panelKey: key })
        : (
            <DefaultExpandIcon isActive={isActive} />
          )
      : null

    const onHeaderClick = () => {
      if (isDisabled) return
      if (collapsible === "icon") return
      ctx.toggle(key)
    }

    const onIconClick = (e: React.MouseEvent) => {
      if (isDisabled) return
      if (collapsible === "header") return
      e.stopPropagation()
      ctx.toggle(key)
    }

    const headerPadding =
      ctx.size === "small"
        ? "px-3 py-2"
        : ctx.size === "large"
          ? "px-4 py-4"
          : "px-4 py-3"

    const contentPadding =
      ctx.size === "small"
        ? "px-3 py-3"
        : ctx.size === "large"
          ? "p-4"
          : "p-4"

    return (
      <div
        ref={ref}
        className={cn(
          collapseItemVariants({
            bordered: ctx.bordered && !ctx.ghost,
            ghost: ctx.ghost,
            active: isActive,
            disabled: isDisabled,
          }),
          className
        )}
        style={style}
        data-state={isActive ? "open" : "closed"}
        {...props}
      >
        <div
          role="button"
          tabIndex={isDisabled ? -1 : 0}
          aria-expanded={isActive}
          aria-disabled={isDisabled || undefined}
          className={cn(
            "flex items-center justify-between outline-none",
            headerPadding,
            ctx.bordered && !ctx.ghost && "border-b border-solid border-border",
            !isActive && ctx.bordered && !ctx.ghost && "border-b-0",
            isDisabled
              ? "cursor-not-allowed text-muted-foreground"
              : "cursor-pointer text-foreground",
            collapsible === "icon" && "cursor-default"
          )}
          onClick={onHeaderClick}
          onKeyDown={(e) => {
            if (isDisabled || collapsible === "icon") return
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              ctx.toggle(key)
            }
          }}
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {ctx.expandIconPosition === "left" && iconNode ? (
              <span
                className={cn(
                  "inline-flex shrink-0 items-center",
                  collapsible === "icon" && !isDisabled && "cursor-pointer"
                )}
                onClick={collapsible === "icon" ? onIconClick : undefined}
              >
                {iconNode}
              </span>
            ) : null}
            <span className="min-w-0 flex-1">{headerTitle}</span>
          </div>
          <div className="ml-3 flex shrink-0 items-center gap-3">
            {extra != null ? <span onClick={(e) => e.stopPropagation()}>{extra}</span> : null}
            {ctx.expandIconPosition === "right" && iconNode ? (
              <span
                className={cn(
                  "inline-flex shrink-0 items-center",
                  collapsible === "icon" && !isDisabled && "cursor-pointer"
                )}
                onClick={collapsible === "icon" ? onIconClick : undefined}
              >
                {iconNode}
              </span>
            ) : null}
          </div>
        </div>
        {isActive || forceRender ? (
          <div
            role="region"
            hidden={!isActive}
            className={cn(
              contentPadding,
              !isActive && "hidden"
            )}
          >
            {children}
          </div>
        ) : null}
      </div>
    )
  }
)
CollapsePanel.displayName = "Collapse.Panel"

function getPanelKey(
  child: React.ReactElement,
  index: number
): CollapseKey {
  const props = child.props as CollapsePanelProps & { key?: CollapseKey }
  if (props.panelKey != null) return props.panelKey
  if (child.key != null && child.key !== "null") {
    const k = String(child.key).replace(/^\.\$/, "")
    return k
  }
  return String(index)
}

const Collapse = React.forwardRef<HTMLDivElement, CollapseProps>(
  (
    {
      className,
      activeKey,
      defaultActiveKey,
      accordion = false,
      bordered = true,
      ghost = false,
      expandIcon,
      expandIconPosition = "left",
      onChange,
      size = "default",
      collapsible,
      items,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState<CollapseKey[]>(() =>
      normalizeKeys(defaultActiveKey, accordion)
    )
    const isControlled = activeKey !== undefined
    const activeKeys = isControlled
      ? normalizeKeys(activeKey, accordion)
      : uncontrolled

    const setActiveKeys = (next: CollapseKey[]) => {
      if (!isControlled) setUncontrolled(next)
      if (accordion) {
        onChange?.(next[0] ?? "")
      } else {
        onChange?.(next)
      }
    }

    const toggle = (key: CollapseKey) => {
      const exists = activeKeys.some((k) => String(k) === String(key))
      let next: CollapseKey[]
      if (accordion) {
        next = exists ? [] : [key]
      } else if (exists) {
        next = activeKeys.filter((k) => String(k) !== String(key))
      } else {
        next = [...activeKeys, key]
      }
      if (keysEqual(next, activeKeys)) return
      setActiveKeys(next)
    }

    const resolvedBordered = ghost ? false : bordered

    const ctx: CollapseContextValue = {
      activeKeys,
      accordion,
      bordered: resolvedBordered,
      ghost: !!ghost,
      expandIcon,
      expandIconPosition,
      collapsible,
      size: size ?? "default",
      toggle,
    }

    let panels: React.ReactNode
    if (items) {
      panels = items.map((item) => (
        <CollapsePanel
          key={String(item.key)}
          panelKey={item.key}
          header={item.header ?? item.label}
          showArrow={item.showArrow}
          extra={item.extra}
          disabled={item.disabled}
          forceRender={item.forceRender}
          collapsible={item.collapsible}
          className={item.className}
          style={item.style}
        >
          {item.children}
        </CollapsePanel>
      ))
    } else {
      panels = React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child
        const key = getPanelKey(child, index)
        return React.cloneElement(
          child as React.ReactElement<CollapsePanelProps>,
          { panelKey: (child.props as CollapsePanelProps).panelKey ?? key }
        )
      })
    }

    return (
      <CollapseContext.Provider value={ctx}>
        <div
          ref={ref}
          className={cn(
            collapseVariants({
              bordered: resolvedBordered,
              ghost: !!ghost,
            }),
            className
          )}
          {...props}
        >
          {panels}
        </div>
      </CollapseContext.Provider>
    )
  }
)
Collapse.displayName = "Collapse"

const CollapseNamespace = Object.assign(Collapse, {
  Panel: CollapsePanel,
})

export {
  CollapseNamespace as Collapse,
  CollapsePanel,
  collapseVariants,
  collapseItemVariants,
}

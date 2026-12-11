import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Tabs — Ant Design Open Source kit (Figma page Tabs).
 * API shape: Ant Design Tabs. Visual from Tabs/Top|Card|Left + Components/Tab*.
 *
 * Figma axes → props:
 *   Tabs/Top Centered|Overflow|Icon|Extra → centered / scroll / icon / tabBarExtraContent
 *   Tabs/Card Size|Closable|Add → size / closable / editable-card + hideAdd
 *   Tabs/Left Overflow|Extra → tabPosition left + scroll / extra
 *   Components/Tab Size medium|large|small → size middle|large|small
 *   Selected / Hovered / Disabled / Icon / Badge → CSS + item props
 */

export type TabsType = "line" | "card" | "editable-card"
export type TabsSize = "small" | "middle" | "large"
export type TabPosition = "top" | "left" | "right" | "bottom"

export type TabItemType = {
  key: string
  label?: React.ReactNode
  children?: React.ReactNode
  disabled?: boolean
  icon?: React.ReactNode
  closable?: boolean
  closeIcon?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

const tabsRootVariants = cva("box-border text-[14px] leading-[22px] text-foreground", {
  variants: {
    tabPosition: {
      top: "flex flex-col",
      bottom: "flex flex-col",
      left: "flex flex-row",
      right: "flex flex-row",
    },
  },
  defaultVariants: {
    tabPosition: "top",
  },
})

const tabNavVariants = cva("relative flex min-w-0", {
  variants: {
    tabPosition: {
      top: "w-full flex-row items-end border-b border-solid border-[#f0f0f0]",
      bottom: "w-full flex-row items-start border-t border-solid border-[#f0f0f0]",
      left: "flex-col items-stretch border-r border-solid border-[#f0f0f0]",
      right: "flex-col items-stretch border-l border-solid border-[#f0f0f0]",
    },
    type: {
      line: "",
      card: "border-0",
      "editable-card": "border-0",
    },
  },
  defaultVariants: {
    tabPosition: "top",
    type: "line",
  },
})

const lineTabVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center gap-2 border-0 bg-transparent",
    "text-foreground outline-none transition-colors",
    "hover:text-primary",
    "disabled:cursor-not-allowed disabled:text-[rgba(0,0,0,0.25)] disabled:hover:text-[rgba(0,0,0,0.25)]",
  ].join(" "),
  {
    variants: {
      size: {
        /** Figma small — h≈38, py 8 */
        small: "px-0 py-2 text-[14px] leading-[22px]",
        /** Figma medium — h≈46, py 12 */
        middle: "px-0 py-3 text-[14px] leading-[22px]",
        /** Figma large — h≈56, py 16, title 16 */
        large: "px-0 py-4 text-[16px] leading-6",
      },
      selected: {
        true: "text-primary",
        false: "",
      },
      vertical: {
        true: "w-full justify-center px-6",
        false: "",
      },
    },
    compoundVariants: [
      { vertical: true, size: "small", class: "py-2" },
      { vertical: true, size: "middle", class: "py-2" },
      { vertical: true, size: "large", class: "py-2" },
    ],
    defaultVariants: {
      size: "middle",
      selected: false,
      vertical: false,
    },
  }
)

const cardTabVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center gap-2",
    "border border-solid border-[#f0f0f0] bg-[#fafafa] text-foreground outline-none transition-colors",
    "hover:text-primary",
    "disabled:cursor-not-allowed disabled:text-[rgba(0,0,0,0.25)] disabled:hover:text-[rgba(0,0,0,0.25)]",
  ].join(" "),
  {
    variants: {
      size: {
        /** Figma small: pad 16/7, h 36 */
        small: "px-4 py-[7px] text-[14px] leading-[22px]",
        /** Figma medium: pad 16/9, h 40 */
        middle: "px-4 py-[9px] text-[14px] leading-[22px]",
        /** Figma large: pad 16/8, font 16, h 40 */
        large: "px-4 py-2 text-[16px] leading-6",
      },
      selected: {
        true: "bg-white text-primary",
        false: "",
      },
      position: {
        top: "mb-[-1px] rounded-t-[2px] border-b-transparent",
        bottom: "mt-[-1px] rounded-b-[2px] border-t-transparent",
        left: "mr-[-1px] rounded-l-[2px] border-r-transparent",
        right: "ml-[-1px] rounded-r-[2px] border-l-transparent",
      },
    },
    compoundVariants: [
      {
        selected: true,
        position: "top",
        class: "border-b-white",
      },
      {
        selected: true,
        position: "bottom",
        class: "border-t-white",
      },
      {
        selected: true,
        position: "left",
        class: "border-r-white",
      },
      {
        selected: true,
        position: "right",
        class: "border-l-white",
      },
    ],
    defaultVariants: {
      size: "middle",
      selected: false,
      position: "top",
    },
  }
)

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof tabsRootVariants> {
  type?: TabsType
  size?: TabsSize
  tabPosition?: TabPosition
  centered?: boolean
  items?: TabItemType[]
  activeKey?: string
  defaultActiveKey?: string
  onChange?: (activeKey: string) => void
  onEdit?: (
    targetKey: string | React.MouseEvent | React.KeyboardEvent,
    action: "add" | "remove"
  ) => void
  tabBarExtraContent?:
    | React.ReactNode
    | { left?: React.ReactNode; right?: React.ReactNode }
  hideAdd?: boolean
  /** Destroy inactive tab pane DOM */
  destroyInactiveTabPane?: boolean
  children?: React.ReactNode
}

export interface TabPaneProps extends React.HTMLAttributes<HTMLDivElement> {
  tab?: React.ReactNode
  /** @deprecated prefer tab — Ant Design alias */
  label?: React.ReactNode
  disabled?: boolean
  icon?: React.ReactNode
  closable?: boolean
  closeIcon?: React.ReactNode
  /** Used when composing via children */
  tabKey?: string
  children?: React.ReactNode
}

function normalizeExtra(
  extra: TabsProps["tabBarExtraContent"]
): { left?: React.ReactNode; right?: React.ReactNode } {
  if (extra == null) return {}
  if (
    typeof extra === "object" &&
    !React.isValidElement(extra) &&
    ("left" in (extra as object) || "right" in (extra as object))
  ) {
    return extra as { left?: React.ReactNode; right?: React.ReactNode }
  }
  return { right: extra as React.ReactNode }
}

function itemsFromChildren(children: React.ReactNode): TabItemType[] {
  const items: TabItemType[] = []
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    const props = child.props as TabPaneProps & { key?: string }
    const key =
      props.tabKey ??
      (child.key != null ? String(child.key).replace(/^\.\$/, "") : undefined)
    if (key == null) return
    items.push({
      key,
      label: props.tab ?? props.label,
      children: props.children,
      disabled: props.disabled,
      icon: props.icon,
      closable: props.closable,
      closeIcon: props.closeIcon,
      className: props.className,
      style: props.style,
    })
  })
  return items
}

function InkBar({
  navRef,
  activeKey,
  tabPosition,
  size,
}: {
  navRef: React.RefObject<HTMLDivElement | null>
  activeKey: string
  tabPosition: TabPosition
  size: TabsSize
}) {
  const [style, setStyle] = React.useState<React.CSSProperties>({
    opacity: 0,
  })
  const vertical = tabPosition === "left" || tabPosition === "right"

  const update = React.useCallback(() => {
    const nav = navRef.current
    if (!nav) return
    const active = nav.querySelector<HTMLElement>(
      `[data-tab-key="${CSS.escape(activeKey)}"]`
    )
    if (!active) {
      setStyle({ opacity: 0 })
      return
    }
    if (vertical) {
      setStyle({
        opacity: 1,
        height: active.offsetHeight,
        top: active.offsetTop,
        width: 2,
        ...(tabPosition === "left"
          ? { right: 0, left: "auto" }
          : { left: 0, right: "auto" }),
      })
    } else {
      setStyle({
        opacity: 1,
        width: active.offsetWidth,
        left: active.offsetLeft,
        height: 2,
        ...(tabPosition === "top"
          ? { bottom: 0, top: "auto" }
          : { top: 0, bottom: "auto" }),
      })
    }
  }, [activeKey, navRef, tabPosition, vertical])

  React.useLayoutEffect(() => {
    update()
    const nav = navRef.current
    if (!nav) return
    const ro = new ResizeObserver(update)
    ro.observe(nav)
    const active = nav.querySelector(`[data-tab-key="${CSS.escape(activeKey)}"]`)
    if (active) ro.observe(active)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [update, activeKey, navRef, size])

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bg-primary transition-[left,top,width,height] duration-200"
      style={style}
    />
  )
}

const TabPane = React.forwardRef<HTMLDivElement, TabPaneProps>(
  ({ children, className, ...props }, ref) => {
    // Rendered only as marker for children composition; Tabs maps panes itself.
    void props
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }
)
TabPane.displayName = "Tabs.TabPane"

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      type = "line",
      size = "middle",
      tabPosition = "top",
      centered = false,
      items: itemsProp,
      activeKey: activeKeyProp,
      defaultActiveKey,
      onChange,
      onEdit,
      tabBarExtraContent,
      hideAdd = false,
      destroyInactiveTabPane = false,
      children,
      ...props
    },
    ref
  ) => {
    const items = React.useMemo(() => {
      if (itemsProp) return itemsProp
      return itemsFromChildren(children)
    }, [itemsProp, children])

    const firstEnabled = items.find((i) => !i.disabled)?.key ?? items[0]?.key ?? ""
    const [uncontrolled, setUncontrolled] = React.useState(
      defaultActiveKey ?? firstEnabled
    )
    const activeKey =
      activeKeyProp !== undefined ? activeKeyProp : uncontrolled

    const setActiveKey = (key: string) => {
      if (activeKeyProp === undefined) setUncontrolled(key)
      onChange?.(key)
    }

    const resolvedType = type ?? "line"
    const resolvedSize = size ?? "middle"
    const resolvedPosition = tabPosition ?? "top"
    const isCard =
      resolvedType === "card" || resolvedType === "editable-card"
    const isEditable = resolvedType === "editable-card"
    const vertical =
      resolvedPosition === "left" || resolvedPosition === "right"
    const extra = normalizeExtra(tabBarExtraContent)

    const scrollRef = React.useRef<HTMLDivElement>(null)
    const navListRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
      const list = navListRef.current
      if (!list) return
      const active = list.querySelector<HTMLElement>(
        `[data-tab-key="${CSS.escape(activeKey)}"]`
      )
      active?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "smooth",
      })
    }, [activeKey])

    const onRemove = (
      e: React.MouseEvent | React.KeyboardEvent,
      key: string
    ) => {
      e.stopPropagation()
      e.preventDefault()
      onEdit?.(key, "remove")
    }

    const onAdd = (e: React.MouseEvent) => {
      onEdit?.(e, "add")
    }

    const renderTab = (item: TabItemType) => {
      const selected = item.key === activeKey
      const closable =
        item.closable ?? (isEditable ? true : false)
      const tabClass = isCard
        ? cardTabVariants({
            size: resolvedSize,
            selected,
            position: resolvedPosition,
          })
        : lineTabVariants({
            size: resolvedSize,
            selected,
            vertical,
          })

      return (
        <button
          key={item.key}
          type="button"
          role="tab"
          data-tab-key={item.key}
          aria-selected={selected}
          disabled={item.disabled}
          className={cn(tabClass, !isCard && !vertical && "mr-8 last:mr-0", item.className)}
          style={item.style}
          onClick={() => {
            if (item.disabled) return
            setActiveKey(item.key)
          }}
        >
          {item.icon ? (
            <span className="inline-flex shrink-0 items-center [&_svg]:size-[14px]">
              {item.icon}
            </span>
          ) : null}
          <span className="truncate">{item.label}</span>
          {closable && !item.disabled ? (
            <span
              role="button"
              tabIndex={0}
              aria-label="Remove tab"
              className="ml-1 inline-flex size-3.5 items-center justify-center rounded-sm text-[rgba(0,0,0,0.45)] hover:bg-black/5 hover:text-foreground"
              onClick={(e) => onRemove(e, item.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onRemove(e, item.key)
              }}
            >
              {item.closeIcon ?? <Icon name="close" className="size-3" />}
            </span>
          ) : null}
        </button>
      )
    }

    const navInner = (
      <div
        ref={scrollRef}
        className={cn(
          "relative min-w-0 flex-1",
          vertical
            ? "max-h-full overflow-y-auto"
            : "overflow-x-auto overflow-y-hidden",
          centered && !vertical && "flex justify-center"
        )}
      >
        <div
          ref={navListRef}
          role="tablist"
          aria-orientation={vertical ? "vertical" : "horizontal"}
          className={cn(
            "relative flex",
            vertical ? "flex-col" : "flex-row flex-nowrap items-end",
            isCard && !vertical && "gap-0",
            centered && !vertical && "justify-center"
          )}
        >
          {items.map(renderTab)}
          {isEditable && !hideAdd ? (
            <button
              type="button"
              aria-label="Add tab"
              className={cn(
                cardTabVariants({
                  size: resolvedSize,
                  selected: false,
                  position: resolvedPosition,
                }),
                "px-4 text-foreground-secondary hover:text-primary"
              )}
              onClick={onAdd}
            >
              <Icon name="plus" className="size-3.5" />
            </button>
          ) : null}
          {!isCard ? (
            <InkBar
              navRef={navListRef}
              activeKey={activeKey}
              tabPosition={resolvedPosition}
              size={resolvedSize}
            />
          ) : null}
        </div>
      </div>
    )

    const nav = (
      <div
        className={cn(
          tabNavVariants({ tabPosition: resolvedPosition, type: resolvedType }),
          isCard &&
            (resolvedPosition === "top"
              ? "border-b border-solid border-[#f0f0f0]"
              : resolvedPosition === "bottom"
                ? "border-t border-solid border-[#f0f0f0]"
                : resolvedPosition === "left"
                  ? "border-r border-solid border-[#f0f0f0]"
                  : "border-l border-solid border-[#f0f0f0]")
        )}
      >
        {extra.left != null ? (
          <div className="mr-4 flex shrink-0 items-center self-center">
            {extra.left}
          </div>
        ) : null}
        {navInner}
        {extra.right != null ? (
          <div className="ml-4 flex shrink-0 items-center self-center">
            {extra.right}
          </div>
        ) : null}
      </div>
    )

    const panes = items.map((item) => {
      const selected = item.key === activeKey
      if (!selected && destroyInactiveTabPane) return null
      if (!selected && !item.children) return null
      return (
        <div
          key={item.key}
          role="tabpanel"
          hidden={!selected}
          className={cn(!selected && "hidden")}
        >
          {item.children}
        </div>
      )
    })

    const content = (
      <div className="min-w-0 flex-1 py-4 outline-none">{panes}</div>
    )

    const isBottom = resolvedPosition === "bottom"
    const isRight = resolvedPosition === "right"

    return (
      <div
        ref={ref}
        className={cn(
          tabsRootVariants({ tabPosition: resolvedPosition }),
          className
        )}
        {...props}
      >
        {isBottom || isRight ? (
          <>
            {content}
            {nav}
          </>
        ) : (
          <>
            {nav}
            {content}
          </>
        )}
      </div>
    )
  }
)
Tabs.displayName = "Tabs"

const TabsNamespace = Object.assign(Tabs, {
  TabPane,
})

export {
  TabsNamespace as Tabs,
  TabPane,
  tabsRootVariants,
  lineTabVariants,
  cardTabVariants,
}

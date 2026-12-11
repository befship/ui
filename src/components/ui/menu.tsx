import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Menu — Ant Design Open Source kit (Figma page Menu).
 * API shape: items-driven (Ant Design 4.20+). Visual from Menu + Inline/Horizontal/Vertical item sets.
 *
 * Figma axes → props:
 *   Mode → mode | Collapsed → inlineCollapsed
 *   Selected/Hovered/Disabled → selectedKeys / CSS / disabled
 *   Usage themes light|dark → theme
 */

const menuVariants = cva("m-0 list-none p-0 text-sm leading-[22px]", {
  variants: {
    mode: {
      /** Figma Mode=inline */
      inline: "flex w-full flex-col gap-0 bg-background",
      /** Figma Mode=vertical — pop-up submenus */
      vertical: "flex w-full flex-col gap-0 bg-background",
      /** Figma Mode=horizontal */
      horizontal: "flex flex-row flex-wrap items-stretch bg-background",
    },
    theme: {
      light: "text-foreground",
      dark: "bg-layout-sider text-[rgba(255,255,255,0.65)]",
    },
    inlineCollapsed: {
      true: "w-20",
      false: "",
    },
  },
  defaultVariants: {
    mode: "inline",
    theme: "light",
    inlineCollapsed: false,
  },
})

const menuItemVariants = cva(
  [
    "relative flex cursor-pointer select-none items-center gap-2.5 outline-none transition-colors",
    "[&_svg]:size-[14px] [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      mode: {
        inline: "h-10 px-6",
        vertical: "h-10 px-4",
        horizontal: "h-[46px] px-5",
      },
      theme: {
        light: "text-foreground hover:text-primary",
        dark: "text-[rgba(255,255,255,0.65)] hover:text-white",
      },
      selected: {
        true: "",
        false: "",
      },
      disabled: {
        true: "pointer-events-none text-muted-foreground",
        false: "",
      },
      level: {
        1: "",
        2: "",
        3: "",
      },
    },
    compoundVariants: [
      {
        theme: "light",
        selected: true,
        class: "bg-primary-bg text-primary",
      },
      {
        theme: "dark",
        selected: true,
        class: "bg-primary text-white",
      },
      {
        mode: "inline",
        selected: true,
        theme: "light",
        class: "after:absolute after:inset-y-0 after:right-0 after:w-0.5 after:bg-primary",
      },
      { level: 2, mode: "inline", class: "pl-12" },
      { level: 3, mode: "inline", class: "pl-16" },
    ],
    defaultVariants: {
      mode: "inline",
      theme: "light",
      selected: false,
      disabled: false,
      level: 1,
    },
  }
)

export type MenuMode = NonNullable<VariantProps<typeof menuVariants>["mode"]>
export type MenuTheme = NonNullable<VariantProps<typeof menuVariants>["theme"]>

export type MenuItemType = {
  key: React.Key
  label?: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
  type?: "item" | "group" | "divider"
  children?: MenuItemType[]
  onClick?: () => void
  className?: string
}

export interface MenuProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, "onClick" | "onSelect">,
    VariantProps<typeof menuVariants> {
  items?: MenuItemType[]
  selectedKeys?: React.Key[]
  defaultSelectedKeys?: React.Key[]
  openKeys?: React.Key[]
  defaultOpenKeys?: React.Key[]
  /** Usage: collapse other submenus when opening one */
  openCurrentOnly?: boolean
  onSelect?: (info: { key: React.Key; selectedKeys: React.Key[] }) => void
  onOpenChange?: (openKeys: React.Key[]) => void
  onClick?: (info: { key: React.Key }) => void
}

type MenuContextValue = {
  mode: MenuMode
  theme: MenuTheme
  inlineCollapsed: boolean
  selectedKeys: React.Key[]
  openKeys: React.Key[]
  toggleOpen: (key: React.Key) => void
  select: (key: React.Key) => void
  onClick?: (info: { key: React.Key }) => void
}

const MenuContext = React.createContext<MenuContextValue | null>(null)

function useMenu() {
  const ctx = React.useContext(MenuContext)
  if (!ctx) throw new Error("Menu compound used outside <Menu>")
  return ctx
}

function MenuGroupLabel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { theme, inlineCollapsed } = useMenu()
  if (inlineCollapsed) return null
  return (
    <li
      className={cn(
        "px-6 py-2 text-sm",
        theme === "dark" ? "text-[rgba(255,255,255,0.35)]" : "text-foreground-secondary",
        className
      )}
    >
      {children}
    </li>
  )
}

function SubMenu({
  item,
  level,
}: {
  item: MenuItemType
  level: 1 | 2 | 3
}) {
  const {
    mode,
    theme,
    inlineCollapsed,
    openKeys,
    selectedKeys,
    toggleOpen,
  } = useMenu()
  const open = openKeys.includes(item.key)
  const childSelected = React.useMemo(() => {
    const walk = (nodes?: MenuItemType[]): boolean =>
      !!nodes?.some(
        (n) =>
          selectedKeys.includes(n.key) ||
          (n.children ? walk(n.children) : false)
      )
    return walk(item.children)
  }, [item.children, selectedKeys])

  const isPopup = mode === "vertical" || mode === "horizontal" || inlineCollapsed

  return (
    <li className={cn("relative", item.className)}>
      <div
        role="menuitem"
        aria-expanded={open}
        tabIndex={item.disabled ? -1 : 0}
        className={cn(
          menuItemVariants({
            mode,
            theme,
            selected: childSelected && !open,
            disabled: !!item.disabled,
            level,
          }),
          "w-full justify-between"
        )}
        onClick={() => {
          if (item.disabled) return
          toggleOpen(item.key)
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            toggleOpen(item.key)
          }
        }}
      >
        <span className="inline-flex min-w-0 items-center gap-2.5">
          {item.icon}
          {!inlineCollapsed ? <span className="truncate">{item.label}</span> : null}
        </span>
        {!inlineCollapsed ? (
          mode === "horizontal" ? (
            <Icon
              name="down"
              size="xs"
              className={cn("transition-transform", open && "rotate-180")}
              aria-hidden
            />
          ) : (
            <Icon
              name="right"
              size="xs"
              className={cn(
                "transition-transform",
                open && !isPopup && "rotate-90"
              )}
              aria-hidden
            />
          )
        ) : null}
      </div>

      {open && item.children ? (
        <ul
          role="menu"
          className={cn(
            "m-0 list-none p-0",
            isPopup
              ? cn(
                  "absolute z-50 min-w-[160px] rounded-[2px] py-1",
                  "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
                  theme === "dark" ? "bg-layout-sider" : "bg-background",
                  mode === "horizontal" ? "left-0 top-full mt-0.5" : "left-full top-0 ml-1"
                )
              : "flex flex-col"
          )}
        >
          {item.children.map((child) => (
            <MenuNode key={child.key} item={child} level={Math.min(3, level + 1) as 1 | 2 | 3} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

function MenuNode({
  item,
  level,
}: {
  item: MenuItemType
  level: 1 | 2 | 3
}) {
  const { mode, theme, inlineCollapsed, selectedKeys, select, onClick } = useMenu()

  if (item.type === "divider") {
    return (
      <li
        role="separator"
        className={cn(
          "my-1 h-px",
          theme === "dark" ? "bg-white/10" : "bg-divider"
        )}
      />
    )
  }

  if (item.type === "group") {
    return (
      <React.Fragment>
        <MenuGroupLabel>{item.label}</MenuGroupLabel>
        {item.children?.map((child) => (
          <MenuNode key={child.key} item={child} level={level} />
        ))}
      </React.Fragment>
    )
  }

  if (item.children?.length) {
    return <SubMenu item={item} level={level} />
  }

  const selected = selectedKeys.includes(item.key)

  return (
    <li role="none" className={item.className}>
      <div
        role="menuitem"
        tabIndex={item.disabled ? -1 : 0}
        aria-current={selected ? "page" : undefined}
        className={cn(
          menuItemVariants({
            mode,
            theme,
            selected,
            disabled: !!item.disabled,
            level: inlineCollapsed ? 1 : level,
          }),
          inlineCollapsed && "justify-center px-0"
        )}
        onClick={() => {
          if (item.disabled) return
          item.onClick?.()
          select(item.key)
          onClick?.({ key: item.key })
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            if (item.disabled) return
            select(item.key)
            onClick?.({ key: item.key })
          }
        }}
      >
        {item.icon}
        {!inlineCollapsed ? <span className="truncate">{item.label}</span> : null}
      </div>
    </li>
  )
}

const Menu = React.forwardRef<HTMLUListElement, MenuProps>(
  (
    {
      className,
      mode = "inline",
      theme = "light",
      inlineCollapsed = false,
      items,
      selectedKeys: selectedKeysProp,
      defaultSelectedKeys = [],
      openKeys: openKeysProp,
      defaultOpenKeys = [],
      openCurrentOnly = false,
      onSelect,
      onOpenChange,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const [innerSelected, setInnerSelected] = React.useState(defaultSelectedKeys)
    const [innerOpen, setInnerOpen] = React.useState(defaultOpenKeys)

    const selectedKeys = selectedKeysProp ?? innerSelected
    const openKeys = openKeysProp ?? innerOpen

    const resolvedMode = (mode ?? "inline") as MenuMode
    const resolvedTheme = (theme ?? "light") as MenuTheme
    const collapsed = !!inlineCollapsed

    const select = (key: React.Key) => {
      const next = [key]
      if (selectedKeysProp === undefined) setInnerSelected(next)
      onSelect?.({ key, selectedKeys: next })
    }

    const toggleOpen = (key: React.Key) => {
      let next: React.Key[]
      if (openKeys.includes(key)) {
        next = openKeys.filter((k) => k !== key)
      } else if (openCurrentOnly) {
        next = [key]
      } else {
        next = [...openKeys, key]
      }
      if (openKeysProp === undefined) setInnerOpen(next)
      onOpenChange?.(next)
    }

    return (
      <MenuContext.Provider
        value={{
          mode: resolvedMode,
          theme: resolvedTheme,
          inlineCollapsed: collapsed,
          selectedKeys,
          openKeys,
          toggleOpen,
          select,
          onClick,
        }}
      >
        <ul
          ref={ref}
          role="menu"
          data-mode={resolvedMode}
          data-theme={resolvedTheme}
          className={cn(
            menuVariants({
              mode: resolvedMode,
              theme: resolvedTheme,
              inlineCollapsed: collapsed,
            }),
            className
          )}
          {...props}
        >
          {items
            ? items.map((item) => (
                <MenuNode key={item.key} item={item} level={1} />
              ))
            : children}
        </ul>
      </MenuContext.Provider>
    )
  }
)
Menu.displayName = "Menu"

const MenuItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement> & {
    itemKey: React.Key
    icon?: React.ReactNode
    disabled?: boolean
  }
>(({ className, itemKey, icon, disabled, children, ...props }, ref) => {
  const { mode, theme, inlineCollapsed, selectedKeys, select, onClick } = useMenu()
  const selected = selectedKeys.includes(itemKey)
  return (
    <li ref={ref} role="none" className={className} {...props}>
      <div
        role="menuitem"
        tabIndex={disabled ? -1 : 0}
        className={cn(
          menuItemVariants({
            mode,
            theme,
            selected,
            disabled: !!disabled,
            level: 1,
          }),
          inlineCollapsed && "justify-center px-0"
        )}
        onClick={() => {
          if (disabled) return
          select(itemKey)
          onClick?.({ key: itemKey })
        }}
      >
        {icon}
        {!inlineCollapsed ? children : null}
      </div>
    </li>
  )
})
MenuItem.displayName = "MenuItem"

const MenuDivider = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => {
  const { theme } = useMenu()
  return (
    <li
      ref={ref}
      role="separator"
      className={cn(
        "my-1 h-px",
        theme === "dark" ? "bg-white/10" : "bg-divider",
        className
      )}
      {...props}
    />
  )
})
MenuDivider.displayName = "MenuDivider"

type MenuCompound = typeof Menu & {
  Item: typeof MenuItem
  Divider: typeof MenuDivider
}

const MenuExport = Menu as MenuCompound
MenuExport.Item = MenuItem
MenuExport.Divider = MenuDivider

export {
  MenuExport as Menu,
  MenuItem,
  MenuDivider,
  menuVariants,
  menuItemVariants,
}

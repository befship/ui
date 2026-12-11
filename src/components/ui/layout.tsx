import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Layout — Ant Design Open Source kit (Figma page Layout).
 * Compound API from Usage Component Overview:
 *   Layout · Header · Sider · Content · Footer
 *
 * Spec tokens from Usage:
 *   Header 64px (landing 80) · aside 200+8n · grid unit 8
 */

type LayoutContextValue = {
  siderHook: {
    addSider: (id: string) => void
    removeSider: (id: string) => void
  }
}

const LayoutContext = React.createContext<LayoutContextValue | null>(null)

const SiderContext = React.createContext<{
  collapsed: boolean
  collapsible: boolean
}>({ collapsed: false, collapsible: false })

const layoutVariants = cva("flex min-h-0 w-full flex-auto", {
  variants: {
    direction: {
      vertical: "flex-col",
      horizontal: "flex-row",
    },
  },
  defaultVariants: {
    direction: "vertical",
  },
})

export interface LayoutProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof layoutVariants> {
  hasSider?: boolean
}

const Layout = React.forwardRef<HTMLElement, LayoutProps>(
  ({ className, hasSider, direction, children, ...props }, ref) => {
    const [siders, setSiders] = React.useState<string[]>([])

    const siderHook = React.useMemo(
      () => ({
        addSider: (id: string) =>
          setSiders((prev) => (prev.includes(id) ? prev : [...prev, id])),
        removeSider: (id: string) =>
          setSiders((prev) => prev.filter((s) => s !== id)),
      }),
      []
    )

    const detectedHorizontal =
      hasSider === true || (hasSider !== false && siders.length > 0)

    return (
      <LayoutContext.Provider value={{ siderHook }}>
        <section
          ref={ref}
          className={cn(
            layoutVariants({
              direction: direction ?? (detectedHorizontal ? "horizontal" : "vertical"),
            }),
            "bg-layout-body text-foreground",
            className
          )}
          {...props}
        >
          {children}
        </section>
      </LayoutContext.Provider>
    )
  }
)
Layout.displayName = "Layout"

export interface LayoutHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Usage: top nav 64 · landing 80 */
  height?: number
}

const LayoutHeader = React.forwardRef<HTMLElement, LayoutHeaderProps>(
  ({ className, height = 64, style, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "flex h-16 w-full flex-none items-center bg-layout-header px-6 text-white",
        className
      )}
      style={{ height, lineHeight: `${height}px`, ...style }}
      {...props}
    />
  )
)
LayoutHeader.displayName = "Layout.Header"

export interface LayoutFooterProps extends React.HTMLAttributes<HTMLElement> {}

const LayoutFooter = React.forwardRef<HTMLElement, LayoutFooterProps>(
  ({ className, ...props }, ref) => (
    <footer
      ref={ref}
      className={cn(
        "flex flex-none items-center justify-center bg-layout-body px-12 py-6 text-sm text-black/45",
        className
      )}
      {...props}
    />
  )
)
LayoutFooter.displayName = "Layout.Footer"

export interface LayoutContentProps extends React.HTMLAttributes<HTMLElement> {}

const LayoutContent = React.forwardRef<HTMLElement, LayoutContentProps>(
  ({ className, ...props }, ref) => (
    <main
      ref={ref}
      className={cn("min-h-0 flex-auto", className)}
      {...props}
    />
  )
)
LayoutContent.displayName = "Layout.Content"

export interface LayoutSiderProps extends React.HTMLAttributes<HTMLElement> {
  /** Usage aside formula 200+8n; default 200 */
  width?: number | string
  collapsedWidth?: number | string
  collapsible?: boolean
  collapsed?: boolean
  defaultCollapsed?: boolean
  reverseArrow?: boolean
  trigger?: React.ReactNode | null
  zeroWidthTriggerStyle?: React.CSSProperties
  breakpoint?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl"
  onCollapse?: (collapsed: boolean, type: "clickTrigger" | "responsive") => void
  onBreakpoint?: (broken: boolean) => void
  theme?: "light" | "dark"
}

const siderBreakpoints: Record<string, number> = {
  xs: 480,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
}

const LayoutSider = React.forwardRef<HTMLElement, LayoutSiderProps>(
  (
    {
      className,
      width = 200,
      collapsedWidth = 80,
      collapsible = false,
      collapsed: collapsedProp,
      defaultCollapsed = false,
      reverseArrow = false,
      trigger,
      zeroWidthTriggerStyle,
      breakpoint,
      onCollapse,
      onBreakpoint,
      theme = "dark",
      children,
      style,
      ...props
    },
    ref
  ) => {
    const [collapsedState, setCollapsedState] = React.useState(defaultCollapsed)
    const collapsed = collapsedProp ?? collapsedState
    const layout = React.useContext(LayoutContext)
    const id = React.useId()

    React.useEffect(() => {
      layout?.siderHook.addSider(id)
      return () => layout?.siderHook.removeSider(id)
    }, [id, layout])

    React.useEffect(() => {
      if (!breakpoint) return
      const mq = window.matchMedia(
        `(max-width: ${siderBreakpoints[breakpoint] - 1}px)`
      )
      const handle = (e: MediaQueryListEvent | MediaQueryList) => {
        const broken = "matches" in e ? e.matches : mq.matches
        onBreakpoint?.(broken)
        if (broken) {
          setCollapsedState(true)
          onCollapse?.(true, "responsive")
        }
      }
      handle(mq)
      mq.addEventListener("change", handle as (e: MediaQueryListEvent) => void)
      return () =>
        mq.removeEventListener(
          "change",
          handle as (e: MediaQueryListEvent) => void
        )
    }, [breakpoint, onBreakpoint, onCollapse])

    const rawWidth = collapsed ? collapsedWidth : width
    const siderWidth =
      typeof rawWidth === "number" ? `${rawWidth}px` : String(rawWidth)
    const isZero = collapsed && Number(collapsedWidth) === 0

    const toggle = () => {
      const next = !collapsed
      setCollapsedState(next)
      onCollapse?.(next, "clickTrigger")
    }

    const defaultTrigger = (
      <div
        className={cn(
          "flex h-12 cursor-pointer items-center justify-center text-white",
          theme === "dark" ? "bg-layout-trigger" : "bg-white text-foreground border-t border-border"
        )}
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            toggle()
          }
        }}
        aria-label={collapsed ? "Expand sider" : "Collapse sider"}
      >
        <Icon name={collapsed ? "menu-unfold" : "menu-fold"} size="md" />
      </div>
    )

    return (
      <SiderContext.Provider value={{ collapsed, collapsible }}>
        <aside
          ref={ref}
          className={cn(
            "relative flex flex-none flex-col transition-[flex,max-width,min-width] duration-200",
            theme === "dark"
              ? "bg-layout-sider text-white"
              : "bg-white text-foreground border-r border-border",
            isZero && "overflow-visible",
            className
          )}
          style={{
            flex: `0 0 ${siderWidth}`,
            maxWidth: siderWidth,
            minWidth: siderWidth,
            width: siderWidth,
            ...style,
          }}
          {...props}
        >
          <div className="flex h-full flex-auto flex-col overflow-y-auto overflow-x-hidden">
            {children}
          </div>
          {collapsible
            ? trigger === null
              ? null
              : (trigger ?? defaultTrigger)
            : null}
          {isZero ? (
            <span
              className={cn(
                "absolute top-16 z-10 flex h-10 w-9 cursor-pointer items-center justify-center rounded-r text-white",
                theme === "dark" ? "bg-layout-sider" : "bg-primary",
                reverseArrow && "right-full left-auto rounded-l rounded-r-none"
              )}
              style={zeroWidthTriggerStyle}
              onClick={toggle}
              role="button"
              tabIndex={0}
              aria-label="Expand sider"
            >
              <Icon name="menu-unfold" size="md" />
            </span>
          ) : null}
        </aside>
      </SiderContext.Provider>
    )
  }
)
LayoutSider.displayName = "Layout.Sider"

const LayoutNamespace = Object.assign(Layout, {
  Header: LayoutHeader,
  Footer: LayoutFooter,
  Content: LayoutContent,
  Sider: LayoutSider,
})

export {
  LayoutNamespace as Layout,
  LayoutHeader,
  LayoutFooter,
  LayoutContent,
  LayoutSider,
  layoutVariants,
  SiderContext,
}

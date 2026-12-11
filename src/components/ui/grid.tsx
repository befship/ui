import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Grid — Ant Design Open Source kit (Figma page Grid).
 * 24-column flex grid. Usage is the API authority (no COMPONENT_SET on page).
 *
 * Row + Col; content only in Col; Col only in Row.
 */

type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl" | "xxl"

/** Kit references Bootstrap-like responsive presets */
const breakpointMin: Record<Breakpoint, number> = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
}

const breakpointOrder: Breakpoint[] = ["xs", "sm", "md", "lg", "xl", "xxl"]

type Gutter = number | Partial<Record<Breakpoint, number>>
type ColSpan = number | string

export type ColSize =
  | ColSpan
  | {
      span?: ColSpan
      offset?: number
      order?: number
      push?: number
      pull?: number
      flex?: string | number
    }

const rowVariants = cva("flex flex-row flex-wrap min-w-0", {
  variants: {
    justify: {
      start: "justify-start",
      end: "justify-end",
      center: "justify-center",
      "space-around": "justify-around",
      "space-between": "justify-between",
      "space-evenly": "justify-evenly",
    },
    align: {
      top: "items-start",
      middle: "items-center",
      bottom: "items-end",
      stretch: "items-stretch",
    },
  },
  defaultVariants: {
    justify: "start",
    align: "top",
  },
})

type RowContextValue = {
  gutters: [number, number]
}

const RowContext = React.createContext<RowContextValue>({ gutters: [0, 0] })

function useWindowWidth(): number {
  const [width, setWidth] = React.useState(1200)
  React.useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])
  return width
}

function resolveGutterValue(g: Gutter | undefined, width: number): number {
  if (g == null) return 0
  if (typeof g === "number") return g
  let current = 0
  for (const bp of breakpointOrder) {
    if (width >= breakpointMin[bp] && g[bp] != null) current = g[bp]!
  }
  return current
}

function useMediaGutter(
  gutter: Gutter | [Gutter, Gutter] | undefined
): [number, number] {
  const width = useWindowWidth()
  if (gutter == null) return [0, 0]
  if (Array.isArray(gutter)) {
    return [
      resolveGutterValue(gutter[0], width),
      resolveGutterValue(gutter[1], width),
    ]
  }
  return [resolveGutterValue(gutter, width), 0]
}

export interface RowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof rowVariants> {
  /** Grid spacing; object for responsive; tuple [horizontal, vertical] */
  gutter?: Gutter | [Gutter, Gutter]
  wrap?: boolean
  children?: React.ReactNode
}

const Row = React.forwardRef<HTMLDivElement, RowProps>(
  (
    {
      className,
      gutter,
      justify,
      align,
      wrap = true,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const gutters = useMediaGutter(gutter)
    const [h, v] = gutters

    return (
      <RowContext.Provider value={{ gutters }}>
        <div
          ref={ref}
          className={cn(
            rowVariants({ justify, align }),
            !wrap && "flex-nowrap",
            className
          )}
          style={{
            marginLeft: h ? -h / 2 : undefined,
            marginRight: h ? -h / 2 : undefined,
            rowGap: v || undefined,
            ...style,
          }}
          {...props}
        >
          {children}
        </div>
      </RowContext.Provider>
    )
  }
)
Row.displayName = "Row"

function normalizeColSize(size?: ColSize): {
  span?: number
  offset?: number
  order?: number
  push?: number
  pull?: number
  flex?: string | number
} {
  if (size == null) return {}
  if (typeof size === "number" || typeof size === "string") {
    return { span: Number(size) }
  }
  return {
    ...size,
    span: size.span != null ? Number(size.span) : undefined,
  }
}

export interface ColProps extends React.HTMLAttributes<HTMLDivElement> {
  span?: ColSpan
  offset?: number
  order?: number
  push?: number
  pull?: number
  /** Usage: fill rest */
  flex?: string | number
  xs?: ColSize
  sm?: ColSize
  md?: ColSize
  lg?: ColSize
  xl?: ColSize
  xxl?: ColSize
}

const Col = React.forwardRef<HTMLDivElement, ColProps>(
  (
    {
      className,
      span,
      offset,
      order,
      push,
      pull,
      flex,
      xs,
      sm,
      md,
      lg,
      xl,
      xxl,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const { gutters } = React.useContext(RowContext)
    const [h] = gutters
    const width = useWindowWidth()

    const responsive = React.useMemo(() => {
      let merged = normalizeColSize({
        span,
        offset,
        order,
        push,
        pull,
        flex,
      })
      const map: Partial<Record<Breakpoint, ColSize | undefined>> = {
        xs,
        sm,
        md,
        lg,
        xl,
        xxl,
      }
      for (const bp of breakpointOrder) {
        if (width >= breakpointMin[bp] && map[bp] != null) {
          merged = { ...merged, ...normalizeColSize(map[bp]) }
        }
      }
      return merged
    }, [span, offset, order, push, pull, flex, xs, sm, md, lg, xl, xxl, width])

    const colSpan = responsive.span
    const hidden = colSpan === 0
    const flexStyle: React.CSSProperties = {}

    if (responsive.flex != null) {
      flexStyle.flex =
        typeof responsive.flex === "number"
          ? `${responsive.flex} ${responsive.flex} auto`
          : String(responsive.flex)
    } else if (colSpan != null && colSpan > 0) {
      const pct = `${(colSpan / 24) * 100}%`
      flexStyle.flex = `0 0 ${pct}`
      flexStyle.maxWidth = pct
    } else if (colSpan == null) {
      flexStyle.flex = "0 0 auto"
    }

    if (responsive.offset) {
      flexStyle.marginLeft = `${(responsive.offset / 24) * 100}%`
    }
    if (responsive.order != null) {
      flexStyle.order = responsive.order
    }
    if (responsive.push) {
      flexStyle.position = "relative"
      flexStyle.left = `${(responsive.push / 24) * 100}%`
    }
    if (responsive.pull) {
      flexStyle.position = "relative"
      flexStyle.right = `${(responsive.pull / 24) * 100}%`
    }

    return (
      <div
        ref={ref}
        className={cn("min-h-px relative", hidden && "hidden", className)}
        style={{
          paddingLeft: h ? h / 2 : undefined,
          paddingRight: h ? h / 2 : undefined,
          ...flexStyle,
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Col.displayName = "Col"

export const Grid = { Row, Col }

export { Row, Col, rowVariants, breakpointMin }

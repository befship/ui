import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Space — Ant Design Open Source kit (Figma page Space).
 * Sets unified spacing between children.
 *
 * Components: Spacer sizes 4/8/12/16/24/32px
 * Usage presets: small=8 · middle=16 · large=24 (default small)
 */

const spaceSizeMap = {
  small: 8,
  middle: 16,
  large: 24,
} as const

type SpaceSizePreset = keyof typeof spaceSizeMap
type SpaceSize = SpaceSizePreset | number

const spaceVariants = cva("inline-flex", {
  variants: {
    direction: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
    align: {
      start: "items-start",
      end: "items-end",
      center: "items-center",
      baseline: "items-baseline",
      stretch: "items-stretch",
    },
    wrap: {
      true: "flex-wrap",
      false: "",
    },
  },
  defaultVariants: {
    direction: "horizontal",
    wrap: false,
  },
})

function resolveSize(size: SpaceSize | [SpaceSize, SpaceSize] | undefined): {
  row: number
  column: number
} {
  if (size == null) {
    return { row: spaceSizeMap.small, column: spaceSizeMap.small }
  }
  if (Array.isArray(size)) {
    const [h, v] = size
    const row = typeof h === "number" ? h : spaceSizeMap[h]
    const column = typeof v === "number" ? v : spaceSizeMap[v]
    return { row, column }
  }
  const n = typeof size === "number" ? size : spaceSizeMap[size]
  return { row: n, column: n }
}

export interface SpaceProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    Omit<VariantProps<typeof spaceVariants>, "wrap"> {
  /** Usage presets + Spacer custom px */
  size?: SpaceSize | [SpaceSize, SpaceSize]
  /** Fill a row (Usage width: 100%) */
  block?: boolean
  wrap?: boolean
  /** Optional separator between items */
  split?: React.ReactNode
  children?: React.ReactNode
}

const Space = React.forwardRef<HTMLDivElement, SpaceProps>(
  (
    {
      className,
      direction = "horizontal",
      align,
      size,
      block = false,
      wrap = false,
      split,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const { row, column } = resolveSize(size)
    const items = React.Children.toArray(children).filter((child) => {
      if (child == null) return false
      if (typeof child === "boolean") return false
      return true
    })

    const nodes: React.ReactNode[] = []
    items.forEach((child, i) => {
      nodes.push(
        <div key={`item-${i}`} className={cn(block && direction === "vertical" && "w-full")}>
          {child}
        </div>
      )
      if (split != null && i < items.length - 1) {
        nodes.push(
          <span key={`split-${i}`} className="inline-flex items-center shrink-0">
            {split}
          </span>
        )
      }
    })

    return (
      <div
        ref={ref}
        className={cn(
          spaceVariants({
            direction,
            align:
              align ??
              (direction === "horizontal" ? "center" : undefined),
            wrap: !!wrap,
          }),
          block && "flex w-full",
          className
        )}
        style={{
          columnGap: row,
          rowGap: column,
          ...style,
        }}
        {...props}
      >
        {nodes}
      </div>
    )
  }
)
Space.displayName = "Space"

/** Compact spacer from Components Spacer set (Size-4px … Size-32px) */
export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 4 | 8 | 12 | 16 | 24 | 32
  axis?: "both" | "horizontal" | "vertical"
}

const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  ({ className, size = 8, axis = "both", style, ...props }, ref) => {
    const w = axis === "vertical" ? 1 : size
    const h = axis === "horizontal" ? 1 : size
    return (
      <div
        ref={ref}
        aria-hidden
        className={cn("shrink-0", className)}
        style={{ width: w, height: h, ...style }}
        {...props}
      />
    )
  }
)
Spacer.displayName = "Spacer"

export { Space, Spacer, spaceVariants, spaceSizeMap }
export type { SpaceSize, SpaceSizePreset }

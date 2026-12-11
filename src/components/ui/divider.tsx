import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Divider — Ant Design Open Source kit (Figma page Divider).
 * API shape: shadcn-like. Visual tokens from COMPONENT_SET variants.
 *
 * Figma axes → props:
 *   Type → type | Dashed → dashed | Title → children
 *   ⬑Orientation → orientation | Usage plain → plain
 */

const dividerVariants = cva("border-0 m-0", {
  variants: {
    type: {
      /** Figma Type=horizontal */
      horizontal: "flex w-full min-w-0 items-center",
      /** Figma Type=vertical */
      vertical: "relative top-[-0.06em] inline-block h-[0.9em] align-middle",
    },
    dashed: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    type: "horizontal",
    dashed: false,
  },
})

export interface DividerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof dividerVariants> {
  /** Figma ⬑Orientation — title alignment when children present */
  orientation?: "left" | "center" | "right"
  /** Usage: non-heading style for divider text */
  plain?: boolean
  children?: React.ReactNode
}

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      className,
      type = "horizontal",
      dashed = false,
      orientation = "center",
      plain = false,
      children,
      role,
      ...props
    },
    ref
  ) => {
    const isVertical = type === "vertical"
    const hasTitle = !isVertical && children != null && children !== false

    const lineClass = cn(
      "border-divider",
      dashed ? "border-dashed" : "border-solid",
      isVertical ? "h-full border-l" : "w-full border-t"
    )

    if (isVertical) {
      return (
        <div
          ref={ref}
          role={role ?? "separator"}
          aria-orientation="vertical"
          className={cn(
            dividerVariants({ type, dashed: !!dashed }),
            lineClass,
            "mx-2",
            className
          )}
          {...props}
        />
      )
    }

    if (!hasTitle) {
      return (
        <div
          ref={ref}
          role={role ?? "separator"}
          aria-orientation="horizontal"
          className={cn(
            dividerVariants({ type, dashed: !!dashed }),
            "my-6",
            lineClass,
            className
          )}
          {...props}
        />
      )
    }

    return (
      <div
        ref={ref}
        role={role ?? "separator"}
        aria-orientation="horizontal"
        className={cn(
          dividerVariants({ type, dashed: !!dashed }),
          "my-4 gap-4 text-base leading-6 text-foreground",
          className
        )}
        {...props}
      >
        <span
          aria-hidden
          className={cn(
            "block border-t border-divider",
            dashed ? "border-dashed" : "border-solid",
            orientation === "left" && "w-[5%] grow-0 shrink-0",
            orientation !== "left" && "min-w-[5%] grow"
          )}
        />
        <span
          className={cn(
            "inline-block shrink-0 whitespace-nowrap",
            plain ? "font-normal text-sm leading-[22px]" : "font-medium"
          )}
        >
          {children}
        </span>
        <span
          aria-hidden
          className={cn(
            "block border-t border-divider",
            dashed ? "border-dashed" : "border-solid",
            orientation === "right" && "w-[5%] grow-0 shrink-0",
            orientation !== "right" && "min-w-[5%] grow"
          )}
        />
      </div>
    )
  }
)
Divider.displayName = "Divider"

export { Divider, dividerVariants }

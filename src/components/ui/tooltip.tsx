import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tooltip — Ant Design Open Source kit (Figma page Tooltip).
 * API shape: Ant Design Tooltip. Visual from COMPONENT_SETs Tooltip / Tooltip With Color.
 *
 * Implemented without @radix-ui/react-tooltip (hover/focus + portal positioning).
 *
 * Figma axes → props:
 *   Direction → placement (8 kit + 4 Usage side variants)
 *   Color → color (preset / custom)
 *   Usage arrowPointAtCenter → arrow.pointAtCenter
 */

const PRESET_COLORS: Record<string, string> = {
  pink: "#eb2f96",
  red: "#f5222d",
  yellow: "#fadb14",
  orange: "#fa8c16",
  cyan: "#13c2c2",
  green: "#52c41a",
  blue: "#1890ff",
  purple: "#722ed1",
  geekblue: "#2f54eb",
  "geek blue": "#2f54eb",
  magenta: "#eb2f96",
  volcano: "#fa541c",
  vocano: "#fa541c",
  gold: "#faad14",
  lime: "#a0d911",
}

export type TooltipPlacement =
  | "top"
  | "topLeft"
  | "topRight"
  | "bottom"
  | "bottomLeft"
  | "bottomRight"
  | "left"
  | "leftTop"
  | "leftBottom"
  | "right"
  | "rightTop"
  | "rightBottom"

const tooltipBodyVariants = cva(
  [
    "z-50 max-w-xs break-words rounded-[2px] px-2 py-[6px]",
    "text-[14px] leading-[22px] text-white",
    "shadow-[0_0_8px_rgba(0,0,0,0.15)]",
  ].join(" "),
  {
    variants: {
      colored: {
        true: "",
        false: "bg-[rgba(0,0,0,0.75)]",
      },
    },
    defaultVariants: { colored: false },
  }
)

type Side = "top" | "bottom" | "left" | "right"
type Align = "start" | "center" | "end"

function placementParts(placement: TooltipPlacement): {
  side: Side
  align: Align
} {
  switch (placement) {
    case "topLeft":
      return { side: "top", align: "start" }
    case "topRight":
      return { side: "top", align: "end" }
    case "bottomLeft":
      return { side: "bottom", align: "start" }
    case "bottomRight":
      return { side: "bottom", align: "end" }
    case "leftTop":
      return { side: "left", align: "start" }
    case "leftBottom":
      return { side: "left", align: "end" }
    case "rightTop":
      return { side: "right", align: "start" }
    case "rightBottom":
      return { side: "right", align: "end" }
    case "top":
      return { side: "top", align: "center" }
    case "bottom":
      return { side: "bottom", align: "center" }
    case "left":
      return { side: "left", align: "center" }
    case "right":
      return { side: "right", align: "center" }
  }
}

function resolveColor(color?: string): string | undefined {
  if (!color) return undefined
  return PRESET_COLORS[color.toLowerCase()] ?? color
}

function computeCoords(
  trigger: DOMRect,
  tip: DOMRect,
  placement: TooltipPlacement,
  gap: number,
  pointAtCenter: boolean
): { top: number; left: number; arrow: React.CSSProperties } {
  const { side, align } = placementParts(placement)
  let top = 0
  let left = 0

  if (side === "top") {
    top = trigger.top - tip.height - gap
  } else if (side === "bottom") {
    top = trigger.bottom + gap
  } else if (side === "left") {
    left = trigger.left - tip.width - gap
  } else {
    left = trigger.right + gap
  }

  if (side === "top" || side === "bottom") {
    if (align === "start") left = trigger.left
    else if (align === "end") left = trigger.right - tip.width
    else left = trigger.left + (trigger.width - tip.width) / 2
  } else {
    if (align === "start") top = trigger.top
    else if (align === "end") top = trigger.bottom - tip.height
    else top = trigger.top + (trigger.height - tip.height) / 2
  }

  // Arrow ~11×5.6 — CSS triangle via borders
  const arrowBase: React.CSSProperties = {
    position: "absolute",
    width: 0,
    height: 0,
  }

  const arrowOffsetCross = pointAtCenter
    ? side === "top" || side === "bottom"
      ? trigger.left + trigger.width / 2 - left - 5.5
      : trigger.top + trigger.height / 2 - top - 5.5
    : align === "start"
      ? 12
      : align === "end"
        ? undefined
        : "50%"

  let arrow: React.CSSProperties = { ...arrowBase }

  if (side === "top") {
    arrow = {
      ...arrowBase,
      bottom: -5,
      left: arrowOffsetCross,
      right: align === "end" && !pointAtCenter ? 12 : undefined,
      marginLeft: pointAtCenter || align === "center" ? -5.5 : undefined,
      transform:
        !pointAtCenter && align === "center" ? "translateX(-50%)" : undefined,
      borderLeft: "5.5px solid transparent",
      borderRight: "5.5px solid transparent",
      borderTop: "5.5px solid currentColor",
    }
  } else if (side === "bottom") {
    arrow = {
      ...arrowBase,
      top: -5,
      left: arrowOffsetCross,
      right: align === "end" && !pointAtCenter ? 12 : undefined,
      marginLeft: pointAtCenter || align === "center" ? -5.5 : undefined,
      transform:
        !pointAtCenter && align === "center" ? "translateX(-50%)" : undefined,
      borderLeft: "5.5px solid transparent",
      borderRight: "5.5px solid transparent",
      borderBottom: "5.5px solid currentColor",
    }
  } else if (side === "left") {
    arrow = {
      ...arrowBase,
      right: -5,
      top: arrowOffsetCross,
      bottom: align === "end" && !pointAtCenter ? 12 : undefined,
      marginTop: pointAtCenter || align === "center" ? -5.5 : undefined,
      transform:
        !pointAtCenter && align === "center" ? "translateY(-50%)" : undefined,
      borderTop: "5.5px solid transparent",
      borderBottom: "5.5px solid transparent",
      borderLeft: "5.5px solid currentColor",
    }
  } else {
    arrow = {
      ...arrowBase,
      left: -5,
      top: arrowOffsetCross,
      bottom: align === "end" && !pointAtCenter ? 12 : undefined,
      marginTop: pointAtCenter || align === "center" ? -5.5 : undefined,
      transform:
        !pointAtCenter && align === "center" ? "translateY(-50%)" : undefined,
      borderTop: "5.5px solid transparent",
      borderBottom: "5.5px solid transparent",
      borderRight: "5.5px solid currentColor",
    }
  }

  return { top, left, arrow }
}

export interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title" | "color"> {
  /** Tooltip content (Ant Design `title`) */
  title?: React.ReactNode
  /** Figma Direction / Usage Placement (12) */
  placement?: TooltipPlacement
  /** Preset (pink|red|…) or custom CSS color — body + arrow */
  color?: string
  /** Show arrow; `{ pointAtCenter }` aligns tip to trigger center */
  arrow?: boolean | { pointAtCenter?: boolean }
  /** @deprecated prefer `arrow={{ pointAtCenter: true }}` */
  arrowPointAtCenter?: boolean
  trigger?: Array<"hover" | "focus" | "click">
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  mouseEnterDelay?: number
  mouseLeaveDelay?: number
  /** Destroy content when hidden (default true) */
  destroyTooltipOnHide?: boolean
  overlayClassName?: string
  children: React.ReactNode
}

const Tooltip = React.forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      className,
      title,
      placement = "top",
      color,
      arrow = true,
      arrowPointAtCenter = false,
      trigger = ["hover", "focus"],
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      mouseEnterDelay = 0.1,
      mouseLeaveDelay = 0.1,
      destroyTooltipOnHide = true,
      overlayClassName,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultOpen)
    const open = openProp ?? uncontrolled
    const setOpen = (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next)
      onOpenChange?.(next)
    }

    const triggerRef = React.useRef<HTMLSpanElement>(null)
    const tipRef = React.useRef<HTMLDivElement>(null)
    const [coords, setCoords] = React.useState<{
      top: number
      left: number
      arrow: React.CSSProperties
    } | null>(null)
    const enterTimer = React.useRef<number | undefined>(undefined)
    const leaveTimer = React.useRef<number | undefined>(undefined)

    const showArrow = arrow !== false
    const pointAtCenter =
      arrowPointAtCenter ||
      (typeof arrow === "object" && !!arrow.pointAtCenter)

    const resolved = resolveColor(color)
    const isColored = !!resolved
    const bg = resolved ?? "rgba(0,0,0,0.75)"
    const isLight =
      color != null &&
      /^(yellow|gold|lime)$/i.test(color)

    const clearTimers = () => {
      if (enterTimer.current) window.clearTimeout(enterTimer.current)
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current)
    }

    const show = () => {
      clearTimers()
      enterTimer.current = window.setTimeout(
        () => setOpen(true),
        mouseEnterDelay * 1000
      )
    }
    const hide = () => {
      clearTimers()
      leaveTimer.current = window.setTimeout(
        () => setOpen(false),
        mouseLeaveDelay * 1000
      )
    }

    React.useLayoutEffect(() => {
      if (!open || !triggerRef.current || !tipRef.current) {
        if (!open) setCoords(null)
        return
      }
      const t = triggerRef.current.getBoundingClientRect()
      const tip = tipRef.current.getBoundingClientRect()
      setCoords(
        computeCoords(t, tip, placement, 8, pointAtCenter)
      )
    }, [open, placement, pointAtCenter, title])

    React.useEffect(() => () => clearTimers(), [])

    const isHover = trigger.includes("hover")
    const isFocus = trigger.includes("focus")
    const isClick = trigger.includes("click")

    const triggerHandlers: React.HTMLAttributes<HTMLSpanElement> = {}
    if (isHover) {
      triggerHandlers.onMouseEnter = (e) => {
        props.onMouseEnter?.(e)
        show()
      }
      triggerHandlers.onMouseLeave = (e) => {
        props.onMouseLeave?.(e)
        hide()
      }
    }
    if (isFocus) {
      triggerHandlers.onFocus = (e) => {
        props.onFocus?.(e)
        show()
      }
      triggerHandlers.onBlur = (e) => {
        props.onBlur?.(e)
        hide()
      }
    }
    if (isClick) {
      triggerHandlers.onClick = (e) => {
        props.onClick?.(e)
        setOpen(!open)
      }
    }

    const child = React.isValidElement(children) ? (
      children
    ) : (
      <span>{children}</span>
    )

    const mounted = open || !destroyTooltipOnHide
    const visible = open && title != null && title !== false && title !== ""

    const overlay =
      typeof document !== "undefined" && mounted
        ? createPortal(
            <div
              ref={tipRef}
              role="tooltip"
              data-state={visible ? "open" : "closed"}
              className={cn(
                tooltipBodyVariants({ colored: isColored }),
                !visible && "pointer-events-none invisible opacity-0",
                overlayClassName
              )}
              style={{
                position: "fixed",
                top: coords?.top ?? -9999,
                left: coords?.left ?? -9999,
                backgroundColor: isColored ? bg : undefined,
                color: isLight ? "rgba(0,0,0,0.85)" : "#ffffff",
                zIndex: 50,
              }}
              onMouseEnter={isHover ? show : undefined}
              onMouseLeave={isHover ? hide : undefined}
            >
              {title}
              {showArrow ? (
                <span
                  aria-hidden
                  className="text-inherit"
                  style={{
                    ...coords?.arrow,
                    color: bg,
                  }}
                />
              ) : null}
            </div>,
            document.body
          )
        : null

    return (
      <span
        ref={(node) => {
          ;(triggerRef as React.MutableRefObject<HTMLSpanElement | null>).current =
            node
          if (typeof ref === "function") ref(node)
          else if (ref) ref.current = node
        }}
        className={cn("inline-flex", className)}
        {...props}
        {...triggerHandlers}
      >
        {child}
        {overlay}
      </span>
    )
  }
)
Tooltip.displayName = "Tooltip"

export { Tooltip, tooltipBodyVariants, PRESET_COLORS as tooltipPresetColors }

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Timeline — Ant Design Open Source kit (Figma page Timeline).
 * API shape: Ant Design Timeline (+ Timeline.Item). Visual from
 * COMPONENT_SETs Timeline, Timeline.Item/Alternate, Component/Timeline-Item-Head.
 *
 * Figma axes → props:
 *   Mode left|right|alternate → mode
 *   Item Position → position / alternate layout
 *   Head Type Icon|Circle + trails → color / dot / pendingDot
 */

export type TimelineMode = "left" | "right" | "alternate"
export type TimelineItemColor =
  | "blue"
  | "red"
  | "green"
  | "gray"
  | (string & {})

const ITEM_COLORS: Record<string, string> = {
  blue: "#1677ff",
  red: "#ff4d4f",
  green: "#52c41a",
  gray: "rgba(0,0,0,0.25)",
  grey: "rgba(0,0,0,0.25)",
}

const timelineVariants = cva("m-0 list-none p-0 text-[14px] leading-[1.5715]", {
  variants: {
    mode: {
      left: "",
      right: "",
      alternate: "",
    },
  },
  defaultVariants: { mode: "left" },
})

function resolveItemColor(color?: TimelineItemColor): string {
  if (!color) return ITEM_COLORS.blue
  return ITEM_COLORS[color] ?? color
}

export interface TimelineItemType {
  key?: React.Key
  color?: TimelineItemColor
  dot?: React.ReactNode
  /** Label opposite the content (alternate / label mode) */
  label?: React.ReactNode
  children?: React.ReactNode
  position?: "left" | "right"
  className?: string
  style?: React.CSSProperties
}

export interface TimelineItemProps
  extends Omit<React.HTMLAttributes<HTMLLIElement>, "color"> {
  color?: TimelineItemColor
  dot?: React.ReactNode
  label?: React.ReactNode
  /** Internal: last item hides trail */
  __last?: boolean
  /** Internal: pending ghost node */
  __pending?: boolean
  /** Internal layout from parent mode */
  __mode?: TimelineMode
  /** Internal alternate index for left/right flip */
  __index?: number
  /** Forced position (alternate item) */
  position?: "left" | "right"
}

const TimelineItem = React.forwardRef<HTMLLIElement, TimelineItemProps>(
  (
    {
      className,
      color = "blue",
      dot,
      label,
      children,
      __last = false,
      __pending = false,
      __mode = "left",
      __index = 0,
      position,
      style,
      ...props
    },
    ref
  ) => {
    const stroke = resolveItemColor(color)
    const hasCustomDot = dot != null && dot !== false
    const isRightMode = __mode === "right"
    const isAlternate = __mode === "alternate"

    let contentSide: "left" | "right" = isRightMode ? "left" : "right"
    if (isAlternate) {
      if (position) contentSide = position
      else contentSide = __index % 2 === 0 ? "left" : "right"
    }

    const head = hasCustomDot ? (
      <span
        className={cn(
          "absolute top-0 left-1/2 z-[1] flex -translate-x-1/2 items-center justify-center",
          "bg-white text-[14px] leading-none [&_svg]:size-4"
        )}
        style={{ color: stroke }}
      >
        {dot}
      </span>
    ) : (
      <span
        className="absolute top-[5px] left-1/2 z-[1] box-border size-2.5 -translate-x-1/2 rounded-full border-2 border-solid bg-white"
        style={{ borderColor: stroke }}
        aria-hidden
      />
    )

    const trail = !__last ? (
      <span
        className="absolute top-[18px] bottom-0 left-1/2 w-px -translate-x-1/2"
        style={{ backgroundColor: "rgba(0,0,0,0.06)" }}
        aria-hidden
      />
    ) : null

    const contentBlock = (
      <div
        className={cn(
          "relative top-[-6px] mb-[20px] break-words text-black/[0.88]",
          __pending && "text-black/25"
        )}
      >
        {children}
      </div>
    )

    const labelBlock =
      label != null ? (
        <div className="relative top-[-6px] mb-[20px] break-words text-black/45">
          {label}
        </div>
      ) : null

    if (isAlternate) {
      // contentSide "left" → content on left, label on right (and vice versa)
      const contentOnLeft = contentSide === "left"
      return (
        <li
          ref={ref}
          className={cn("relative flex min-h-[48px] list-none", className)}
          style={style}
          {...props}
        >
          <div className="w-1/2 pr-4 text-right">
            {contentOnLeft ? contentBlock : labelBlock}
          </div>
          <div className="relative w-5 shrink-0">
            {trail}
            {head}
          </div>
          <div className="w-1/2 pl-4 text-left">
            {contentOnLeft ? labelBlock : contentBlock}
          </div>
        </li>
      )
    }

    if (isRightMode) {
      return (
        <li
          ref={ref}
          className={cn("relative flex list-none", className)}
          style={style}
          {...props}
        >
          <div className="flex-1 pr-4 text-right">{contentBlock}</div>
          <div className="relative w-5 shrink-0">
            {trail}
            {head}
          </div>
          <div className="w-0 shrink-0" />
        </li>
      )
    }

    // left (default) — optional label on left
    return (
      <li
        ref={ref}
        className={cn(
          "relative flex list-none",
          label != null && "items-start",
          className
        )}
        style={style}
        {...props}
      >
        {label != null ? (
          <div className="w-[calc(50%-10px)] shrink-0 pr-4 text-right">
            {labelBlock}
          </div>
        ) : null}
        <div
          className={cn(
            "relative w-5 shrink-0",
            label == null && "ml-0"
          )}
        >
          {trail}
          {head}
        </div>
        <div className="flex-1 pl-4">{contentBlock}</div>
      </li>
    )
  }
)
TimelineItem.displayName = "Timeline.Item"

export interface TimelineProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, "children">,
    VariantProps<typeof timelineVariants> {
  mode?: TimelineMode
  /** Ghost last node when incomplete (Usage pending) */
  pending?: boolean | React.ReactNode
  pendingDot?: React.ReactNode
  reverse?: boolean
  /** Ant Design items API */
  items?: TimelineItemType[]
  children?: React.ReactNode
}

const TimelineRoot = React.forwardRef<HTMLUListElement, TimelineProps>(
  (
    {
      className,
      mode = "left",
      pending,
      pendingDot,
      reverse = false,
      items,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedMode = mode ?? "left"

    let nodes: React.ReactElement[] = []

    if (items?.length) {
      nodes = items.map((item, index) => (
        <TimelineItem
          key={item.key ?? index}
          color={item.color}
          dot={item.dot}
          label={item.label}
          position={item.position}
          className={item.className}
          style={item.style}
        >
          {item.children}
        </TimelineItem>
      ))
    } else {
      nodes = React.Children.toArray(children).filter((c) =>
        React.isValidElement(c)
      ) as React.ReactElement[]
    }

    if (pending) {
      nodes.push(
        <TimelineItem
          key="__pending"
          __pending
          color="gray"
          dot={
            pendingDot ?? (
              <Icon name="loading" spin className="size-3.5 text-black/25" />
            )
          }
        >
          {pending === true ? null : pending}
        </TimelineItem>
      )
    }

    if (reverse) {
      nodes = [...nodes].reverse()
    }

    const lastIndex = nodes.length - 1

    return (
      <ul
        ref={ref}
        className={cn(timelineVariants({ mode: resolvedMode }), className)}
        {...props}
      >
        {nodes.map((node, index) => {
          if (!React.isValidElement(node)) return node
          return React.cloneElement(
            node as React.ReactElement<TimelineItemProps>,
            {
              __last: index === lastIndex,
              __mode: resolvedMode,
              __index: index,
              __pending:
                (node as React.ReactElement<TimelineItemProps>).props
                  .__pending ?? false,
            }
          )
        })}
      </ul>
    )
  }
)
TimelineRoot.displayName = "Timeline"

type TimelineCompound = typeof TimelineRoot & {
  Item: typeof TimelineItem
}

const Timeline = TimelineRoot as TimelineCompound
Timeline.Item = TimelineItem

export {
  Timeline,
  TimelineItem,
  timelineVariants,
  ITEM_COLORS as timelineItemColors,
}

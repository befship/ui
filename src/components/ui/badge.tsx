import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge — Ant Design Open Source kit (Figma page Badge).
 * API shape: Ant Design Badge (+ Badge.Ribbon). Visual from
 * COMPONENT_SETs Badge/Count, Badge/Status, Badge/Dot, Badge.Ribbon.
 *
 * Figma axes → props:
 *   Badge/Count Size medium|small → size default|small
 *   Badge/Count Color → color (preset / custom)
 *   Badge/Count Single Digit → derived from count display length
 *   Badge/Status Type → status
 *   Badge/Dot Color → color | status=processing (+ pulse)
 *   Badge.Ribbon Color + Placement → Ribbon color / placement
 */

const PRESET_COLORS: Record<string, string> = {
  pink: "#eb2f96",
  red: "#f5222d",
  yellow: "#fadb14",
  orange: "#fa8c16",
  cyan: "#13c2c2",
  green: "#52c41a",
  blue: "#1677ff",
  purple: "#722ed1",
  geekblue: "#2f54eb",
  "geek blue": "#2f54eb",
  magenta: "#eb2f96",
  volcano: "#fa541c",
  gold: "#faad14",
  lime: "#a0d911",
  gray: "#d9d9d9",
  processing: "#1677ff",
}

export type BadgeStatus =
  | "success"
  | "error"
  | "default"
  | "warning"
  | "processing"

const STATUS_COLORS: Record<BadgeStatus, string> = {
  success: "#52c41a",
  error: "#ff4d4f",
  default: "#d9d9d9",
  warning: "#faad14",
  processing: "#1677ff",
}

/** Count pill colors from Badge/Count Color axis */
const COUNT_COLORS: Record<string, { bg: string; fg: string }> = {
  red: { bg: "#ff4d4f", fg: "#ffffff" },
  green: { bg: "#52c41a", fg: "#ffffff" },
  blue: { bg: "#1677ff", fg: "#ffffff" },
  "blue invert": { bg: "#e6f4ff", fg: "#1677ff" },
  gray: { bg: "#f0f0f0", fg: "rgba(0,0,0,0.45)" },
}

const badgeCountVariants = cva(
  [
    "absolute z-[1] flex items-center justify-center",
    "rounded-full font-normal text-[12px] leading-5 text-white",
    "whitespace-nowrap origin-center",
  ].join(" "),
  {
    variants: {
      size: {
        /** Figma medium: ~20h / single 20×20 */
        default: "h-5 min-w-5 px-1.5",
        /** Figma small: ~16h / single 16×16 */
        small: "h-4 min-w-4 px-1 text-[12px] leading-4",
      },
      single: {
        true: "px-0",
        false: "",
      },
    },
    compoundVariants: [
      { size: "default", single: true, class: "size-5 min-w-5 px-0" },
      { size: "small", single: true, class: "size-4 min-w-4 px-0" },
    ],
    defaultVariants: {
      size: "default",
      single: false,
    },
  }
)

const badgeDotVariants = cva(
  "absolute z-[1] size-[6px] rounded-full",
  {
    variants: {
      processing: {
        true: "after:absolute after:inset-0 after:rounded-full after:bg-inherit after:content-[''] after:animate-ping after:opacity-75",
        false: "",
      },
    },
    defaultVariants: { processing: false },
  }
)

function resolveColor(color?: string): string | undefined {
  if (!color) return undefined
  const key = color.toLowerCase()
  return PRESET_COLORS[key] ?? color
}

function isPresetOrCustomColor(color?: string): boolean {
  return color != null && color !== ""
}

function formatCount(
  count: React.ReactNode,
  overflowCount: number
): { display: React.ReactNode; single: boolean; title?: string } {
  if (typeof count === "number" || typeof count === "string") {
    const n = Number(count)
    if (!Number.isNaN(n)) {
      if (n > overflowCount) {
        return {
          display: `${overflowCount}+`,
          single: false,
          title: String(count),
        }
      }
      const display = String(n)
      return { display, single: display.length <= 1, title: display }
    }
  }
  const asText = count == null ? "" : String(count)
  return {
    display: count,
    single: asText.length <= 1,
    title: asText || undefined,
  }
}

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color" | "title"> {
  /** Numeric / node count (Badge/Count) */
  count?: React.ReactNode
  /** Shown as `${overflowCount}+` when count exceeds it */
  overflowCount?: number
  /** Show badge when count is 0 */
  showZero?: boolean
  /** Red / colored dot without count (Badge/Dot) */
  dot?: boolean
  /** Standalone status (Badge/Status Type) */
  status?: BadgeStatus
  /**
   * Preset name (pink|red|…|gray|processing) or custom CSS color.
   * Also used for count pill / ribbon when applicable.
   */
  color?: string
  /** Status / colorful standalone label */
  text?: React.ReactNode
  /** Figma Size medium|small */
  size?: "default" | "small"
  /** Offset `[x, y]` from default top-right (Ant Design) */
  offset?: [number, number]
  title?: string
  children?: React.ReactNode
}

const BadgeRoot = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      count,
      overflowCount = 99,
      showZero = false,
      dot = false,
      status,
      color,
      text,
      size = "default",
      offset,
      title,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const hasChildren =
      children != null && children !== false && children !== ""

    const isStatusMode =
      !!status || (isPresetOrCustomColor(color) && !hasChildren && !dot && count == null)

    // ——— Status / colorful standalone ———
    if (isStatusMode) {
      const statusKey = status ?? "default"
      const dotColor =
        resolveColor(color) ??
        STATUS_COLORS[statusKey] ??
        STATUS_COLORS.default
      const processing =
        status === "processing" ||
        color === "processing" ||
        color === "processing-animating"

      return (
        <span
          ref={ref}
          className={cn("inline-flex items-center gap-2 text-[14px] leading-[22px] text-black/[0.88]", className)}
          style={style}
          {...props}
        >
          <span
            className={cn(
              "relative inline-block size-[6px] shrink-0 rounded-full",
              processing &&
                "after:absolute after:inset-0 after:rounded-full after:bg-inherit after:content-[''] after:animate-ping after:opacity-75"
            )}
            style={{ backgroundColor: dotColor }}
            aria-hidden
          />
          {text != null ? <span>{text}</span> : null}
        </span>
      )
    }

    // ——— Count / dot overlay (or standalone) ———
    const numericZero =
      count === 0 || count === "0"
    const hideCount =
      !dot &&
      (count == null ||
        count === false ||
        count === "" ||
        (numericZero && !showZero))

    const showSup = dot || !hideCount

    let countBg = COUNT_COLORS.red.bg
    let countFg = COUNT_COLORS.red.fg
    if (color) {
      const countPreset = COUNT_COLORS[color.toLowerCase()]
      if (countPreset) {
        countBg = countPreset.bg
        countFg = countPreset.fg
      } else {
        countBg = resolveColor(color) ?? countBg
        countFg = "#ffffff"
      }
    }

    const formatted = formatCount(count ?? 0, overflowCount)
    const badgeTitle = title ?? formatted.title

    const offsetStyle: React.CSSProperties | undefined = offset
      ? {
          right: -offset[0],
          marginTop: offset[1],
        }
      : undefined

    const sup = showSup ? (
      dot ? (
        <sup
          title={badgeTitle}
          className={cn(
            badgeDotVariants({
              processing:
                color === "processing" || color === "processing-animating",
            }),
            hasChildren
              ? "top-0 right-0 translate-x-1/2 -translate-y-1/2"
              : "relative top-auto right-auto translate-x-0 translate-y-0"
          )}
          style={{
            backgroundColor: resolveColor(color) ?? "#ff4d4f",
            ...offsetStyle,
          }}
        />
      ) : (
        <sup
          title={badgeTitle}
          className={cn(
            badgeCountVariants({
              size,
              single: formatted.single,
            }),
            hasChildren
              ? "top-0 right-0 translate-x-1/2 -translate-y-1/2"
              : "relative top-auto right-auto translate-x-0 translate-y-0"
          )}
          style={{
            backgroundColor: countBg,
            color: countFg,
            ...offsetStyle,
          }}
        >
          {formatted.display}
        </sup>
      )
    ) : null

    if (!hasChildren) {
      return (
        <span
          ref={ref}
          className={cn("relative inline-block leading-none", className)}
          style={style}
          {...props}
        >
          {sup}
          {text != null ? (
            <span className="ml-2 text-[14px] leading-[22px] text-black/[0.88]">
              {text}
            </span>
          ) : null}
        </span>
      )
    }

    return (
      <span
        ref={ref}
        className={cn("relative inline-block leading-none", className)}
        style={style}
        {...props}
      >
        {children}
        {sup}
      </span>
    )
  }
)
BadgeRoot.displayName = "Badge"

export interface BadgeRibbonProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  text?: React.ReactNode
  /** Preset or custom color (Badge.Ribbon Color) */
  color?: string
  /** Figma Placement end|start */
  placement?: "start" | "end"
  children?: React.ReactNode
}

const BadgeRibbon = React.forwardRef<HTMLDivElement, BadgeRibbonProps>(
  (
    {
      className,
      text,
      color = "blue",
      placement = "end",
      children,
      style,
      ...props
    },
    ref
  ) => {
    const bg = resolveColor(color) ?? color
    const isLight =
      color === "yellow" ||
      color === "gold" ||
      color === "lime" ||
      (typeof color === "string" &&
        /^#(?:fadb14|faad14|a0d911)$/i.test(color))
    const fg = isLight ? "rgba(0,0,0,0.88)" : "#ffffff"
    const isEnd = placement !== "start"

    return (
      <div
        ref={ref}
        className={cn("relative inline-block w-full", className)}
        style={style}
        {...props}
      >
        {children}
        <div
          className={cn(
            "pointer-events-none absolute top-2 z-[1]",
            isEnd ? "right-[-8px]" : "left-[-8px]"
          )}
        >
          <div
            className={cn(
              "relative h-[22px] max-w-[100%] truncate px-2 text-[14px] leading-[22px]",
              isEnd ? "rounded-l-sm rounded-tr-sm" : "rounded-r-sm rounded-tl-sm"
            )}
            style={{ backgroundColor: bg, color: fg }}
          >
            {text}
            <span
              aria-hidden
              className={cn(
                "absolute top-full h-0 w-0 border-t-[6px] border-solid",
                isEnd
                  ? "right-0 border-l-[8px] border-l-transparent border-r-0"
                  : "left-0 border-r-[8px] border-r-transparent border-l-0"
              )}
              style={{
                borderTopColor: bg,
                filter: "brightness(0.75)",
              }}
            />
          </div>
        </div>
      </div>
    )
  }
)
BadgeRibbon.displayName = "Badge.Ribbon"

type BadgeCompound = typeof BadgeRoot & {
  Ribbon: typeof BadgeRibbon
}

const Badge = BadgeRoot as BadgeCompound
Badge.Ribbon = BadgeRibbon

export {
  Badge,
  BadgeRibbon,
  badgeCountVariants,
  badgeDotVariants,
  PRESET_COLORS as badgePresetColors,
}

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Progress — Ant Design Open Source kit (Figma page Progress).
 * API shape: Ant Design Progress. Visual from COMPONENT_SETs
 * Progress-Line/Status-Normal + Progress-Line-Mini/Status-Normal;
 * circle / dashboard / steps / status from Usage.
 *
 * Figma axes → props:
 *   Value % → percent
 *   Line vs Mini → size default|small
 *   Usage type / status / format / steps / strokeLinecap / strokeColor
 */

const STATUS_STROKE: Record<string, string> = {
  normal: "#1677ff",
  active: "#1677ff",
  success: "#52c41a",
  exception: "#ff4d4f",
}

export type ProgressStatus = "normal" | "exception" | "active" | "success"
export type ProgressType = "line" | "circle" | "dashboard"
export type ProgressSize = "default" | "small"

const progressInfoVariants = cva("shrink-0 whitespace-nowrap text-black/[0.88]", {
  variants: {
    size: {
      default: "text-[14px] leading-[22px]",
      small: "text-[12px] leading-[18px]",
    },
  },
  defaultVariants: { size: "default" },
})

function clampPercent(n: number) {
  if (Number.isNaN(n)) return 0
  return Math.max(0, Math.min(100, n))
}

function resolveStatus(
  percent: number,
  status?: ProgressStatus,
  successPercent?: number
): ProgressStatus {
  if (status) return status
  if (successPercent != null && percent >= 100) return "success"
  if (percent >= 100) return "success"
  return "normal"
}

function resolveStroke(
  status: ProgressStatus,
  strokeColor?: string | Record<string, string>
): string {
  if (typeof strokeColor === "string") return strokeColor
  if (strokeColor && typeof strokeColor === "object") {
    const keys = Object.keys(strokeColor).sort(
      (a, b) => parseFloat(a) - parseFloat(b)
    )
    const last = keys[keys.length - 1]
    return last ? strokeColor[last]! : STATUS_STROKE[status]
  }
  return STATUS_STROKE[status] ?? STATUS_STROKE.normal
}

function defaultFormat(percent?: number) {
  return `${percent ?? 0}%`
}

function CircleSvg({
  percent,
  successPercent,
  strokeColor,
  successColor = "#52c41a",
  trailColor = "#f5f5f5",
  strokeWidth,
  strokeLinecap,
  gapDegree,
  gapPosition,
  width,
}: {
  percent: number
  successPercent?: number
  strokeColor: string
  successColor?: string
  trailColor?: string
  strokeWidth: number
  strokeLinecap: "round" | "butt" | "square"
  gapDegree: number
  gapPosition: "top" | "bottom" | "left" | "right"
  width: number
}) {
  const radius = 50 - strokeWidth / 2
  const perimeter = 2 * Math.PI * radius
  const gap = gapDegree
  const open = (gap / 360) * perimeter
  const draw = perimeter - open

  const rotateMap = {
    top: -90 - gap / 2,
    bottom: 90 - gap / 2,
    left: 180 - gap / 2,
    right: 0 - gap / 2,
  } as const

  const dash = (p: number) => {
    const len = (clampPercent(p) / 100) * draw
    return `${len}px ${perimeter}px`
  }

  return (
    <svg
      viewBox="0 0 100 100"
      width={width}
      height={width}
      className="block"
      role="presentation"
    >
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke={trailColor}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeDasharray={`${draw}px ${perimeter}px`}
        style={{
          transform: `rotate(${rotateMap[gapPosition]}deg)`,
          transformOrigin: "50% 50%",
        }}
      />
      {successPercent != null && successPercent > 0 ? (
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={successColor}
          strokeWidth={strokeWidth}
          strokeLinecap={strokeLinecap}
          strokeDasharray={dash(successPercent)}
          style={{
            transform: `rotate(${rotateMap[gapPosition]}deg)`,
            transformOrigin: "50% 50%",
            transition: "stroke-dasharray 0.3s ease",
          }}
        />
      ) : null}
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeDasharray={dash(percent)}
        style={{
          transform: `rotate(${rotateMap[gapPosition]}deg)`,
          transformOrigin: "50% 50%",
          transition: "stroke-dasharray 0.3s ease",
        }}
      />
    </svg>
  )
}

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  percent?: number
  /** Success segment (line / circle) */
  success?: { percent?: number; strokeColor?: string }
  type?: ProgressType
  status?: ProgressStatus
  /** Line mini vs default; number = circle/dashboard diameter */
  size?: ProgressSize | number
  showInfo?: boolean
  strokeColor?: string | Record<string, string>
  strokeLinecap?: "round" | "butt" | "square"
  strokeWidth?: number
  trailColor?: string
  format?: (percent?: number, successPercent?: number) => React.ReactNode
  /** Step progress (line) */
  steps?: number
  /** Dashboard gap degree (0–295 typical) */
  gapDegree?: number
  gapPosition?: "top" | "bottom" | "left" | "right"
  /** Circle / dashboard pixel width when size is number or default */
  width?: number
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      percent = 0,
      success,
      type = "line",
      status: statusProp,
      size = "default",
      showInfo = true,
      strokeColor,
      strokeLinecap = "round",
      strokeWidth,
      trailColor = "#f5f5f5",
      format = defaultFormat,
      steps,
      gapDegree,
      gapPosition = "bottom",
      width,
      style,
      ...props
    },
    ref
  ) => {
    const pct = clampPercent(percent)
    const successPercent =
      success?.percent != null ? clampPercent(success.percent) : undefined
    const status = resolveStatus(pct, statusProp, successPercent)
    const stroke = resolveStroke(status, strokeColor)
    const successStroke = success?.strokeColor ?? "#52c41a"

    const isSmall = size === "small"
    const sizeKey: ProgressSize = isSmall ? "small" : "default"

    const infoNode = (() => {
      if (!showInfo) return null
      if (status === "exception") {
        return (
          <Icon
            name="close-circle"
            theme="filled"
            className="size-[14px] text-destructive"
          />
        )
      }
      if (status === "success" || pct >= 100) {
        return (
          <Icon
            name="check-circle"
            theme="filled"
            className="size-[14px] text-success"
          />
        )
      }
      return (
        <span className={progressInfoVariants({ size: sizeKey })}>
          {format(pct, successPercent)}
        </span>
      )
    })()

    // ——— Steps ———
    if (type === "line" && steps != null && steps > 0) {
      const stepStroke =
        typeof strokeWidth === "number" ? strokeWidth : isSmall ? 6 : 8
      const done = Math.round((pct / 100) * steps)
      return (
        <div
          ref={ref}
          className={cn("inline-flex w-full items-center gap-2", className)}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          style={style}
          {...props}
        >
          <div className="flex min-w-0 flex-1 gap-0.5">
            {Array.from({ length: steps }).map((_, i) => (
              <span
                key={i}
                className="min-w-0 flex-1 rounded-[1px]"
                style={{
                  height: stepStroke,
                  backgroundColor: i < done ? stroke : trailColor,
                }}
              />
            ))}
          </div>
          {showInfo ? infoNode : null}
        </div>
      )
    }

    // ——— Circle / Dashboard ———
    if (type === "circle" || type === "dashboard") {
      const numericSize =
        typeof size === "number"
          ? size
          : width ?? (isSmall ? 80 : 120)
      const sw =
        strokeWidth ??
        (isSmall ? 6 : 6)
      const gap =
        gapDegree ??
        (type === "dashboard" ? 75 : 0)
      const gPos =
        type === "dashboard" ? "bottom" : gapPosition

      return (
        <div
          ref={ref}
          className={cn("relative inline-flex", className)}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ width: numericSize, height: numericSize, ...style }}
          {...props}
        >
          <CircleSvg
            percent={pct}
            successPercent={successPercent}
            strokeColor={stroke}
            successColor={successStroke}
            trailColor={trailColor}
            strokeWidth={sw}
            strokeLinecap={strokeLinecap}
            gapDegree={gap}
            gapPosition={gPos}
            width={numericSize}
          />
          {showInfo ? (
            <div className="absolute inset-0 flex items-center justify-center">
              {status === "exception" ? (
                <Icon
                  name="close"
                  className="size-6 text-destructive"
                />
              ) : status === "success" || pct >= 100 ? (
                <Icon name="check" className="size-6 text-success" />
              ) : (
                <span
                  className={cn(
                    "text-black/[0.88]",
                    isSmall ? "text-[12px]" : "text-2xl leading-8"
                  )}
                >
                  {format(pct, successPercent)}
                </span>
              )}
            </div>
          ) : null}
        </div>
      )
    }

    // ——— Line ———
    const lineH =
      strokeWidth ?? (isSmall ? 6 : 8)
    const trackRadius = strokeLinecap === "square" ? 0 : 100

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex w-full items-center gap-2",
          className
        )}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        style={style}
        {...props}
      >
        <div
          className={cn(
            "relative min-w-0 flex-1 overflow-hidden",
            status === "active" &&
              "after:absolute after:inset-0 after:animate-pulse after:bg-white/30 after:content-['']"
          )}
          style={{
            height: lineH,
            backgroundColor: trailColor,
            borderRadius: trackRadius,
          }}
        >
          {successPercent != null && successPercent > 0 ? (
            <div
              className="absolute inset-y-0 left-0"
              style={{
                width: `${successPercent}%`,
                backgroundColor: successStroke,
                borderRadius: trackRadius,
                transition: "width 0.3s ease",
              }}
            />
          ) : null}
          <div
            className="absolute inset-y-0 left-0"
            style={{
              width: `${pct}%`,
              backgroundColor: stroke,
              borderRadius: trackRadius,
              transition: "width 0.3s ease",
            }}
          />
        </div>
        {showInfo ? infoNode : null}
      </div>
    )
  }
)
Progress.displayName = "Progress"

export { Progress, progressInfoVariants, STATUS_STROKE as progressStatusStroke }

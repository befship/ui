import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Statistic — Ant Design Open Source kit (Figma page Statistic).
 * API shape: Ant Design Statistic (+ Statistic.Countdown). Visual from
 * COMPONENT_SET Statistic (ignore Legacy) + Components/Trend.
 *
 * Figma axes → props:
 *   Title → title
 *   Status → status (optional title status)
 *   Value → value
 *   Prefix icon|text|none → prefix
 *   Suffix → suffix
 *   Trend up|down|flat → trend / trendValue
 *   Button → extra / children footer slot
 */

export type StatisticTrend = "up" | "down" | "flat"

const statisticVariants = cva("inline-block", {
  variants: {
    loading: {
      true: "opacity-40",
      false: "",
    },
  },
  defaultVariants: { loading: false },
})

const TREND_COLOR: Record<StatisticTrend, string> = {
  up: "#3f8600",
  down: "#cf1322",
  flat: "rgba(0,0,0,0.45)",
}

function formatValue(
  value: string | number | undefined,
  precision?: number,
  groupSeparator = ",",
  decimalSeparator = "."
): string {
  if (value == null) return ""
  if (typeof value === "string") return value
  const fixed =
    precision != null && !Number.isNaN(precision)
      ? value.toFixed(precision)
      : String(value)
  const [intPart, decPart] = fixed.split(".")
  const withGroup = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator)
  return decPart != null
    ? `${withGroup}${decimalSeparator}${decPart}`
    : withGroup
}

function TrendIcon({ trend }: { trend: StatisticTrend }) {
  if (trend === "up") {
    return <Icon name="caret-up" theme="filled" className="size-3" aria-hidden />
  }
  if (trend === "down") {
    return (
      <Icon name="caret-down" theme="filled" className="size-3" aria-hidden />
    )
  }
  return (
    <span
      className="inline-block h-px w-2.5 bg-current align-middle"
      aria-hidden
    />
  )
}

export interface StatisticProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "prefix">,
    VariantProps<typeof statisticVariants> {
  title?: React.ReactNode
  value?: string | number
  precision?: number
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  /** Inline styles for the value */
  valueStyle?: React.CSSProperties
  valueRender?: (node: React.ReactNode) => React.ReactNode
  formatter?: (value?: string | number) => React.ReactNode
  groupSeparator?: string
  decimalSeparator?: string
  loading?: boolean
  /** Figma Trend axis */
  trend?: StatisticTrend
  /** Optional trend label (e.g. "12%") */
  trendValue?: React.ReactNode
  /** Optional status next to title (Figma Status) */
  status?: React.ReactNode
  /** Footer slot (Figma Button area) */
  extra?: React.ReactNode
}

const StatisticRoot = React.forwardRef<HTMLDivElement, StatisticProps>(
  (
    {
      className,
      title,
      value,
      precision,
      prefix,
      suffix,
      valueStyle,
      valueRender,
      formatter,
      groupSeparator = ",",
      decimalSeparator = ".",
      loading = false,
      trend,
      trendValue,
      status,
      extra,
      style,
      ...props
    },
    ref
  ) => {
    const formatted = formatter
      ? formatter(value)
      : formatValue(value, precision, groupSeparator, decimalSeparator)

    let valueNode: React.ReactNode = (
      <span className="inline-block">{formatted}</span>
    )
    if (valueRender) valueNode = valueRender(valueNode)

    return (
      <div
        ref={ref}
        className={cn(statisticVariants({ loading }), className)}
        style={style}
        aria-busy={loading || undefined}
        {...props}
      >
        {title != null || status != null ? (
          <div className="mb-1 flex items-center gap-1 text-[14px] leading-[22px] text-black/45">
            {title != null ? <span>{title}</span> : null}
            {status != null ? (
              <span className="inline-flex items-center">{status}</span>
            ) : null}
          </div>
        ) : null}

        <div
          className="flex items-center text-[24px] leading-8 text-black/[0.88]"
          style={valueStyle}
        >
          {prefix != null ? (
            <span className="mr-1 inline-flex items-center [&_svg]:size-[24px]">
              {prefix}
            </span>
          ) : null}
          {loading ? (
            <Icon name="loading" spin className="size-6 text-black/25" />
          ) : (
            valueNode
          )}
          {suffix != null ? (
            <span className="ml-1 inline-flex items-center text-[16px] [&_svg]:size-4">
              {suffix}
            </span>
          ) : null}
        </div>

        {trend ? (
          <div
            className="mt-1 flex items-center gap-1 text-[12px] leading-5"
            style={{ color: TREND_COLOR[trend] }}
          >
            <TrendIcon trend={trend} />
            {trendValue != null ? <span>{trendValue}</span> : null}
          </div>
        ) : null}

        {extra != null ? <div className="mt-1">{extra}</div> : null}
      </div>
    )
  }
)
StatisticRoot.displayName = "Statistic"

function pad2(n: number) {
  return n < 10 ? `0${n}` : String(n)
}

/** Minimal dayjs-like tokens used by Ant Design Countdown examples */
function formatCountdown(diffMs: number, format: string): string {
  const total = Math.max(0, Math.floor(diffMs))
  const ms = total % 1000
  const totalSec = Math.floor(total / 1000)
  const s = totalSec % 60
  const totalMin = Math.floor(totalSec / 60)
  const m = totalMin % 60
  const totalHour = Math.floor(totalMin / 60)
  const H = totalHour % 24
  const D = Math.floor(totalHour / 24)
  const HH = totalHour

  const useDay = /D/.test(format)
  const hours = useDay ? H : HH

  return format
    .replace(/SSS/g, () => String(ms).padStart(3, "0"))
    .replace(/HH/g, () => pad2(hours))
    .replace(/mm/g, () => pad2(m))
    .replace(/ss/g, () => pad2(s))
    .replace(/DD/g, () => pad2(D))
    .replace(/(?<![A-Za-z])D(?![A-Za-z])/g, () => String(D))
    .replace(/(?<![A-Za-z])H(?![A-Za-z])/g, () => String(hours))
    .replace(/(?<![A-Za-z])m(?![A-Za-z])/g, () => String(m))
    .replace(/(?<![A-Za-z])s(?![A-Za-z])/g, () => String(s))
}

export interface StatisticCountdownProps
  extends Omit<
    StatisticProps,
    "value" | "formatter" | "precision" | "onChange"
  > {
  /** Target timestamp (ms) or Date */
  value?: number | Date
  format?: string
  onFinish?: () => void
  onChange?: (value?: number) => void
}

const StatisticCountdown = React.forwardRef<
  HTMLDivElement,
  StatisticCountdownProps
>(
  (
    {
      value,
      format = "HH:mm:ss",
      onFinish,
      onChange,
      ...rest
    },
    ref
  ) => {
    const target =
      value instanceof Date
        ? value.getTime()
        : typeof value === "number"
          ? value
          : Date.now()

    const [now, setNow] = React.useState(() => Date.now())
    const finishedRef = React.useRef(false)

    React.useEffect(() => {
      finishedRef.current = false
      const tick = () => {
        const t = Date.now()
        setNow(t)
        const left = Math.max(0, target - t)
        onChange?.(left)
        if (left <= 0 && !finishedRef.current) {
          finishedRef.current = true
          onFinish?.()
        }
      }
      tick()
      const id = window.setInterval(tick, format.includes("SSS") ? 50 : 1000)
      return () => window.clearInterval(id)
    }, [target, format, onFinish, onChange])

    const display = formatCountdown(target - now, format)

    return (
      <StatisticRoot
        ref={ref}
        {...rest}
        value={display}
        formatter={() => display}
      />
    )
  }
)
StatisticCountdown.displayName = "Statistic.Countdown"

type StatisticCompound = typeof StatisticRoot & {
  Countdown: typeof StatisticCountdown
}

const Statistic = StatisticRoot as StatisticCompound
Statistic.Countdown = StatisticCountdown

export {
  Statistic,
  StatisticCountdown,
  statisticVariants,
  formatValue as formatStatisticValue,
}

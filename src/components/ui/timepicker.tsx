import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * TimePicker — Ant Design Open Source kit (Figma page TimePicker).
 * API shape: Ant Design TimePicker / RangePicker. Visual from Time-Picker + Time-Item.
 *
 * Figma axes → props:
 *   Size → size | Filled → value present | Ranged → TimeRangePicker
 *   Disabled → disabled | Time-Item State → CSS hover / selected
 */

const timePickerTriggerVariants = cva(
  [
    "relative flex w-full min-w-[128px] cursor-pointer items-center gap-2 rounded-[6px] border border-border bg-background text-left text-sm leading-[22px]",
    "transition-colors outline-none",
    "hover:border-primary-hover",
    "focus-within:border-primary focus-within:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-6 rounded-[4px] px-[7px]",
        default: "h-8 px-[11px]",
        lg: "h-10 rounded-[8px] px-[11px] text-base leading-6",
      },
      filled: {
        true: "text-foreground",
        false: "text-muted-foreground",
      },
      bordered: {
        true: "",
        false: "border-transparent shadow-none hover:border-transparent focus-within:border-transparent focus-within:shadow-none",
      },
    },
    defaultVariants: { size: "default", filled: false, bordered: true },
  }
)

export type TimePickerSize = NonNullable<
  VariantProps<typeof timePickerTriggerVariants>["size"]
>

export type TimeValue = Date | null

function pad(n: number) {
  return String(n).padStart(2, "0")
}

function formatTime(d: TimeValue, format = "HH:mm:ss") {
  if (!d) return ""
  const h24 = d.getHours()
  const h12 = h24 % 12 || 12
  const isAm = h24 < 12
  return format
    .replace(/HH/g, pad(h24))
    .replace(/hh/g, pad(h12))
    .replace(/mm/g, pad(d.getMinutes()))
    .replace(/ss/g, pad(d.getSeconds()))
    .replace(/A/g, isAm ? "AM" : "PM")
    .replace(/a/g, isAm ? "am" : "pm")
}

function parseTime(input: string, use12Hours = false): TimeValue {
  const m = input.trim().match(
    /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\s*(am|pm|AM|PM)?$/
  )
  if (!m) return null
  let h = Number(m[1])
  const mi = Number(m[2])
  const s = m[3] ? Number(m[3]) : 0
  const meridiem = m[4]?.toLowerCase()
  if (use12Hours || meridiem) {
    if (meridiem === "pm" && h < 12) h += 12
    if (meridiem === "am" && h === 12) h = 0
  }
  if (h > 23 || mi > 59 || s > 59) return null
  const d = new Date()
  d.setHours(h, mi, s, 0)
  return d
}

function partsFromDate(d: TimeValue | undefined) {
  return {
    hour: d?.getHours() ?? 0,
    minute: d?.getMinutes() ?? 0,
    second: d?.getSeconds() ?? 0,
  }
}

function dateFromParts(
  hour: number,
  minute: number,
  second: number,
  base?: Date | null
) {
  const d = base ? new Date(base) : new Date()
  d.setHours(hour, minute, second, 0)
  return d
}

type TimeParts = { hour: number; minute: number; second: number }

function formatHas(unit: "hour" | "minute" | "second", format: string) {
  if (unit === "hour") return /H|h/.test(format)
  if (unit === "minute") return /m/.test(format)
  return /s/.test(format)
}

function TimePanel({
  value,
  onChange,
  format,
  hourStep = 1,
  minuteStep = 1,
  secondStep = 1,
  use12Hours = false,
  addon,
  showNow = true,
  onOk,
}: {
  value: TimeParts
  onChange: (next: TimeParts) => void
  format: string
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  use12Hours?: boolean
  addon?: React.ReactNode
  showNow?: boolean
  onOk?: () => void
}) {
  const showHour = formatHas("hour", format)
  const showMinute = formatHas("minute", format)
  const showSecond = formatHas("second", format)

  const hourValues = React.useMemo(() => {
    if (use12Hours) {
      const list: number[] = []
      for (let i = 0; i < 12; i += hourStep) {
        list.push(i === 0 ? 12 : i)
      }
      return list
    }
    return Array.from(
      { length: Math.ceil(24 / hourStep) },
      (_, i) => i * hourStep
    ).filter((n) => n < 24)
  }, [hourStep, use12Hours])

  const minuteValues = React.useMemo(
    () =>
      Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep).filter(
        (n) => n < 60
      ),
    [minuteStep]
  )
  const secondValues = React.useMemo(
    () =>
      Array.from({ length: Math.ceil(60 / secondStep) }, (_, i) => i * secondStep).filter(
        (n) => n < 60
      ),
    [secondStep]
  )

  const displayHour = use12Hours
    ? value.hour % 12 || 12
    : value.hour
  const isAm = value.hour < 12

  const columns: {
    key: string
    values: number[]
    current: number
    onSelect: (n: number) => void
    label?: (n: number) => string
  }[] = []

  if (showHour) {
    columns.push({
      key: "hour",
      values: hourValues,
      current: displayHour,
      onSelect: (n) => {
        if (use12Hours) {
          const base = n % 12
          const hour = isAm ? base : base + 12
          onChange({ ...value, hour: n === 12 ? (isAm ? 0 : 12) : hour })
        } else {
          onChange({ ...value, hour: n })
        }
      },
    })
  }
  if (showMinute) {
    columns.push({
      key: "minute",
      values: minuteValues,
      current: value.minute,
      onSelect: (n) => onChange({ ...value, minute: n }),
    })
  }
  if (showSecond) {
    columns.push({
      key: "second",
      values: secondValues,
      current: value.second,
      onSelect: (n) => onChange({ ...value, second: n }),
    })
  }

  return (
    <div className="flex flex-col">
      <div className="flex h-[224px]">
        {columns.map((col) => (
          <div
            key={col.key}
            className="w-14 overflow-y-auto border-r border-divider last:border-r-0"
          >
            {col.values.map((n) => {
              const selected = col.current === n
              return (
                <button
                  key={n}
                  type="button"
                  className={cn(
                    "flex h-7 w-full items-center justify-center text-sm text-foreground/85 transition-colors",
                    "hover:bg-muted",
                    selected && "bg-primary-bg font-medium"
                  )}
                  onClick={() => col.onSelect(n)}
                >
                  {pad(n)}
                </button>
              )
            })}
          </div>
        ))}
        {use12Hours ? (
          <div className="w-14 overflow-y-auto">
            {(["am", "pm"] as const).map((m) => {
              const selected = m === "am" ? isAm : !isAm
              return (
                <button
                  key={m}
                  type="button"
                  className={cn(
                    "flex h-7 w-full items-center justify-center text-sm uppercase text-foreground/85",
                    "hover:bg-muted",
                    selected && "bg-primary-bg font-medium"
                  )}
                  onClick={() => {
                    if (m === "am" && !isAm) {
                      onChange({ ...value, hour: value.hour % 12 })
                    } else if (m === "pm" && isAm) {
                      onChange({
                        ...value,
                        hour: (value.hour % 12) + 12,
                      })
                    }
                  }}
                >
                  {m}
                </button>
              )
            })}
          </div>
        ) : null}
      </div>
      {addon ? (
        <div className="border-t border-divider px-3 py-2">{addon}</div>
      ) : null}
      {(showNow || onOk) && (
        <div className="flex items-center justify-between border-t border-divider px-3 py-2">
          {showNow ? (
            <button
              type="button"
              className="text-sm text-primary hover:text-primary-hover"
              onClick={() => {
                const now = new Date()
                onChange({
                  hour: now.getHours(),
                  minute: now.getMinutes(),
                  second: now.getSeconds(),
                })
              }}
            >
              Now
            </button>
          ) : (
            <span />
          )}
          {onOk ? (
            <button
              type="button"
              className="text-sm text-primary hover:text-primary-hover"
              onClick={onOk}
            >
              Ok
            </button>
          ) : null}
        </div>
      )}
    </div>
  )
}

export interface TimePickerProps {
  value?: TimeValue
  defaultValue?: TimeValue
  onChange?: (time: TimeValue, timeString: string) => void
  placeholder?: string
  disabled?: boolean
  size?: TimePickerSize
  format?: string
  allowClear?: boolean
  className?: string
  popupClassName?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  use12Hours?: boolean
  addon?: React.ReactNode
  bordered?: boolean
  showNow?: boolean
}

const TimePicker = React.forwardRef<HTMLButtonElement, TimePickerProps>(
  (
    {
      value,
      defaultValue = null,
      onChange,
      placeholder = "Select time",
      disabled = false,
      size = "default",
      format: formatProp,
      allowClear = false,
      className,
      popupClassName,
      open: openProp,
      onOpenChange,
      hourStep = 1,
      minuteStep = 1,
      secondStep = 1,
      use12Hours = false,
      addon,
      bordered = true,
      showNow = true,
    },
    ref
  ) => {
    const format =
      formatProp ?? (use12Hours ? "h:mm:ss a" : "HH:mm:ss")

    const [uncontrolled, setUncontrolled] = React.useState<TimeValue>(defaultValue)
    const [internalOpen, setInternalOpen] = React.useState(false)
    const current = value !== undefined ? value : uncontrolled
    const open = openProp ?? internalOpen
    const [parts, setParts] = React.useState<TimeParts>(() =>
      partsFromDate(current ?? undefined)
    )

    React.useEffect(() => {
      if (current) setParts(partsFromDate(current))
    }, [current])

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (next) setParts(partsFromDate(current ?? undefined))
    }

    const commit = (d: TimeValue) => {
      if (value === undefined) setUncontrolled(d)
      onChange?.(d, formatTime(d, format))
    }

    const filled = !!current
    const label = filled ? formatTime(current, format) : placeholder

    return (
      <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
        <PopoverPrimitive.Trigger asChild>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            className={cn(
              timePickerTriggerVariants({ size, filled, bordered }),
              className
            )}
          >
            <span className="min-w-0 flex-1 truncate">{label}</span>
            {allowClear && current ? (
              <span
                role="button"
                tabIndex={-1}
                className="inline-flex shrink-0 text-muted-foreground hover:text-foreground"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  commit(null)
                }}
                aria-label="Clear"
              >
                <Icon name="close-circle" size="sm" theme="filled" />
              </span>
            ) : (
              <Icon
                name="clock-circle"
                size="sm"
                className="shrink-0 text-muted-foreground"
                aria-hidden
              />
            )}
          </button>
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            className={cn(
              "z-50 overflow-hidden rounded-[8px] bg-background",
              "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
              popupClassName
            )}
          >
            <TimePanel
              value={parts}
              format={format}
              hourStep={hourStep}
              minuteStep={minuteStep}
              secondStep={secondStep}
              use12Hours={use12Hours}
              addon={addon}
              showNow={showNow}
              onChange={(next) => {
                setParts(next)
                const d = dateFromParts(next.hour, next.minute, next.second, current)
                commit(d)
              }}
              onOk={() => setOpen(false)}
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
TimePicker.displayName = "TimePicker"

export interface TimeRangePickerProps {
  value?: [TimeValue, TimeValue]
  defaultValue?: [TimeValue, TimeValue]
  onChange?: (
    times: [TimeValue, TimeValue] | null,
    timeStrings: [string, string]
  ) => void
  placeholder?: [string, string]
  disabled?: boolean
  size?: TimePickerSize
  format?: string
  className?: string
  popupClassName?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  use12Hours?: boolean
  bordered?: boolean
  allowClear?: boolean
}

const TimeRangePicker = React.forwardRef<HTMLButtonElement, TimeRangePickerProps>(
  (
    {
      value,
      defaultValue = [null, null],
      onChange,
      placeholder = ["Start time", "End time"],
      disabled = false,
      size = "default",
      format: formatProp,
      className,
      popupClassName,
      open: openProp,
      onOpenChange,
      hourStep = 1,
      minuteStep = 1,
      secondStep = 1,
      use12Hours = false,
      bordered = true,
      allowClear = false,
    },
    ref
  ) => {
    const format =
      formatProp ?? (use12Hours ? "h:mm:ss a" : "HH:mm:ss")

    const [uncontrolled, setUncontrolled] =
      React.useState<[TimeValue, TimeValue]>(defaultValue)
    const [internalOpen, setInternalOpen] = React.useState(false)
    const [pickingEnd, setPickingEnd] = React.useState(false)
    const current = value ?? uncontrolled
    const open = openProp ?? internalOpen
    const active = pickingEnd ? current[1] : current[0]
    const [parts, setParts] = React.useState<TimeParts>(() =>
      partsFromDate(active ?? undefined)
    )

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (next) {
        setPickingEnd(false)
        setParts(partsFromDate(current[0] ?? undefined))
      }
    }

    const commit = (next: [TimeValue, TimeValue]) => {
      if (value === undefined) setUncontrolled(next)
      onChange?.(
        next[0] || next[1] ? next : null,
        [formatTime(next[0], format), formatTime(next[1], format)]
      )
    }

    const filled = !!(current[0] || current[1])
    const label = (
      <span className="flex min-w-0 flex-1 items-center gap-2 truncate">
        <span className={current[0] ? "text-foreground" : undefined}>
          {current[0] ? formatTime(current[0], format) : placeholder[0]}
        </span>
        <span className="text-muted-foreground">→</span>
        <span className={current[1] ? "text-foreground" : undefined}>
          {current[1] ? formatTime(current[1], format) : placeholder[1]}
        </span>
      </span>
    )

    return (
      <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
        <PopoverPrimitive.Trigger asChild>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            className={cn(
              timePickerTriggerVariants({ size, filled, bordered }),
              "min-w-[220px]",
              className
            )}
          >
            {label}
            {allowClear && filled ? (
              <span
                role="button"
                tabIndex={-1}
                className="inline-flex shrink-0 text-muted-foreground hover:text-foreground"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  commit([null, null])
                }}
                aria-label="Clear"
              >
                <Icon name="close-circle" size="sm" theme="filled" />
              </span>
            ) : (
              <Icon
                name="clock-circle"
                size="sm"
                className="shrink-0 text-muted-foreground"
                aria-hidden
              />
            )}
          </button>
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            className={cn(
              "z-50 overflow-hidden rounded-[8px] bg-background",
              "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
              popupClassName
            )}
          >
            <div className="border-b border-divider px-3 py-1.5 text-xs text-muted-foreground">
              {pickingEnd ? "End time" : "Start time"}
            </div>
            <TimePanel
              value={parts}
              format={format}
              hourStep={hourStep}
              minuteStep={minuteStep}
              secondStep={secondStep}
              use12Hours={use12Hours}
              showNow={false}
              onChange={(next) => {
                setParts(next)
                const d = dateFromParts(
                  next.hour,
                  next.minute,
                  next.second,
                  active
                )
                if (!pickingEnd) {
                  commit([d, current[1]])
                } else {
                  commit([current[0], d])
                }
              }}
              onOk={() => {
                if (!pickingEnd) {
                  setPickingEnd(true)
                  setParts(partsFromDate(current[1] ?? current[0] ?? undefined))
                } else {
                  setOpen(false)
                }
              }}
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
TimeRangePicker.displayName = "TimeRangePicker"

const TimePickerNamespace = Object.assign(TimePicker, {
  RangePicker: TimeRangePicker,
})

export {
  TimePickerNamespace as TimePicker,
  TimeRangePicker,
  timePickerTriggerVariants,
  formatTime,
  parseTime,
}

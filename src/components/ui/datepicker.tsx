import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * DatePicker — Ant Design Open Source kit (Figma page DatePicker).
 * API shape: Ant Design DatePicker / RangePicker. Visual from Date-Picker + Picker-Dropdown.
 *
 * Figma axes → props:
 *   Size → size | Filled → value present | Ranged → RangePicker
 *   Picker-Dropdown Type → picker (date / month / year / datetime / date-range)
 */

const datePickerTriggerVariants = cva(
  [
    "relative flex w-full min-w-[160px] cursor-pointer items-center gap-2 rounded-[6px] border border-border bg-background text-left text-sm leading-[22px]",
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
    },
    defaultVariants: { size: "default", filled: false },
  }
)

export type DatePickerSize = NonNullable<
  VariantProps<typeof datePickerTriggerVariants>["size"]
>

export type PickerType = "date" | "month" | "year" | "datetime"

export type DateValue = Date | null

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function isSameDay(a: Date | null, b: Date | null) {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isSameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}

function formatDate(d: Date | null, format = "YYYY/MM/DD") {
  if (!d) return ""
  return format
    .replace("YYYY", String(d.getFullYear()))
    .replace("MM", pad(d.getMonth() + 1))
    .replace("DD", pad(d.getDate()))
    .replace("HH", pad(d.getHours()))
    .replace("mm", pad(d.getMinutes()))
    .replace("ss", pad(d.getSeconds()))
}

function parseLoose(input: string): Date | null {
  const m = input.match(
    /^(\d{4})[/-](\d{1,2})(?:[/-](\d{1,2}))?(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/
  )
  if (!m) return null
  const y = Number(m[1])
  const mo = Number(m[2]) - 1
  const day = m[3] ? Number(m[3]) : 1
  const h = m[4] ? Number(m[4]) : 0
  const mi = m[5] ? Number(m[5]) : 0
  const s = m[6] ? Number(m[6]) : 0
  const d = new Date(y, mo, day, h, mi, s)
  return Number.isNaN(d.getTime()) ? null : d
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

type PanelMode = "date" | "month" | "year"

function CalendarPanel({
  viewDate,
  onViewDateChange,
  value,
  onSelect,
  picker,
  rangeStart,
  rangeEnd,
  rangeHover,
  onRangeHover,
  showTime,
  timeValue,
  onTimeChange,
}: {
  viewDate: Date
  onViewDateChange: (d: Date) => void
  value: Date | null
  onSelect: (d: Date) => void
  picker: PickerType
  rangeStart?: Date | null
  rangeEnd?: Date | null
  rangeHover?: Date | null
  onRangeHover?: (d: Date | null) => void
  showTime?: boolean
  timeValue?: { hour: number; minute: number; second: number }
  onTimeChange?: (t: {
    hour: number
    minute: number
    second: number
  }) => void
}) {
  const [mode, setMode] = React.useState<PanelMode>(
    picker === "month" ? "month" : picker === "year" ? "year" : "date"
  )

  React.useEffect(() => {
    setMode(
      picker === "month" ? "month" : picker === "year" ? "year" : "date"
    )
  }, [picker])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  const cells = React.useMemo(() => {
    const first = new Date(year, month, 1)
    const startWeekday = first.getDay()
    const total = daysInMonth(year, month)
    const prevTotal = daysInMonth(year, month - 1)
    const list: { date: Date; inMonth: boolean }[] = []
    for (let i = startWeekday - 1; i >= 0; i--) {
      list.push({
        date: new Date(year, month - 1, prevTotal - i),
        inMonth: false,
      })
    }
    for (let d = 1; d <= total; d++) {
      list.push({ date: new Date(year, month, d), inMonth: true })
    }
    while (list.length % 7 !== 0 || list.length < 42) {
      const next = list.length - (startWeekday + total) + 1
      list.push({ date: new Date(year, month + 1, next), inMonth: false })
    }
    return list
  }, [year, month])

  const yearStart = Math.floor(year / 10) * 10

  const inRange = (d: Date) => {
    const start = rangeStart
    const end = rangeEnd ?? rangeHover
    if (!start || !end) return false
    const a = startOfDay(start).getTime()
    const b = startOfDay(end).getTime()
    const t = startOfDay(d).getTime()
    return t >= Math.min(a, b) && t <= Math.max(a, b)
  }

  return (
    <div className="flex">
      <div className="w-[280px] select-none">
        <div className="flex h-10 items-center justify-between border-b border-divider px-2">
          <div className="flex items-center">
            <button
              type="button"
              className="inline-flex size-[22px] items-center justify-center text-muted-foreground hover:text-foreground"
              onClick={() =>
                onViewDateChange(
                  new Date(
                    year - (mode === "year" ? 10 : 1),
                    month,
                    1
                  )
                )
              }
              aria-label="Previous year"
            >
              <Icon name="double-left" size="sm" />
            </button>
            {mode === "date" ? (
              <button
                type="button"
                className="inline-flex size-[22px] items-center justify-center text-muted-foreground hover:text-foreground"
                onClick={() =>
                  onViewDateChange(new Date(year, month - 1, 1))
                }
                aria-label="Previous month"
              >
                <Icon name="left" size="sm" />
              </button>
            ) : null}
          </div>
          <div className="flex items-center gap-1 text-sm font-medium">
            {mode === "date" ? (
              <>
                <button
                  type="button"
                  className="hover:text-primary"
                  onClick={() => setMode("year")}
                >
                  {year}
                </button>
                <button
                  type="button"
                  className="hover:text-primary"
                  onClick={() => setMode("month")}
                >
                  {MONTHS[month]}
                </button>
              </>
            ) : mode === "month" ? (
              <button
                type="button"
                className="hover:text-primary"
                onClick={() => setMode("year")}
              >
                {year}
              </button>
            ) : (
              <span>
                {yearStart}-{yearStart + 9}
              </span>
            )}
          </div>
          <div className="flex items-center">
            {mode === "date" ? (
              <button
                type="button"
                className="inline-flex size-[22px] items-center justify-center text-muted-foreground hover:text-foreground"
                onClick={() =>
                  onViewDateChange(new Date(year, month + 1, 1))
                }
                aria-label="Next month"
              >
                <Icon name="right" size="sm" />
              </button>
            ) : null}
            <button
              type="button"
              className="inline-flex size-[22px] items-center justify-center text-muted-foreground hover:text-foreground"
              onClick={() =>
                onViewDateChange(
                  new Date(
                    year + (mode === "year" ? 10 : 1),
                    month,
                    1
                  )
                )
              }
              aria-label="Next year"
            >
              <Icon name="double-right" size="sm" />
            </button>
          </div>
        </div>

        {mode === "date" ? (
          <div className="p-2">
            <div className="mb-1 grid grid-cols-7 text-center text-xs text-muted-foreground">
              {WEEKDAYS.map((d) => (
                <div key={d} className="h-6 leading-6">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 text-center text-sm">
              {cells.map(({ date, inMonth }) => {
                const selected = isSameDay(date, value)
                const isStart = isSameDay(date, rangeStart ?? null)
                const isEnd = isSameDay(date, rangeEnd ?? null)
                const ranged = inRange(date)
                const today = isSameDay(date, new Date())
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    className={cn(
                      "relative h-6 w-full leading-6 transition-colors",
                      !inMonth && "text-muted-foreground/60",
                      ranged && "bg-primary-bg",
                      (selected || isStart || isEnd) &&
                        "rounded-[4px] bg-primary text-primary-foreground",
                      !(selected || isStart || isEnd) &&
                        "hover:bg-muted rounded-[4px]",
                      today &&
                        !(selected || isStart || isEnd) &&
                        "font-medium text-primary"
                    )}
                    onClick={() => onSelect(date)}
                    onMouseEnter={() => onRangeHover?.(date)}
                    onMouseLeave={() => onRangeHover?.(null)}
                  >
                    {date.getDate()}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {mode === "month" ? (
          <div className="grid grid-cols-3 gap-1 p-3">
            {MONTHS.map((label, i) => {
              const d = new Date(year, i, 1)
              const selected = value ? isSameMonth(d, value) : false
              return (
                <button
                  key={label}
                  type="button"
                  className={cn(
                    "h-8 rounded-[4px] text-sm hover:bg-muted",
                    selected && "bg-primary text-primary-foreground hover:bg-primary"
                  )}
                  onClick={() => {
                    onViewDateChange(d)
                    if (picker === "month") onSelect(d)
                    else setMode("date")
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
        ) : null}

        {mode === "year" ? (
          <div className="grid grid-cols-3 gap-1 p-3">
            {Array.from({ length: 12 }, (_, i) => yearStart - 1 + i).map(
              (y) => {
                const d = new Date(y, month, 1)
                const selected = value?.getFullYear() === y
                const out = y < yearStart || y > yearStart + 9
                return (
                  <button
                    key={y}
                    type="button"
                    className={cn(
                      "h-8 rounded-[4px] text-sm hover:bg-muted",
                      out && "text-muted-foreground/60",
                      selected &&
                        "bg-primary text-primary-foreground hover:bg-primary"
                    )}
                    onClick={() => {
                      onViewDateChange(d)
                      if (picker === "year") onSelect(d)
                      else setMode(picker === "month" ? "month" : "month")
                    }}
                  >
                    {y}
                  </button>
                )
              }
            )}
          </div>
        ) : null}
      </div>

      {showTime && timeValue && onTimeChange ? (
        <div className="flex h-[280px] w-[168px] border-l border-divider">
          {(["hour", "minute", "second"] as const).map((unit) => {
            const max = unit === "hour" ? 24 : 60
            const current = timeValue[unit]
            return (
              <div
                key={unit}
                className="flex-1 overflow-y-auto border-r border-divider last:border-r-0"
              >
                {Array.from({ length: max }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={cn(
                      "flex h-7 w-full items-center justify-center text-sm hover:bg-muted",
                      current === i && "bg-primary-bg font-medium text-primary"
                    )}
                    onClick={() =>
                      onTimeChange({ ...timeValue, [unit]: i })
                    }
                  >
                    {pad(i)}
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export interface DatePickerProps {
  value?: DateValue
  defaultValue?: DateValue
  onChange?: (date: DateValue, dateString: string) => void
  placeholder?: string
  disabled?: boolean
  size?: DatePickerSize
  /** Figma Picker-Dropdown Type (+ Usage picker) */
  picker?: PickerType
  /** Usage showTime */
  showTime?: boolean | { format?: string }
  format?: string
  allowClear?: boolean
  className?: string
  popupClassName?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      defaultValue = null,
      onChange,
      placeholder = "Select date",
      disabled = false,
      size = "default",
      picker = "date",
      showTime = false,
      format,
      allowClear = false,
      className,
      popupClassName,
      open: openProp,
      onOpenChange,
    },
    ref
  ) => {
    const resolvedFormat =
      format ??
      (picker === "month"
        ? "YYYY/MM"
        : picker === "year"
          ? "YYYY"
          : showTime
            ? "YYYY/MM/DD HH:mm:ss"
            : "YYYY/MM/DD")

    const [uncontrolled, setUncontrolled] = React.useState<DateValue>(
      defaultValue
    )
    const [internalOpen, setInternalOpen] = React.useState(false)
    const current = value !== undefined ? value : uncontrolled
    const open = openProp ?? internalOpen
    const [viewDate, setViewDate] = React.useState<Date>(
      current ?? new Date()
    )
    const [timeValue, setTimeValue] = React.useState({
      hour: current?.getHours() ?? 0,
      minute: current?.getMinutes() ?? 0,
      second: current?.getSeconds() ?? 0,
    })

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (next && current) setViewDate(current)
    }

    const commit = (d: DateValue) => {
      if (value === undefined) setUncontrolled(d)
      onChange?.(d, formatDate(d, resolvedFormat))
    }

    const handleSelect = (d: Date) => {
      let next = d
      if (showTime) {
        next = new Date(
          d.getFullYear(),
          d.getMonth(),
          d.getDate(),
          timeValue.hour,
          timeValue.minute,
          timeValue.second
        )
      }
      commit(next)
      if (!showTime && picker !== "datetime") setOpen(false)
    }

    const filled = !!current
    const label = filled ? formatDate(current, resolvedFormat) : placeholder

    return (
      <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
        <PopoverPrimitive.Trigger asChild>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            className={cn(
              datePickerTriggerVariants({ size, filled }),
              className
            )}
          >
            <span className="min-w-0 flex-1 truncate">{label}</span>
            <Icon
              name="calendar"
              size="sm"
              className="shrink-0 text-muted-foreground"
              aria-hidden
            />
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
            <CalendarPanel
              viewDate={viewDate}
              onViewDateChange={setViewDate}
              value={current}
              onSelect={handleSelect}
              picker={showTime ? "datetime" : picker}
              showTime={!!showTime || picker === "datetime"}
              timeValue={timeValue}
              onTimeChange={(t) => {
                setTimeValue(t)
                if (current) {
                  const next = new Date(
                    current.getFullYear(),
                    current.getMonth(),
                    current.getDate(),
                    t.hour,
                    t.minute,
                    t.second
                  )
                  commit(next)
                }
              }}
            />
            {allowClear && current ? (
              <div className="border-t border-divider px-3 py-2 text-right">
                <button
                  type="button"
                  className="text-sm text-primary hover:text-primary-hover"
                  onClick={() => {
                    commit(null)
                    setOpen(false)
                  }}
                >
                  Clear
                </button>
              </div>
            ) : null}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
DatePicker.displayName = "DatePicker"

export interface RangePickerProps {
  value?: [DateValue, DateValue]
  defaultValue?: [DateValue, DateValue]
  onChange?: (
    dates: [DateValue, DateValue] | null,
    dateStrings: [string, string]
  ) => void
  placeholder?: [string, string]
  disabled?: boolean
  size?: DatePickerSize
  picker?: Exclude<PickerType, "datetime">
  format?: string
  className?: string
  popupClassName?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const RangePicker = React.forwardRef<HTMLButtonElement, RangePickerProps>(
  (
    {
      value,
      defaultValue = [null, null],
      onChange,
      placeholder = ["Start date", "End date"],
      disabled = false,
      size = "default",
      picker = "date",
      format = "YYYY/MM/DD",
      className,
      popupClassName,
      open: openProp,
      onOpenChange,
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] =
      React.useState<[DateValue, DateValue]>(defaultValue)
    const [internalOpen, setInternalOpen] = React.useState(false)
    const [pickingEnd, setPickingEnd] = React.useState(false)
    const [hover, setHover] = React.useState<Date | null>(null)
    const current = value ?? uncontrolled
    const open = openProp ?? internalOpen
    const [viewDate, setViewDate] = React.useState<Date>(
      current[0] ?? new Date()
    )

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (next) {
        setPickingEnd(false)
        if (current[0]) setViewDate(current[0])
      }
    }

    const commit = (next: [DateValue, DateValue]) => {
      if (value === undefined) setUncontrolled(next)
      onChange?.(
        next[0] || next[1] ? next : null,
        [formatDate(next[0], format), formatDate(next[1], format)]
      )
    }

    const handleSelect = (d: Date) => {
      if (!pickingEnd || !current[0]) {
        commit([d, null])
        setPickingEnd(true)
        return
      }
      const start = current[0]
      const ordered: [Date, Date] =
        d.getTime() < start.getTime() ? [d, start] : [start, d]
      commit(ordered)
      setPickingEnd(false)
      setOpen(false)
    }

    const filled = !!(current[0] || current[1])
    const label = (
      <span className="flex min-w-0 flex-1 items-center gap-2 truncate">
        <span className={current[0] ? "text-foreground" : undefined}>
          {current[0] ? formatDate(current[0], format) : placeholder[0]}
        </span>
        <span className="text-muted-foreground">→</span>
        <span className={current[1] ? "text-foreground" : undefined}>
          {current[1] ? formatDate(current[1], format) : placeholder[1]}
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
              datePickerTriggerVariants({ size, filled }),
              "min-w-[256px]",
              className
            )}
          >
            {label}
            <Icon
              name="calendar"
              size="sm"
              className="shrink-0 text-muted-foreground"
              aria-hidden
            />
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
            <CalendarPanel
              viewDate={viewDate}
              onViewDateChange={setViewDate}
              value={pickingEnd ? current[1] : current[0]}
              onSelect={handleSelect}
              picker={picker}
              rangeStart={current[0]}
              rangeEnd={current[1]}
              rangeHover={hover}
              onRangeHover={setHover}
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
RangePicker.displayName = "RangePicker"

const DatePickerNamespace = Object.assign(DatePicker, {
  RangePicker,
})

export {
  DatePickerNamespace as DatePicker,
  RangePicker,
  datePickerTriggerVariants,
  formatDate,
  parseLoose,
}

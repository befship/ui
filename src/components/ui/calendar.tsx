import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Calendar — Ant Design Open Source kit (Figma page Calendar).
 * API shape: Ant Design Calendar. Visual from Calendar + Date-Cell + Month-Cell + Calendar-Card.
 *
 * Figma axes → props:
 *   Mode year|month → mode
 *   Date-Cell In View / Today / Hovered / Selected / Events → CSS + cell renders
 *   Month-Cell Today / Hovered / Selected → year panel cells
 *   Calendar-Card Type → fullscreen={false}
 */

const calendarVariants = cva(
  "flex w-full flex-col bg-background text-sm text-foreground",
  {
    variants: {
      fullscreen: {
        true: "min-w-[280px]",
        false: "w-[280px] rounded-[2px] border border-border shadow-[0_3px_6px_-4px_rgba(0,0,0,.12),0_6px_16px_0_rgba(0,0,0,.08),0_9px_28px_8px_rgba(0,0,0,.05)]",
      },
    },
    defaultVariants: { fullscreen: true },
  }
)

const dateCellVariants = cva(
  "relative box-border flex flex-col transition-colors outline-none",
  {
    variants: {
      fullscreen: {
        true: "min-h-[116px] border-t border-divider px-1 pt-1 text-left",
        false: "h-6 items-center justify-center",
      },
      inView: {
        true: "",
        false: "text-muted-foreground",
      },
      selected: {
        true: "",
        false: "",
      },
      today: {
        true: "",
        false: "",
      },
      disabled: {
        true: "pointer-events-none cursor-not-allowed opacity-40",
        false: "cursor-pointer",
      },
    },
    compoundVariants: [
      {
        fullscreen: true,
        selected: true,
        class: "bg-primary-bg",
      },
      {
        fullscreen: true,
        selected: false,
        disabled: false,
        class: "hover:bg-muted",
      },
      {
        fullscreen: false,
        selected: false,
        disabled: false,
        class: "hover:bg-muted rounded-[2px]",
      },
    ],
    defaultVariants: {
      fullscreen: true,
      inView: true,
      selected: false,
      today: false,
      disabled: false,
    },
  }
)

const dateValueVariants = cva(
  "inline-flex items-center justify-center text-sm leading-[22px]",
  {
    variants: {
      fullscreen: {
        true: "h-[22px] px-0.5",
        false: "size-6 rounded-[2px]",
      },
      inView: {
        true: "",
        false: "text-muted-foreground/60",
      },
      selected: {
        true: "",
        false: "",
      },
      today: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        fullscreen: true,
        selected: true,
        class: "font-medium text-primary",
      },
      {
        fullscreen: true,
        selected: false,
        today: true,
        inView: true,
        class: "font-medium text-primary",
      },
      {
        fullscreen: false,
        selected: true,
        class: "bg-primary text-primary-foreground",
      },
      {
        fullscreen: false,
        selected: false,
        today: true,
        inView: true,
        class: "border border-primary font-medium text-primary",
      },
    ],
    defaultVariants: {
      fullscreen: true,
      inView: true,
      selected: false,
      today: false,
    },
  }
)

const monthCellVariants = cva(
  "relative box-border flex flex-col transition-colors outline-none",
  {
    variants: {
      fullscreen: {
        true: "min-h-[116px] cursor-pointer border-t border-divider px-1 pt-1 text-left hover:bg-muted",
        false: "flex h-8 cursor-pointer items-center justify-center rounded-[2px] hover:bg-muted",
      },
      selected: {
        true: "",
        false: "",
      },
      today: {
        true: "",
        false: "",
      },
      disabled: {
        true: "pointer-events-none cursor-not-allowed opacity-40",
        false: "",
      },
    },
    compoundVariants: [
      {
        fullscreen: true,
        selected: true,
        class: "bg-primary-bg hover:bg-primary-bg",
      },
      {
        fullscreen: false,
        selected: true,
        class: "bg-primary text-primary-foreground hover:bg-primary",
      },
      {
        fullscreen: false,
        selected: false,
        today: true,
        class: "border border-primary font-medium text-primary",
      },
    ],
    defaultVariants: {
      fullscreen: true,
      selected: false,
      today: false,
      disabled: false,
    },
  }
)

const monthValueVariants = cva("text-sm leading-[22px]", {
  variants: {
    fullscreen: {
      true: "",
      false: "",
    },
    selected: {
      true: "",
      false: "",
    },
    today: {
      true: "",
      false: "",
    },
  },
  compoundVariants: [
    {
      fullscreen: true,
      selected: true,
      class: "font-medium text-primary",
    },
    {
      fullscreen: true,
      selected: false,
      today: true,
      class: "font-medium text-primary",
    },
  ],
  defaultVariants: {
    fullscreen: true,
    selected: false,
    today: false,
  },
})

export type CalendarMode = "month" | "year"

export type CalendarFullscreen = NonNullable<
  VariantProps<typeof calendarVariants>["fullscreen"]
>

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

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function isSameDay(a: Date | null | undefined, b: Date | null | undefined) {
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

function buildMonthCells(year: number, month: number) {
  const first = new Date(year, month, 1)
  const startWeekday = first.getDay()
  const total = daysInMonth(year, month)
  const prevTotal = daysInMonth(year, month - 1)
  const list: { date: Date; inView: boolean }[] = []
  for (let i = startWeekday - 1; i >= 0; i--) {
    list.push({
      date: new Date(year, month - 1, prevTotal - i),
      inView: false,
    })
  }
  for (let d = 1; d <= total; d++) {
    list.push({ date: new Date(year, month, d), inView: true })
  }
  while (list.length % 7 !== 0 || list.length < 42) {
    const next = list.length - (startWeekday + total) + 1
    list.push({ date: new Date(year, month + 1, next), inView: false })
  }
  return list
}

export type CalendarCellInfo = {
  type: "date" | "month"
  originNode: React.ReactNode
  today: Date
}

export type CalendarHeaderRenderInfo = {
  value: Date
  type: CalendarMode
  onChange: (date: Date) => void
  onTypeChange: (mode: CalendarMode) => void
}

export interface CalendarProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "onSelect" | "defaultValue"
  > {
  value?: Date
  defaultValue?: Date
  mode?: CalendarMode
  defaultMode?: CalendarMode
  /** Full page calendar vs compact card (Calendar-Card). Default true. */
  fullscreen?: boolean
  onChange?: (date: Date) => void
  onSelect?: (date: Date) => void
  onPanelChange?: (date: Date, mode: CalendarMode) => void
  /** Content under the day number (fullscreen events). */
  dateCellRender?: (date: Date) => React.ReactNode
  /** Replaces the entire date cell. */
  dateFullCellRender?: (date: Date) => React.ReactNode
  monthCellRender?: (date: Date) => React.ReactNode
  monthFullCellRender?: (date: Date) => React.ReactNode
  /** Unified cell render (Ant Design 5 style). */
  cellRender?: (date: Date, info: CalendarCellInfo) => React.ReactNode
  headerRender?: (info: CalendarHeaderRenderInfo) => React.ReactNode
  disabledDate?: (date: Date) => boolean
}

type SelectLikeProps = {
  value: number
  options: { value: number; label: string }[]
  onChange: (value: number) => void
  "aria-label": string
  className?: string
}

function HeaderSelect({
  value,
  options,
  onChange,
  className,
  "aria-label": ariaLabel,
}: SelectLikeProps) {
  return (
    <label
      className={cn(
        "relative inline-flex h-8 items-center gap-1 rounded-[2px] border border-border bg-background px-2 text-sm",
        className
      )}
    >
      <select
        aria-label={ariaLabel}
        className="appearance-none bg-transparent pr-4 outline-none"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <Icon
        name="down"
        size="xs"
        className="pointer-events-none absolute right-2 text-foreground"
      />
    </label>
  )
}

function ModeSwitch({
  mode,
  onChange,
}: {
  mode: CalendarMode
  onChange: (mode: CalendarMode) => void
}) {
  return (
    <div
      role="group"
      aria-label="Calendar mode"
      className="inline-flex h-8 overflow-hidden rounded-[2px] border border-border"
    >
      {(["month", "year"] as const).map((m) => (
        <button
          key={m}
          type="button"
          className={cn(
            "min-w-[66px] px-3 text-sm capitalize transition-colors",
            mode === m
              ? "border border-primary bg-background text-primary"
              : "bg-background text-foreground hover:text-primary"
          )}
          aria-pressed={mode === m}
          onClick={() => onChange(m)}
        >
          {m === "month" ? "Month" : "Year"}
        </button>
      ))}
    </div>
  )
}

function DefaultHeader({
  value,
  mode,
  fullscreen,
  onChange,
  onTypeChange,
}: {
  value: Date
  mode: CalendarMode
  fullscreen: boolean
  onChange: (date: Date) => void
  onTypeChange: (mode: CalendarMode) => void
}) {
  const year = value.getFullYear()
  const month = value.getMonth()
  const yearOptions = React.useMemo(
    () =>
      Array.from({ length: 21 }, (_, i) => year - 10 + i).map((y) => ({
        value: y,
        label: String(y),
      })),
    [year]
  )
  const monthOptions = MONTHS.map((label, i) => ({ value: i, label }))

  if (!fullscreen) {
    return (
      <div className="flex h-10 items-center justify-between border-b border-divider px-2">
        <div className="flex items-center">
          <button
            type="button"
            className="inline-flex size-[22px] items-center justify-center text-muted-foreground hover:text-foreground"
            onClick={() =>
              onChange(
                new Date(year - (mode === "year" ? 1 : 0), month - (mode === "month" ? 1 : 0), 1)
              )
            }
            aria-label={mode === "year" ? "Previous year" : "Previous month"}
          >
            <Icon name="left" size="sm" />
          </button>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium">
          <button
            type="button"
            className="hover:text-primary"
            onClick={() => onTypeChange("year")}
          >
            {year}
          </button>
          {mode === "month" ? (
            <button
              type="button"
              className="hover:text-primary"
              onClick={() => onTypeChange("month")}
            >
              {MONTHS[month]}
            </button>
          ) : null}
        </div>
        <div className="flex items-center">
          <button
            type="button"
            className="inline-flex size-[22px] items-center justify-center text-muted-foreground hover:text-foreground"
            onClick={() =>
              onChange(
                new Date(year + (mode === "year" ? 1 : 0), month + (mode === "month" ? 1 : 0), 1)
              )
            }
            aria-label={mode === "year" ? "Next year" : "Next month"}
          >
            <Icon name="right" size="sm" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-14 items-center justify-end gap-2 px-3">
      <HeaderSelect
        aria-label="Select year"
        value={year}
        options={yearOptions}
        onChange={(y) => onChange(new Date(y, month, 1))}
      />
      {mode === "month" ? (
        <HeaderSelect
          aria-label="Select month"
          value={month}
          options={monthOptions}
          onChange={(m) => onChange(new Date(year, m, 1))}
        />
      ) : null}
      <ModeSwitch mode={mode} onChange={onTypeChange} />
    </div>
  )
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value,
      defaultValue,
      mode: modeProp,
      defaultMode = "month",
      fullscreen = true,
      onChange,
      onSelect,
      onPanelChange,
      dateCellRender,
      dateFullCellRender,
      monthCellRender,
      monthFullCellRender,
      cellRender,
      headerRender,
      disabledDate,
      className,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState<Date>(
      () => defaultValue ?? startOfDay(new Date())
    )
    const [uncontrolledMode, setUncontrolledMode] =
      React.useState<CalendarMode>(defaultMode)

    const current = value ?? uncontrolled
    const mode = modeProp ?? uncontrolledMode
    const today = React.useMemo(() => startOfDay(new Date()), [])

    const setValue = (next: Date) => {
      if (value === undefined) setUncontrolled(next)
      onChange?.(next)
    }

    const setMode = (next: CalendarMode) => {
      if (modeProp === undefined) setUncontrolledMode(next)
    }

    const changePanel = (nextDate: Date, nextMode: CalendarMode = mode) => {
      setValue(nextDate)
      if (nextMode !== mode) setMode(nextMode)
      onPanelChange?.(nextDate, nextMode)
    }

    const selectDate = (date: Date) => {
      if (disabledDate?.(date)) return
      setValue(date)
      onSelect?.(date)
    }

    const year = current.getFullYear()
    const month = current.getMonth()
    const cells = React.useMemo(
      () => buildMonthCells(year, month),
      [year, month]
    )

    const header =
      headerRender?.({
        value: current,
        type: mode,
        onChange: (d) => changePanel(d, mode),
        onTypeChange: (m) => changePanel(current, m),
      }) ?? (
        <DefaultHeader
          value={current}
          mode={mode}
          fullscreen={fullscreen}
          onChange={(d) => changePanel(d, mode)}
          onTypeChange={(m) => changePanel(current, m)}
        />
      )

    return (
      <div
        ref={ref}
        role="application"
        aria-label="Calendar"
        className={cn(calendarVariants({ fullscreen }), className)}
        {...props}
      >
        {header}

        {mode === "month" ? (
          <div className={cn(!fullscreen && "p-2")}>
            <div
              className={cn(
                "grid grid-cols-7 text-center",
                fullscreen
                  ? "border-b border-divider text-[13px] leading-8 text-foreground"
                  : "mb-1 text-xs text-muted-foreground"
              )}
            >
              {WEEKDAYS.map((d) => (
                <div
                  key={d}
                  className={cn(fullscreen ? "h-8 leading-8" : "h-6 leading-6")}
                >
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {cells.map(({ date, inView }) => {
                const selected = isSameDay(date, current)
                const isToday = isSameDay(date, today)
                const disabled = disabledDate?.(date) ?? false

                const valueNode = (
                  <span
                    className={dateValueVariants({
                      fullscreen,
                      inView,
                      selected,
                      today: isToday,
                    })}
                  >
                    {date.getDate()}
                  </span>
                )

                const events = dateCellRender?.(date)

                const originNode = (
                  <button
                    type="button"
                    disabled={disabled}
                    aria-current={isToday ? "date" : undefined}
                    aria-selected={selected}
                    aria-disabled={disabled || undefined}
                    className={cn(
                      dateCellVariants({
                        fullscreen,
                        inView,
                        selected,
                        today: isToday,
                        disabled,
                      }),
                      "w-full"
                    )}
                    onClick={() => selectDate(date)}
                  >
                    {valueNode}
                    {fullscreen && events ? (
                      <div className="mt-0.5 flex min-h-0 flex-1 flex-col gap-0.5 overflow-hidden text-left text-sm leading-[22px] text-foreground">
                        {events}
                      </div>
                    ) : null}
                  </button>
                )

                const rendered = dateFullCellRender
                  ? dateFullCellRender(date)
                  : cellRender
                    ? cellRender(date, {
                        type: "date",
                        originNode,
                        today,
                      })
                    : originNode

                return (
                  <div key={date.toISOString()} className="min-w-0">
                    {rendered}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "grid",
              fullscreen ? "grid-cols-3" : "grid-cols-3 gap-1 p-3"
            )}
          >
            {MONTHS.map((label, i) => {
              const date = new Date(year, i, 1)
              const selected = isSameMonth(date, current)
              const isToday = isSameMonth(date, today)
              const disabled = disabledDate?.(date) ?? false
              const extra = monthCellRender?.(date)

              const originNode = (
                <button
                  type="button"
                  disabled={disabled}
                  aria-selected={selected}
                  aria-disabled={disabled || undefined}
                  className={cn(
                    monthCellVariants({
                      fullscreen,
                      selected,
                      today: isToday,
                      disabled,
                    }),
                    "w-full"
                  )}
                  onClick={() => {
                    if (disabled) return
                    setValue(date)
                    onSelect?.(date)
                    setMode("month")
                    onPanelChange?.(date, "month")
                  }}
                >
                  <span
                    className={monthValueVariants({
                      fullscreen,
                      selected,
                      today: isToday,
                    })}
                  >
                    {label}
                  </span>
                  {fullscreen && extra ? (
                    <div className="mt-0.5 text-sm leading-[22px] text-foreground">
                      {extra}
                    </div>
                  ) : null}
                </button>
              )

              const rendered = monthFullCellRender
                ? monthFullCellRender(date)
                : cellRender
                  ? cellRender(date, {
                      type: "month",
                      originNode,
                      today,
                    })
                  : originNode

              return (
                <div key={label} className="min-w-0">
                  {rendered}
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }
)
Calendar.displayName = "Calendar"

export {
  Calendar,
  calendarVariants,
  dateCellVariants,
  dateValueVariants,
  monthCellVariants,
}

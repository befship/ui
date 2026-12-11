import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Slider — Ant Design Open Source kit (Figma page Slider).
 * API shape: Ant Design Slider. Visual from Slider / Handle / Slider-Mark.
 *
 * Figma axes → props:
 *   Range → range | Icon → startIcon / endIcon | Marks → marks
 *   Handle State → CSS hover/focus | Mark Active/Danger/Dot → marks rendering
 */

const sliderRootVariants = cva(
  "relative flex touch-none select-none items-center",
  {
    variants: {
      vertical: {
        true: "h-full min-h-[200px] w-4 flex-col",
        false: "h-8 w-full",
      },
      disabled: {
        true: "cursor-not-allowed opacity-60",
        false: "cursor-pointer",
      },
    },
    defaultVariants: { vertical: false, disabled: false },
  }
)

export type SliderValue = number | [number, number]

export type SliderMark =
  | React.ReactNode
  | {
      label?: React.ReactNode
      style?: React.CSSProperties
      /** Figma Slider-Mark Danger */
      danger?: boolean
    }

export interface SliderProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    | "value"
    | "defaultValue"
    | "onChange"
    | "onValueChange"
    | "onValueCommit"
    | "orientation"
    | "dir"
    | "step"
  > {
  min?: number
  max?: number
  step?: number | null
  value?: SliderValue
  defaultValue?: SliderValue
  onChange?: (value: SliderValue) => void
  onAfterChange?: (value: SliderValue) => void
  /** Figma Range — dual thumb */
  range?: boolean
  disabled?: boolean
  /** Graduated marks; keys are positions on the rail */
  marks?: Record<number, SliderMark>
  tipFormatter?: ((value?: number) => React.ReactNode) | null
  tooltipVisible?: boolean
  vertical?: boolean
  /** When false, track does not fill between thumbs / to value (Usage included) */
  included?: boolean
  reverse?: boolean
  /** Figma Icon — optional start / end icons */
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  className?: string
}

function toArray(
  value: SliderValue | undefined,
  range: boolean,
  min: number
): number[] {
  if (value == null) return range ? [min, min] : [min]
  if (Array.isArray(value)) return [value[0], value[1]]
  return [value]
}

function fromArray(values: number[], range: boolean): SliderValue {
  return range ? ([values[0], values[1]] as [number, number]) : values[0]
}

function resolveMark(mark: SliderMark): {
  label: React.ReactNode
  style?: React.CSSProperties
  danger?: boolean
} {
  if (
    mark != null &&
    typeof mark === "object" &&
    !React.isValidElement(mark) &&
    ("label" in mark || "danger" in mark || "style" in mark)
  ) {
    const obj = mark as {
      label?: React.ReactNode
      style?: React.CSSProperties
      danger?: boolean
    }
    return {
      label: obj.label,
      style: obj.style,
      danger: obj.danger,
    }
  }
  return { label: mark as React.ReactNode }
}

function snapToMarks(values: number[], markKeys: number[]): number[] {
  if (!markKeys.length) return values
  return values.map((v) => {
    let best = markKeys[0]
    let bestDist = Math.abs(v - best)
    for (const m of markKeys) {
      const d = Math.abs(v - m)
      if (d < bestDist) {
        best = m
        bestDist = d
      }
    }
    return best
  })
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(
  (
    {
      min = 0,
      max = 100,
      step = 1,
      value,
      defaultValue,
      onChange,
      onAfterChange,
      range = false,
      disabled = false,
      marks,
      tipFormatter,
      tooltipVisible,
      vertical = false,
      included = true,
      reverse = false,
      startIcon,
      endIcon,
      className,
      ...props
    },
    ref
  ) => {
    const defaultArr = React.useMemo(() => {
      if (defaultValue != null) return toArray(defaultValue, range, min)
      return range ? [min, min] : [min]
    }, [defaultValue, range, min])

    const [uncontrolled, setUncontrolled] = React.useState<number[]>(defaultArr)
    const [dragging, setDragging] = React.useState(false)
    const [hoveredThumb, setHoveredThumb] = React.useState<number | null>(null)

    const current = value != null ? toArray(value, range, min) : uncontrolled

    const markKeys = React.useMemo(() => {
      if (!marks) return [] as number[]
      return Object.keys(marks)
        .map(Number)
        .filter((n) => Number.isFinite(n))
        .sort((a, b) => a - b)
    }, [marks])

    // step=null → only marks (Usage); use fine step then snap
    const resolvedStep = step === null ? (markKeys.length ? 1 : 1) : step

    const percent = (n: number) => {
      const span = max - min || 1
      const p = ((n - min) / span) * 100
      return reverse ? 100 - p : p
    }

    const low = Math.min(...current)
    const high = Math.max(...current)

    const showTip = (index: number) => {
      if (tipFormatter === null) return false
      if (tooltipVisible === true) return true
      if (tooltipVisible === false) return false
      return dragging || hoveredThumb === index
    }

    const tipContent = (v: number) => {
      if (tipFormatter === null) return null
      if (tipFormatter) return tipFormatter(v)
      return String(v)
    }

    const commitChange = (next: number[]) => {
      const snapped =
        step === null && markKeys.length ? snapToMarks(next, markKeys) : next
      if (value === undefined) setUncontrolled(snapped)
      onChange?.(fromArray(snapped, range))
    }

    const orientation = vertical ? "vertical" : "horizontal"

    const control = (
      <SliderPrimitive.Root
        ref={ref}
        min={min}
        max={max}
        step={resolvedStep}
        minStepsBetweenThumbs={0}
        orientation={orientation}
        inverted={vertical ? !reverse : reverse}
        disabled={disabled}
        value={current}
        onValueChange={(next) => {
          setDragging(true)
          commitChange(next)
        }}
        onValueCommit={(next) => {
          setDragging(false)
          const snapped =
            step === null && markKeys.length
              ? snapToMarks(next, markKeys)
              : next
          onAfterChange?.(fromArray(snapped, range))
        }}
        className={cn(
          sliderRootVariants({ vertical, disabled }),
          marks && !vertical && "mb-6",
          !startIcon && !endIcon && className
        )}
        {...props}
      >
        <SliderPrimitive.Track
          className={cn(
            "relative grow overflow-hidden rounded-full bg-[#f5f5f5]",
            vertical ? "h-full w-1" : "h-1 w-full"
          )}
        >
          <SliderPrimitive.Range
            className={cn(
              "absolute rounded-full bg-primary",
              !included && "opacity-0"
            )}
          />
        </SliderPrimitive.Track>

        {markKeys.map((key) => {
          const active =
            included && (range ? key >= low && key <= high : key <= current[0])
          const pos = percent(key)
          return (
            <span
              key={`dot-${key}`}
              aria-hidden
              className={cn(
                "pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f5f5f5] bg-background",
                active && "border-primary",
                vertical ? "left-1/2" : "top-1/2"
              )}
              style={
                vertical
                  ? { bottom: `${pos}%`, top: "auto" }
                  : { left: `${pos}%` }
              }
            />
          )
        })}

        {current.map((v, i) => (
          <SliderPrimitive.Thumb
            key={i}
            className={cn(
              "relative block size-[14px] rounded-full border-2 border-[#91d5ff] bg-white",
              "shadow-none transition-shadow outline-none",
              "hover:border-primary hover:shadow-[0_0_0_5px_rgba(24,144,255,0.12)]",
              "focus-visible:border-primary focus-visible:shadow-[0_0_0_5px_rgba(24,144,255,0.2)]",
              "disabled:pointer-events-none"
            )}
            onMouseEnter={() => setHoveredThumb(i)}
            onMouseLeave={() => setHoveredThumb(null)}
            onFocus={() => setHoveredThumb(i)}
            onBlur={() => setHoveredThumb(null)}
          >
            {showTip(i) ? (
              <span
                className={cn(
                  "pointer-events-none absolute z-10 whitespace-nowrap",
                  "rounded-[2px] bg-[rgba(0,0,0,0.75)] px-2 py-0.5 text-xs text-white",
                  vertical
                    ? "right-full bottom-1/2 mr-2 translate-y-1/2"
                    : "bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2"
                )}
              >
                {tipContent(v)}
                <span
                  className={cn(
                    "absolute size-0 border-4 border-transparent",
                    vertical
                      ? "top-1/2 left-full -translate-y-1/2 border-l-[rgba(0,0,0,0.75)]"
                      : "top-full left-1/2 -translate-x-1/2 border-t-[rgba(0,0,0,0.75)]"
                  )}
                />
              </span>
            ) : null}
          </SliderPrimitive.Thumb>
        ))}

        {marks
          ? markKeys.map((key) => {
              const { label, style, danger } = resolveMark(marks[key])
              if (label == null || label === false) return null
              const active =
                included &&
                (range ? key >= low && key <= high : key <= current[0])
              const pos = percent(key)
              return (
                <span
                  key={`label-${key}`}
                  className={cn(
                    "pointer-events-none absolute text-sm leading-[22px]",
                    vertical
                      ? "left-[calc(100%+12px)] -translate-y-1/2"
                      : "top-[calc(100%+4px)] -translate-x-1/2",
                    danger
                      ? "text-destructive"
                      : active
                        ? "text-foreground/85"
                        : "text-foreground/45"
                  )}
                  style={{
                    ...(vertical
                      ? { bottom: `${pos}%`, top: "auto" }
                      : { left: `${pos}%` }),
                    ...style,
                  }}
                >
                  {label}
                </span>
              )
            })
          : null}
      </SliderPrimitive.Root>
    )

    if (startIcon || endIcon) {
      return (
        <div
          className={cn(
            "flex w-full items-center gap-3",
            vertical && "h-full flex-col",
            className
          )}
        >
          {startIcon ? (
            <span className="inline-flex shrink-0 text-muted-foreground [&_svg]:size-4">
              {startIcon}
            </span>
          ) : null}
          <div className={cn("min-w-0 flex-1", vertical && "h-full")}>
            {control}
          </div>
          {endIcon ? (
            <span className="inline-flex shrink-0 text-muted-foreground [&_svg]:size-4">
              {endIcon}
            </span>
          ) : null}
        </div>
      )
    }

    return control
  }
)
Slider.displayName = "Slider"

export { Slider, sliderRootVariants }

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * InputNumber — Ant Design Open Source kit (Figma page InputNumber).
 * API shape: Ant Design InputNumber. Visual from Input-Number COMPONENT_SET.
 *
 * Figma axes → props:
 *   Size → size | Disabled → disabled | Active → CSS focus
 *   Filled → value | <Addon / Addon> → addonBefore / addonAfter
 */

// Disabled look is applied from the `disabled` prop — not has-[:disabled],
// because stepper buttons disable at min/max and must not gray out the field.
const inputNumberVariants = cva(
  [
    "inline-flex w-full min-w-0 items-stretch overflow-hidden rounded-[6px] border border-border bg-background",
    "transition-colors",
    "hover:border-primary-hover",
    "focus-within:border-primary focus-within:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-6 rounded-[4px]",
        default: "h-8",
        lg: "h-10 rounded-[8px]",
      },
    },
    defaultVariants: { size: "default" },
  }
)

export type InputNumberSize = NonNullable<
  VariantProps<typeof inputNumberVariants>["size"]
>

export interface InputNumberProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "value" | "defaultValue" | "onChange" | "prefix"
  > {
  size?: InputNumberSize
  value?: number | null
  defaultValue?: number | null
  min?: number
  max?: number
  step?: number | string
  precision?: number
  controls?: boolean
  disabled?: boolean
  readOnly?: boolean
  addonBefore?: React.ReactNode
  addonAfter?: React.ReactNode
  formatter?: (
    value: number | string | undefined,
    info: { userTyping: boolean; input: string }
  ) => string
  parser?: (displayValue: string | undefined) => number
  onChange?: (value: number | null) => void
  onStep?: (
    value: number,
    info: { offset: number; type: "up" | "down" }
  ) => void
  stringMode?: boolean
}

function toNumber(raw: string, parser?: InputNumberProps["parser"]): number | null {
  if (raw === "" || raw === "-" || raw === ".") return null
  if (parser) {
    const n = parser(raw)
    return Number.isFinite(n) ? n : null
  }
  const n = Number(raw)
  return Number.isFinite(n) ? n : null
}

/** Form.Item may pass "" / string for empty or typed values — normalize before math. */
function normalizeValue(v: unknown): number | null {
  if (v == null || v === "") return null
  if (typeof v === "number") return Number.isFinite(v) ? v : null
  if (typeof v === "string") {
    const n = Number(v)
    return Number.isFinite(n) ? n : null
  }
  return null
}

function clamp(n: number, min?: number, max?: number) {
  let next = n
  if (min != null && next < min) next = min
  if (max != null && next > max) next = max
  return next
}

function applyPrecision(n: number, precision?: number, step?: number | string) {
  if (!Number.isFinite(n)) return n
  if (precision != null) return Number(n.toFixed(precision))
  if (typeof step === "number") {
    const decimals = String(step).includes(".")
      ? String(step).split(".")[1].length
      : 0
    return Number(n.toFixed(decimals))
  }
  return n
}

function getStep(step: number | string | undefined): number {
  if (step == null) return 1
  const n = typeof step === "number" ? step : Number(step)
  return Number.isFinite(n) && n !== 0 ? n : 1
}

const Addon = ({
  children,
  position,
}: {
  children: React.ReactNode
  position: "before" | "after"
}) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center border border-border bg-accent px-3 text-sm text-foreground",
      position === "before" && "rounded-l-[6px] border-r-0",
      position === "after" && "rounded-r-[6px] border-l-0"
    )}
  >
    {children}
  </span>
)

const InputNumber = React.forwardRef<HTMLInputElement, InputNumberProps>(
  (
    {
      className,
      size = "default",
      value,
      defaultValue,
      min,
      max,
      step = 1,
      precision,
      controls = true,
      disabled,
      readOnly,
      addonBefore,
      addonAfter,
      formatter,
      parser,
      onChange,
      onStep,
      onBlur,
      onFocus,
      stringMode: _stringMode,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined
    const [inner, setInner] = React.useState<number | null>(
      normalizeValue(defaultValue)
    )
    const [input, setInput] = React.useState("")
    const [focused, setFocused] = React.useState(false)
    const current = isControlled ? normalizeValue(value) : inner

    const display = React.useMemo(() => {
      if (focused) return input
      if (current == null) return ""
      if (formatter) {
        return formatter(current, { userTyping: false, input: String(current) })
      }
      return String(applyPrecision(current, precision, step))
    }, [focused, input, current, formatter, precision, step])

    React.useEffect(() => {
      if (!focused) {
        setInput(current == null ? "" : String(current))
      }
    }, [current, focused])

    const commit = (next: number | null) => {
      let resolved = next
      if (resolved != null) {
        resolved = applyPrecision(clamp(resolved, min, max), precision, step)
      }
      if (!isControlled) setInner(resolved)
      onChange?.(resolved)
      return resolved
    }

    const stepBy = (type: "up" | "down") => {
      if (disabled || readOnly) return
      const offset = getStep(step) * (type === "up" ? 1 : -1)
      const base = current ?? (type === "up" ? (min ?? 0) : (max ?? 0))
      const next = commit(base + offset)
      if (next != null) onStep?.(next, { offset: Math.abs(offset), type })
    }

    const core = (
      <span
        className={cn(
          inputNumberVariants({ size }),
          disabled && "pointer-events-none border-border bg-muted hover:border-border",
          addonBefore && "rounded-l-none",
          addonAfter && "rounded-r-none",
          !addonBefore && !addonAfter && className
        )}
      >
        <input
          ref={ref}
          role="spinbutton"
          inputMode="decimal"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current ?? undefined}
          disabled={disabled}
          readOnly={readOnly}
          value={display}
          className={cn(
            "min-w-0 flex-1 border-0 bg-transparent px-3 outline-none",
            "text-sm leading-[22px] text-foreground placeholder:text-muted-foreground",
            "disabled:cursor-not-allowed disabled:text-muted-foreground",
            size === "lg" && "text-base leading-6",
            size === "sm" && "px-2"
          )}
          onFocus={(e) => {
            setFocused(true)
            setInput(current == null ? "" : String(current))
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            const n = toNumber(input, parser)
            commit(n)
            onBlur?.(e)
          }}
          onChange={(e) => {
            const raw = e.target.value
            setInput(raw)
            if (!focused) setFocused(true)
            const n = toNumber(raw, parser)
            if (n != null || raw === "") {
              if (!isControlled) setInner(n)
              onChange?.(n)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault()
              stepBy("up")
            } else if (e.key === "ArrowDown") {
              e.preventDefault()
              stepBy("down")
            }
            props.onKeyDown?.(e)
          }}
          {...props}
        />
        {controls ? (
          <span className="flex w-[22px] shrink-0 flex-col border-l border-border">
            <button
              type="button"
              tabIndex={-1}
              aria-label="Increase"
              disabled={disabled || readOnly || (max != null && (current ?? -Infinity) >= max)}
              className="flex flex-1 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => stepBy("up")}
            >
              <Icon name="up" size="xs" />
            </button>
            <button
              type="button"
              tabIndex={-1}
              aria-label="Decrease"
              disabled={disabled || readOnly || (min != null && (current ?? Infinity) <= min)}
              className="flex flex-1 items-center justify-center border-t border-border text-muted-foreground hover:text-foreground disabled:opacity-40"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => stepBy("down")}
            >
              <Icon name="down" size="xs" />
            </button>
          </span>
        ) : null}
      </span>
    )

    if (!addonBefore && !addonAfter) return core

    return (
      <span className={cn("inline-flex w-full min-w-0 items-stretch", className)}>
        {addonBefore ? <Addon position="before">{addonBefore}</Addon> : null}
        {core}
        {addonAfter ? <Addon position="after">{addonAfter}</Addon> : null}
      </span>
    )
  }
)
InputNumber.displayName = "InputNumber"

export { InputNumber, inputNumberVariants }

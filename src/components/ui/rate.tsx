import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Rate — Ant Design Open Source kit (Figma page Rate).
 * API shape: Ant Design Rate. Visual from COMPONENT_SET Rate + Rate-Star.
 *
 * Figma axes → props:
 *   Items triple|quadruple|quintuple → count 3|4|5
 *   Rating 0–5 (0.5 steps) → value / allowHalf
 *   Custom Icon → character
 *   Star Integrity zero|half|full — derived from value
 *   Hovered → CSS / hover preview (not a prop)
 */

const rateStarVariants = cva(
  "relative mr-2 inline-block text-[20px] leading-none last:mr-0 transition-transform",
  {
    variants: {
      interactive: {
        true: "cursor-pointer hover:scale-110",
        false: "cursor-default",
      },
    },
    defaultVariants: { interactive: true },
  }
)

export type RateCount = 3 | 4 | 5

export interface RateProps
  extends Omit<
    React.HTMLAttributes<HTMLUListElement>,
    "onChange" | "defaultValue"
  > {
  /** Figma Items — triple|quadruple|quintuple */
  count?: RateCount
  value?: number
  defaultValue?: number
  /** Enable half-star selection (Figma 0.5 steps) */
  allowHalf?: boolean
  /** Allow clearing by clicking the current value again */
  allowClear?: boolean
  disabled?: boolean
  /** Read only — no pointer interaction (Usage: Read only) */
  readOnly?: boolean
  /** Figma Custom Icon — character node or render fn */
  character?:
    | React.ReactNode
    | ((props: { index: number }) => React.ReactNode)
  tooltips?: React.ReactNode[]
  onChange?: (value: number) => void
  onHoverChange?: (value?: number) => void
}

function clampRate(value: number, count: number) {
  if (Number.isNaN(value)) return 0
  return Math.max(0, Math.min(count, value))
}

function DefaultStar() {
  return <Icon name="star" theme="filled" className="size-[1em]" />
}

const Rate = React.forwardRef<HTMLUListElement, RateProps>(
  (
    {
      className,
      count = 5,
      value,
      defaultValue = 0,
      allowHalf = false,
      allowClear = true,
      disabled = false,
      readOnly = false,
      character,
      tooltips,
      onChange,
      onHoverChange,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(
      clampRate(defaultValue, count)
    )
    const [hoverValue, setHoverValue] = React.useState<number | undefined>()
    const isInteractive = !disabled && !readOnly
    const current = clampRate(
      value !== undefined ? value : uncontrolled,
      count
    )
    const display = hoverValue !== undefined ? hoverValue : current

    const renderCharacter = (index: number) => {
      if (typeof character === "function") return character({ index })
      if (character != null) return character
      return <DefaultStar />
    }

    const commit = (next: number) => {
      let resolved = clampRate(next, count)
      if (allowClear && resolved === current) resolved = 0
      if (value === undefined) setUncontrolled(resolved)
      onChange?.(resolved)
    }

    const preview = (next: number) => {
      setHoverValue(next)
      onHoverChange?.(next)
    }

    const clearPreview = () => {
      setHoverValue(undefined)
      onHoverChange?.(undefined)
    }

    return (
      <ul
        ref={ref}
        role="radiogroup"
        aria-label={props["aria-label"] ?? "Rate"}
        aria-disabled={disabled || undefined}
        className={cn(
          "m-0 inline-flex list-none items-center p-0",
          disabled && "opacity-60",
          className
        )}
        onMouseLeave={isInteractive ? clearPreview : undefined}
        {...props}
      >
        {Array.from({ length: count }, (_, index) => {
          const fullValue = index + 1
          const halfValue = index + 0.5
          const isFull = display >= fullValue
          const isHalf = allowHalf && !isFull && display >= halfValue
          const tooltip = tooltips?.[index]
          const title =
            typeof tooltip === "string" || typeof tooltip === "number"
              ? String(tooltip)
              : undefined

          return (
            <li
              key={index}
              className={cn(rateStarVariants({ interactive: isInteractive }))}
              title={title}
            >
              {allowHalf ? (
                <>
                  {/* Half hit area / fill overlay */}
                  <div
                    role="radio"
                    aria-checked={display === halfValue}
                    aria-label={`${halfValue} star`}
                    tabIndex={isInteractive ? 0 : -1}
                    className={cn(
                      "absolute inset-y-0 left-0 z-[1] w-1/2 overflow-hidden outline-none",
                      isHalf ? "text-[#fadb14]" : "text-transparent"
                    )}
                    onMouseMove={
                      isInteractive ? () => preview(halfValue) : undefined
                    }
                    onClick={
                      isInteractive ? () => commit(halfValue) : undefined
                    }
                    onKeyDown={
                      isInteractive
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault()
                              commit(halfValue)
                            }
                          }
                        : undefined
                    }
                  >
                    <span className="inline-block w-[200%]">
                      {renderCharacter(index)}
                    </span>
                  </div>
                  {/* Full star base */}
                  <div
                    role="radio"
                    aria-checked={display === fullValue}
                    aria-label={`${fullValue} stars`}
                    tabIndex={isInteractive ? 0 : -1}
                    className={cn(
                      "inline-block outline-none",
                      isFull ? "text-[#fadb14]" : "text-[#f0f0f0]"
                    )}
                    onMouseMove={
                      isInteractive ? () => preview(fullValue) : undefined
                    }
                    onClick={
                      isInteractive ? () => commit(fullValue) : undefined
                    }
                    onKeyDown={
                      isInteractive
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault()
                              commit(fullValue)
                            }
                          }
                        : undefined
                    }
                  >
                    {renderCharacter(index)}
                  </div>
                </>
              ) : (
                <div
                  role="radio"
                  aria-checked={display === fullValue}
                  aria-label={`${fullValue} stars`}
                  tabIndex={isInteractive ? 0 : -1}
                  className={cn(
                    "inline-block outline-none",
                    isFull ? "text-[#fadb14]" : "text-[#f0f0f0]"
                  )}
                  onMouseMove={
                    isInteractive ? () => preview(fullValue) : undefined
                  }
                  onClick={
                    isInteractive ? () => commit(fullValue) : undefined
                  }
                  onKeyDown={
                    isInteractive
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            commit(fullValue)
                          }
                        }
                      : undefined
                  }
                >
                  {renderCharacter(index)}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    )
  }
)
Rate.displayName = "Rate"

export { Rate, rateStarVariants }

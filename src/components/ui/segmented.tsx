import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Segmented — Ant Design Open Source kit (Figma page Segmented).
 * API shape: Ant Design Segmented. Visual from COMPONENT_SETs
 * Segmented-Item + Segmented-Group.
 *
 * Figma axes → props:
 *   Size medium|small|large → size middle|small|large
 *   Selected → value / onChange
 *   Disabled → disabled (group or option)
 *   Icon → option.icon
 */

const segmentedGroupVariants = cva(
  [
    "inline-flex w-fit max-w-full items-stretch rounded-[6px] bg-black/[0.06] p-0.5",
    "align-middle",
  ].join(" "),
  {
    variants: {
      block: {
        true: "flex w-full",
        false: "",
      },
      size: {
        /** Figma small: track ~26, items h~22 */
        small: "min-h-6 rounded-[4px]",
        /** Figma medium: track ~32, items h~28 */
        middle: "min-h-8",
        /** Figma large: track ~40, items h~36 */
        large: "min-h-10 rounded-[8px]",
      },
    },
    defaultVariants: {
      block: false,
      size: "middle",
    },
  }
)

const segmentedItemVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5",
    "rounded-[4px] border-0 bg-transparent font-normal text-[14px] leading-[22px]",
    "text-black/65 transition-colors outline-none select-none",
    "hover:text-black/[0.88]",
    "focus-visible:ring-2 focus-visible:ring-primary/40",
    "disabled:cursor-not-allowed disabled:text-black/25 disabled:hover:text-black/25",
    "data-[selected=true]:bg-white data-[selected=true]:text-[#262626]",
    "data-[selected=true]:shadow-[0_2px_8px_0_rgba(0,0,0,0.05)]",
    "data-[selected=true]:disabled:text-black/25",
  ].join(" "),
  {
    variants: {
      size: {
        small: "h-5 rounded-[2px] px-[7px]",
        middle: "h-7 rounded-[4px] px-[11px] py-[3px]",
        large: "h-9 rounded-[6px] px-[11px] py-[7px]",
      },
      block: {
        true: "flex-1",
        false: "",
      },
    },
    defaultVariants: {
      size: "middle",
      block: false,
    },
  }
)

export type SegmentedValue = string | number

export type SegmentedOption = {
  label?: React.ReactNode
  value: SegmentedValue
  icon?: React.ReactNode
  disabled?: boolean
  className?: string
}

export type SegmentedOptions = Array<SegmentedValue | SegmentedOption>

function normalizeOptions(options: SegmentedOptions): SegmentedOption[] {
  return options.map((opt) => {
    if (opt !== null && typeof opt === "object" && "value" in opt) {
      return {
        ...opt,
        label: opt.label ?? opt.value,
      }
    }
    return { label: opt, value: opt }
  })
}

export interface SegmentedProps
  extends Omit<
      React.HTMLAttributes<HTMLDivElement>,
      "onChange" | "defaultValue"
    >,
    VariantProps<typeof segmentedGroupVariants> {
  options: SegmentedOptions
  value?: SegmentedValue
  defaultValue?: SegmentedValue
  disabled?: boolean
  onChange?: (value: SegmentedValue) => void
}

const Segmented = React.forwardRef<HTMLDivElement, SegmentedProps>(
  (
    {
      className,
      options,
      value,
      defaultValue,
      size = "middle",
      block = false,
      disabled = false,
      onChange,
      ...props
    },
    ref
  ) => {
    const items = React.useMemo(() => normalizeOptions(options), [options])
    const firstEnabled = items.find((o) => !o.disabled)?.value
    const [uncontrolled, setUncontrolled] = React.useState<
      SegmentedValue | undefined
    >(defaultValue ?? firstEnabled)
    const selected = value !== undefined ? value : uncontrolled
    const resolvedSize = size ?? "middle"

    const select = (next: SegmentedValue) => {
      if (value === undefined) setUncontrolled(next)
      onChange?.(next)
    }

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-disabled={disabled || undefined}
        className={cn(
          segmentedGroupVariants({ size: resolvedSize, block }),
          disabled && "opacity-60",
          className
        )}
        {...props}
      >
        {items.map((item) => {
          const isSelected = selected === item.value
          const isDisabled = disabled || !!item.disabled
          return (
            <button
              key={String(item.value)}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isDisabled}
              data-selected={isSelected ? "true" : undefined}
              className={cn(
                segmentedItemVariants({
                  size: resolvedSize,
                  block: !!block,
                }),
                item.className
              )}
              onClick={() => {
                if (isDisabled || isSelected) return
                select(item.value)
              }}
            >
              {item.icon != null ? (
                <span className="inline-flex size-[14px] shrink-0 items-center justify-center [&_svg]:size-[14px]">
                  {item.icon}
                </span>
              ) : null}
              {item.label != null && item.label !== false ? (
                <span className="truncate">{item.label}</span>
              ) : null}
            </button>
          )
        })}
      </div>
    )
  }
)
Segmented.displayName = "Segmented"

export { Segmented, segmentedGroupVariants, segmentedItemVariants }

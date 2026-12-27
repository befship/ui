import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Switch — Ant Design Open Source kit (Figma page Switch).
 * API shape: Ant Design Switch. Visual from COMPONENT_SET Switch.
 *
 * Figma axes → props:
 *   Size small|medium → size sm|default
 *   Checked → checked | Text → checkedChildren / unCheckedChildren
 *   Icon → pass Icon as checkedChildren / unCheckedChildren
 *   Loading → loading | Disabled → disabled
 *   Animation pressing|focusing → CSS :active / :focus-visible
 */

const switchTrackVariants = cva(
  [
    "group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-[16px]",
    "border-0 align-middle text-primary-foreground transition-colors outline-none",
    "focus-visible:ring-2 focus-visible:ring-primary/40",
    "disabled:cursor-not-allowed disabled:opacity-40",
    "data-[loading=true]:cursor-default data-[loading=true]:opacity-40",
  ].join(" "),
  {
    variants: {
      size: {
        /** Figma small: 28×16 */
        sm: "h-4 min-w-7",
        /** Figma medium: 44×22 */
        default: "h-[22px] min-w-11",
      },
      checked: {
        true: "bg-primary hover:bg-primary-hover",
        false: "bg-black/25 hover:bg-black/45",
      },
    },
    defaultVariants: {
      size: "default",
      checked: false,
    },
  }
)

const switchThumbVariants = cva(
  [
    "pointer-events-none absolute top-0.5 left-0.5 flex items-center justify-center",
    "rounded-full bg-white shadow-[0_2px_4px_0_rgba(0,35,11,0.2)]",
    "transition-[left,width] duration-200",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "size-3",
        default: "size-[18px]",
      },
      checked: {
        true: "",
        false: "left-0.5",
      },
      loading: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { size: "default", checked: true, class: "left-[calc(100%-20px)]" },
      { size: "sm", checked: true, class: "left-[calc(100%-14px)]" },
      {
        size: "default",
        checked: false,
        loading: false,
        class: "group-active/switch:w-6",
      },
      {
        size: "default",
        checked: true,
        loading: false,
        class:
          "group-active/switch:w-6 group-active/switch:left-[calc(100%-26px)]",
      },
      {
        size: "sm",
        checked: false,
        loading: false,
        class: "group-active/switch:w-4",
      },
      {
        size: "sm",
        checked: true,
        loading: false,
        class:
          "group-active/switch:w-4 group-active/switch:left-[calc(100%-18px)]",
      },
    ],
    defaultVariants: {
      size: "default",
      checked: false,
      loading: false,
    },
  }
)

export interface SwitchProps
  extends Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      "onChange" | "value" | "size"
    >,
    VariantProps<typeof switchTrackVariants> {
  checked?: boolean
  defaultChecked?: boolean
  /** Figma Loading */
  loading?: boolean
  /** Figma Text / Icon — content when checked */
  checkedChildren?: React.ReactNode
  /** Figma Text / Icon — content when unchecked */
  unCheckedChildren?: React.ReactNode
  onChange?: (
    checked: boolean,
    event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>
  ) => void
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      size = "default",
      checked,
      defaultChecked = false,
      disabled,
      loading = false,
      checkedChildren,
      unCheckedChildren,
      onChange,
      onClick,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(!!defaultChecked)
    const isChecked = checked !== undefined ? checked : uncontrolled
    const isDisabled = !!disabled || loading
    const resolvedSize = size ?? "default"
    const isSm = resolvedSize === "sm"

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (event.defaultPrevented || isDisabled) return
      const next = !isChecked
      if (checked === undefined) setUncontrolled(next)
      onChange?.(next, event)
    }

    const inner = isChecked ? checkedChildren : unCheckedChildren
    const hasInner = inner != null && inner !== false && inner !== ""

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-busy={loading || undefined}
        disabled={isDisabled}
        data-loading={loading ? "true" : undefined}
        data-state={isChecked ? "checked" : "unchecked"}
        className={cn(
          switchTrackVariants({ size: resolvedSize, checked: isChecked }),
          hasInner &&
            (isChecked
              ? isSm
                ? "pl-1 pr-[14px]"
                : "pl-1.5 pr-5"
              : isSm
                ? "pl-[14px] pr-1"
                : "pl-5 pr-1.5"),
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {hasInner ? (
          <span
            className={cn(
              "pointer-events-none flex items-center justify-center select-none",
              isSm ? "text-[10px] leading-4" : "text-[12px] leading-5"
            )}
            aria-hidden
          >
            {inner}
          </span>
        ) : null}
        <span
          className={cn(
            switchThumbVariants({
              size: resolvedSize,
              checked: isChecked,
              loading,
            })
          )}
          aria-hidden
        >
          {loading ? (
            <Icon
              name="loading"
              spin
              className={cn(
                "text-[#bfbfbf]",
                isSm ? "size-2.5" : "size-3.5"
              )}
            />
          ) : null}
        </span>
      </button>
    )
  }
)
Switch.displayName = "Switch"

export { Switch, switchTrackVariants, switchThumbVariants }

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Checkbox — Ant Design Open Source kit (Figma page Checkbox).
 * API shape: Ant Design Checkbox + Group. Visual from Checkbox / Checkbox-Input.
 *
 * Figma axes → props:
 *   Checked → checked | Indeterminate → indeterminate
 *   Disable/Disabled → disabled | Hovering → CSS :hover
 *   Label → children | Checkbox-Group Layout → direction
 */

const checkboxControlVariants = cva(
  [
    "relative inline-flex size-4 shrink-0 items-center justify-center rounded-[2px] border",
    "transition-colors",
    "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40",
  ].join(" "),
  {
    variants: {
      checked: {
        true: "border-primary bg-primary text-primary-foreground",
        false: "border-border bg-background hover:border-primary",
      },
      indeterminate: {
        true: "border-primary bg-background text-primary",
        false: "",
      },
      disabled: {
        true: "pointer-events-none border-border bg-muted text-muted-foreground",
        false: "",
      },
    },
    compoundVariants: [
      {
        checked: true,
        disabled: true,
        class: "border-border bg-muted text-muted-foreground",
      },
      {
        indeterminate: true,
        disabled: true,
        class: "border-border bg-muted text-muted-foreground",
      },
      {
        indeterminate: true,
        checked: false,
        disabled: false,
        class: "border-primary bg-background",
      },
    ],
    defaultVariants: {
      checked: false,
      indeterminate: false,
      disabled: false,
    },
  }
)

export interface CheckboxChangeEvent {
  target: {
    checked: boolean
    value?: string | number | boolean
  }
  stopPropagation: () => void
  preventDefault: () => void
  nativeEvent: React.ChangeEvent<HTMLInputElement>
}

export interface CheckboxProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "size" | "type"
  > {
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  onChange?: (e: CheckboxChangeEvent) => void
  /** Figma Label — when false, render control only */
  children?: React.ReactNode
}

type CheckboxGroupContextValue = {
  value: Array<string | number>
  disabled?: boolean
  name?: string
  onChange: (optionValue: string | number, checked: boolean) => void
}

const CheckboxGroupContext =
  React.createContext<CheckboxGroupContextValue | null>(null)

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      checked,
      defaultChecked,
      indeterminate = false,
      disabled,
      children,
      onChange,
      value,
      id,
      name,
      ...props
    },
    ref
  ) => {
    const group = React.useContext(CheckboxGroupContext)
    const generatedId = React.useId()
    const inputId = id ?? generatedId

    const [uncontrolled, setUncontrolled] = React.useState(!!defaultChecked)

    const groupChecked =
      group && value !== undefined
        ? group.value.map(String).includes(String(value))
        : undefined

    const isChecked =
      groupChecked ?? (checked !== undefined ? checked : uncontrolled)
    const isDisabled = disabled ?? group?.disabled ?? false
    const inputName = name ?? group?.name

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.checked
      if (checked === undefined && groupChecked === undefined) {
        setUncontrolled(next)
      }
      if (group && value !== undefined) {
        group.onChange(value as string | number, next)
      }
      onChange?.({
        target: {
          checked: next,
          value:
            value === undefined || Array.isArray(value)
              ? undefined
              : (value as string | number | boolean),
        },
        stopPropagation: () => e.stopPropagation(),
        preventDefault: () => e.preventDefault(),
        nativeEvent: e,
      })
    }

    return (
      <label
        htmlFor={inputId}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 text-sm leading-[22px] text-foreground",
          isDisabled && "cursor-not-allowed text-muted-foreground",
          className
        )}
      >
        <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            checked={isChecked}
            defaultChecked={defaultChecked}
            disabled={isDisabled}
            name={inputName}
            value={value === undefined ? undefined : String(value)}
            onChange={handleChange}
            aria-checked={indeterminate ? "mixed" : isChecked}
            {...props}
          />
          <span
            className={cn(
              checkboxControlVariants({
                checked: isChecked && !indeterminate,
                indeterminate,
                disabled: isDisabled,
              })
            )}
            aria-hidden
          >
            {indeterminate ? (
              <Icon name="minus" className="size-2.5" />
            ) : isChecked ? (
              <Icon name="check" className="size-2.5" />
            ) : null}
          </span>
        </span>
        {children != null && children !== false ? (
          <span className="select-none">{children}</span>
        ) : null}
      </label>
    )
  }
)
Checkbox.displayName = "Checkbox"

export type CheckboxGroupOption = {
  label: React.ReactNode
  value: string | number
  disabled?: boolean
  style?: React.CSSProperties
  className?: string
}

export interface CheckboxGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Figma Checkbox-Group Layout */
  direction?: "horizontal" | "vertical"
  options?: Array<CheckboxGroupOption | string | number>
  value?: Array<string | number>
  defaultValue?: Array<string | number>
  disabled?: boolean
  name?: string
  onChange?: (checkedValue: Array<string | number>) => void
}

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    {
      className,
      direction = "horizontal",
      options,
      value,
      defaultValue,
      disabled,
      name,
      onChange,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState<
      Array<string | number>
    >(defaultValue ?? [])
    const current = value ?? uncontrolled

    const handleItemChange = (
      optionValue: string | number,
      checked: boolean
    ) => {
      const next = checked
        ? [...current, optionValue]
        : current.filter((v) => String(v) !== String(optionValue))
      if (value === undefined) setUncontrolled(next)
      onChange?.(next)
    }

    const ctx: CheckboxGroupContextValue = {
      value: current,
      disabled,
      name,
      onChange: handleItemChange,
    }

    const optionNodes = options?.map((opt) => {
      const normalized: CheckboxGroupOption =
        typeof opt === "object"
          ? opt
          : { label: String(opt), value: opt }
      return (
        <Checkbox
          key={String(normalized.value)}
          value={normalized.value}
          disabled={normalized.disabled}
          className={normalized.className}
          style={normalized.style}
        >
          {normalized.label}
        </Checkbox>
      )
    })

    return (
      <CheckboxGroupContext.Provider value={ctx}>
        <div
          ref={ref}
          role="group"
          className={cn(
            "flex flex-wrap gap-x-2 gap-y-2",
            direction === "vertical" ? "flex-col" : "flex-row items-center",
            className
          )}
          {...props}
        >
          {optionNodes ?? children}
        </div>
      </CheckboxGroupContext.Provider>
    )
  }
)
CheckboxGroup.displayName = "CheckboxGroup"

const CheckboxNamespace = Object.assign(Checkbox, {
  Group: CheckboxGroup,
})

export {
  CheckboxNamespace as Checkbox,
  CheckboxGroup,
  checkboxControlVariants,
}

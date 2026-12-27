import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Radio — Ant Design Open Source kit (Figma page Radio).
 * API shape: Ant Design Radio + Group. Visual from Components/Radio,
 * Radio-Group, Radio-Button-Group.
 *
 * Figma axes → props:
 *   Check → checked | Disabled → disabled | Animation → CSS :hover/:active
 *   Radio-Group Layout → direction | Items → options.length
 *   Radio-Button-Group Size/Solid/Selected → size / buttonStyle / value
 */

const radioDotVariants = cva(
  [
    "relative inline-flex size-4 shrink-0 items-center justify-center rounded-full border bg-background",
    "transition-colors",
    "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40",
  ].join(" "),
  {
    variants: {
      checked: {
        true: "border-primary",
        false: "border-border hover:border-primary",
      },
      disabled: {
        true: "pointer-events-none border-border bg-muted",
        false: "",
      },
    },
    compoundVariants: [
      {
        checked: true,
        disabled: true,
        class: "border-border",
      },
    ],
    defaultVariants: { checked: false, disabled: false },
  }
)

const radioButtonVariants = cva(
  [
    "relative inline-flex items-center justify-center border border-border bg-background text-sm leading-[22px] text-foreground",
    "transition-colors outline-none",
    "hover:text-primary-hover hover:border-primary-hover",
    "focus-visible:z-10 focus-visible:border-primary focus-visible:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:border-border",
    "first:rounded-l-[6px] last:rounded-r-[6px] -ml-px first:ml-0",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-6 px-2 first:rounded-l-[4px] last:rounded-r-[4px]",
        default: "h-8 px-[15px]",
        lg: "h-10 px-[15px] text-base leading-6 first:rounded-l-[8px] last:rounded-r-[8px]",
      },
      checked: {
        true: "z-[1] border-primary text-primary",
        false: "",
      },
      solid: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        checked: true,
        solid: true,
        class: "border-primary bg-primary text-primary-foreground hover:border-primary hover:text-primary-foreground",
      },
      {
        checked: true,
        solid: false,
        class: "bg-background",
      },
    ],
    defaultVariants: {
      size: "default",
      checked: false,
      solid: false,
    },
  }
)

export interface RadioChangeEvent {
  target: {
    checked: boolean
    value?: string | number
  }
  stopPropagation: () => void
  preventDefault: () => void
  nativeEvent: React.ChangeEvent<HTMLInputElement>
}

export interface RadioProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "size" | "type"
  > {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (e: RadioChangeEvent) => void
  children?: React.ReactNode
}

type RadioGroupContextValue = {
  value?: string | number
  disabled?: boolean
  name?: string
  optionType?: "default" | "button"
  buttonStyle?: "outline" | "solid"
  size?: "sm" | "default" | "lg"
  onChange: (value: string | number, e: RadioChangeEvent) => void
}

const RadioGroupContext =
  React.createContext<RadioGroupContextValue | null>(null)

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      className,
      checked,
      defaultChecked,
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
    const group = React.useContext(RadioGroupContext)
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const [uncontrolled, setUncontrolled] = React.useState(!!defaultChecked)

    const groupChecked =
      group && value !== undefined
        ? String(group.value) === String(value)
        : undefined

    const isChecked =
      groupChecked ?? (checked !== undefined ? checked : uncontrolled)
    const isDisabled = disabled ?? group?.disabled ?? false
    const inputName = name ?? group?.name
    const optionType = group?.optionType ?? "default"

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.checked
      if (checked === undefined && groupChecked === undefined) {
        setUncontrolled(next)
      }
      const evt: RadioChangeEvent = {
        target: {
          checked: next,
          value:
            value === undefined || Array.isArray(value)
              ? undefined
              : (value as string | number),
        },
        stopPropagation: () => e.stopPropagation(),
        preventDefault: () => e.preventDefault(),
        nativeEvent: e,
      }
      if (group && value !== undefined) {
        group.onChange(value as string | number, evt)
      }
      onChange?.(evt)
    }

    if (optionType === "button") {
      return (
        <label
          htmlFor={inputId}
          className={cn(
            radioButtonVariants({
              size: group?.size ?? "default",
              checked: isChecked,
              solid: group?.buttonStyle === "solid",
            }),
            isDisabled && "pointer-events-none opacity-60",
            className
          )}
        >
          <input
            ref={ref}
            id={inputId}
            type="radio"
            className="peer absolute inset-0 z-10 cursor-pointer opacity-0 disabled:cursor-not-allowed"
            checked={isChecked}
            disabled={isDisabled}
            name={inputName}
            value={value === undefined ? undefined : String(value)}
            onChange={handleChange}
            {...props}
          />
          <span className="select-none">{children}</span>
        </label>
      )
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
            type="radio"
            className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            checked={isChecked}
            disabled={isDisabled}
            name={inputName}
            value={value === undefined ? undefined : String(value)}
            onChange={handleChange}
            {...props}
          />
          <span
            className={cn(
              radioDotVariants({ checked: isChecked, disabled: isDisabled })
            )}
            aria-hidden
          >
            {isChecked ? (
              <span
                className={cn(
                  "size-2 rounded-full",
                  isDisabled ? "bg-muted-foreground" : "bg-primary"
                )}
              />
            ) : null}
          </span>
        </span>
        {children != null ? (
          <span className="select-none">{children}</span>
        ) : null}
      </label>
    )
  }
)
Radio.displayName = "Radio"

export type RadioGroupOption = {
  label: React.ReactNode
  value: string | number
  disabled?: boolean
  style?: React.CSSProperties
  className?: string
}

export interface RadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Figma Radio-Group Layout */
  direction?: "horizontal" | "vertical"
  options?: Array<RadioGroupOption | string | number>
  value?: string | number
  defaultValue?: string | number
  disabled?: boolean
  name?: string
  /** Figma Radio-Button-Group vs Radio-Group */
  optionType?: "default" | "button"
  /** Figma Solid */
  buttonStyle?: "outline" | "solid"
  size?: NonNullable<VariantProps<typeof radioButtonVariants>["size"]>
  onChange?: (e: RadioChangeEvent) => void
  children?: React.ReactNode
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      className,
      direction = "horizontal",
      options,
      value,
      defaultValue,
      disabled,
      name,
      optionType = "default",
      buttonStyle = "outline",
      size = "default",
      onChange,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
    const current = value ?? uncontrolled

    const handleChange = (optionValue: string | number, e: RadioChangeEvent) => {
      if (value === undefined) setUncontrolled(optionValue)
      onChange?.(e)
    }

    const ctx: RadioGroupContextValue = {
      value: current,
      disabled,
      name,
      optionType,
      buttonStyle,
      size,
      onChange: handleChange,
    }

    const optionNodes = options?.map((opt) => {
      const normalized: RadioGroupOption =
        typeof opt === "object" ? opt : { label: String(opt), value: opt }
      return (
        <Radio
          key={String(normalized.value)}
          value={normalized.value}
          disabled={normalized.disabled}
          className={normalized.className}
          style={normalized.style}
        >
          {normalized.label}
        </Radio>
      )
    })

    return (
      <RadioGroupContext.Provider value={ctx}>
        <div
          ref={ref}
          role="radiogroup"
          className={cn(
            optionType === "button"
              ? "inline-flex items-stretch"
              : cn(
                  "flex flex-wrap gap-x-2 gap-y-2",
                  direction === "vertical"
                    ? "flex-col"
                    : "flex-row items-center"
                ),
            className
          )}
          {...props}
        >
          {optionNodes ?? children}
        </div>
      </RadioGroupContext.Provider>
    )
  }
)
RadioGroup.displayName = "Radio.Group"

const RadioButton = React.forwardRef<HTMLInputElement, RadioProps>(
  (props, ref) => {
    const group = React.useContext(RadioGroupContext)
    const patched = React.useMemo(
      () => ({
        ...(group ?? {
          onChange: () => undefined,
        }),
        optionType: "button" as const,
        buttonStyle: group?.buttonStyle ?? ("outline" as const),
        size: group?.size ?? ("default" as const),
      }),
      [group]
    )

    return (
      <RadioGroupContext.Provider value={patched as RadioGroupContextValue}>
        <Radio ref={ref} {...props} />
      </RadioGroupContext.Provider>
    )
  }
)
RadioButton.displayName = "Radio.Button"

const RadioNamespace = Object.assign(Radio, {
  Group: RadioGroup,
  Button: RadioButton,
})

export {
  RadioNamespace as Radio,
  RadioGroup,
  RadioButton,
  radioDotVariants,
  radioButtonVariants,
}

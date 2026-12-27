import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * AutoComplete — Ant Design Open Source kit (Figma page AutoComplete).
 * API shape: Ant Design AutoComplete. Visual from Auto-Complete COMPONENT_SET.
 *
 * Figma axes → props:
 *   State=normal/focused → CSS focus | options → options
 *   Usage: Basic / Non-case-sensitive / Customize Input / Lookup patterns
 */

const autoCompleteInputVariants = cva(
  [
    "flex h-8 w-full min-w-0 rounded-[6px] border border-border bg-background px-[11px] text-sm leading-[22px] text-foreground",
    "placeholder:text-muted-foreground",
    "transition-colors outline-none",
    "hover:border-primary-hover",
    "focus:border-primary focus:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:border-border",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-6 rounded-[4px] px-[7px] text-sm",
        default: "h-8 px-[11px]",
        lg: "h-10 rounded-[8px] px-[11px] text-base leading-6",
      },
    },
    defaultVariants: { size: "default" },
  }
)

const autoCompletePanelVariants = cva(
  [
    "z-50 max-h-64 min-w-[var(--radix-popover-trigger-width)] overflow-auto rounded-[8px] bg-background py-1",
    "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
  ].join(" ")
)

export type AutoCompleteOption = {
  value: string
  label?: React.ReactNode
  disabled?: boolean
}

export interface AutoCompleteProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "size" | "value" | "defaultValue" | "onSelect"
  > {
  value?: string
  defaultValue?: string
  options?: AutoCompleteOption[]
  /** Filter options; default: includes (case-sensitive). Return true to keep. */
  filterOption?:
    | boolean
    | ((inputValue: string, option: AutoCompleteOption) => boolean)
  onChange?: (value: string) => void
  onSelect?: (value: string, option: AutoCompleteOption) => void
  onSearch?: (value: string) => void
  /** Replace default input — Usage Customize Input Component */
  children?: React.ReactElement
  size?: NonNullable<VariantProps<typeof autoCompleteInputVariants>["size"]>
  popupClassName?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  notFoundContent?: React.ReactNode
}

function defaultFilter(input: string, option: AutoCompleteOption) {
  return option.value.toLowerCase().includes(input.toLowerCase())
}

const AutoComplete = React.forwardRef<HTMLInputElement, AutoCompleteProps>(
  (
    {
      className,
      value,
      defaultValue = "",
      options = [],
      filterOption = true,
      onChange,
      onSelect,
      onSearch,
      children,
      size = "default",
      disabled,
      placeholder = "input here",
      popupClassName,
      open: openProp,
      onOpenChange,
      notFoundContent = null,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
    const [internalOpen, setInternalOpen] = React.useState(false)
    const inputValue = value ?? uncontrolled
    const open = openProp ?? internalOpen

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
    }

    const filtered = React.useMemo(() => {
      if (filterOption === false) return options
      const fn = typeof filterOption === "function" ? filterOption : defaultFilter
      return options.filter((opt) => fn(inputValue, opt))
    }, [options, inputValue, filterOption])

    const commit = (next: string) => {
      if (value === undefined) setUncontrolled(next)
      onChange?.(next)
      onSearch?.(next)
    }

    const handleSelect = (option: AutoCompleteOption) => {
      if (option.disabled) return
      commit(option.value)
      onSelect?.(option.value, option)
      setOpen(false)
    }

    const inputProps = {
      ref,
      disabled,
      placeholder,
      value: inputValue,
      className: cn(autoCompleteInputVariants({ size }), className),
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        commit(e.target.value)
        setOpen(true)
      },
      onFocus: (e: React.FocusEvent<HTMLInputElement>) => {
        setOpen(true)
        props.onFocus?.(e)
      },
      ...props,
    }

    const trigger = children ? (
      React.cloneElement(children, {
        ...inputProps,
        className: cn(
          (children.props as { className?: string }).className,
          className
        ),
      } as React.HTMLAttributes<HTMLElement>)
    ) : (
      <input {...inputProps} />
    )

    return (
      <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
        <PopoverPrimitive.Anchor asChild>
          <div className="relative w-full">{trigger}</div>
        </PopoverPrimitive.Anchor>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            onOpenAutoFocus={(e) => e.preventDefault()}
            className={cn(autoCompletePanelVariants(), popupClassName)}
          >
            {filtered.length === 0 ? (
              notFoundContent
            ) : (
              <ul role="listbox" className="m-0 list-none p-0">
                {filtered.map((option) => (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={option.value === inputValue}
                    aria-disabled={option.disabled}
                    className={cn(
                      "cursor-pointer px-3 py-[5px] text-sm leading-[22px] outline-none",
                      "hover:bg-muted",
                      option.value === inputValue && "bg-primary-bg font-medium",
                      option.disabled &&
                        "pointer-events-none text-muted-foreground"
                    )}
                    onMouseDown={(e) => {
                      e.preventDefault()
                      handleSelect(option)
                    }}
                  >
                    {option.label ?? option.value}
                  </li>
                ))}
              </ul>
            )}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
AutoComplete.displayName = "AutoComplete"

export {
  AutoComplete,
  autoCompleteInputVariants,
  autoCompletePanelVariants,
}

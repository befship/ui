import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Input — Ant Design Open Source kit (Figma page Input).
 * API shape: Ant Design Input / Search / Password / TextArea.
 * Visual from Input, Search-Box, Password, Textarea COMPONENT_SETs.
 *
 * Figma axes → props:
 *   Size → size | State → CSS focus / disabled
 *   Filled → value present | Prefix/Suffix/Addon → slots
 *   Search Enter → enterButton | Password Visible → visibilityToggle
 *   Textarea Show Count → showCount
 */

const inputSizeMap = {
  sm: "h-6 text-sm leading-[22px]",
  default: "h-8 text-sm leading-[22px]",
  lg: "h-10 text-base leading-6",
} as const

const inputPaddingMap = {
  sm: "rounded-[4px] px-[7px]",
  default: "px-[11px]",
  lg: "rounded-[8px] px-[11px]",
} as const

const inputWrapperVariants = cva(
  [
    "inline-flex w-full min-w-0 items-center rounded-[6px] border border-border bg-background",
    "transition-colors",
    "hover:border-primary-hover",
    "focus-within:border-primary focus-within:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "has-[:disabled]:pointer-events-none has-[:disabled]:border-border has-[:disabled]:bg-muted",
  ].join(" "),
  {
    variants: {
      size: {
        sm: inputSizeMap.sm,
        default: inputSizeMap.default,
        lg: inputSizeMap.lg,
      },
      status: {
        default: "",
        error:
          "border-destructive hover:border-destructive focus-within:border-destructive focus-within:shadow-[0_0_0_2px_rgba(255,38,5,0.06)]",
        warning:
          "border-warning hover:border-warning focus-within:border-warning focus-within:shadow-[0_0_0_2px_rgba(255,215,5,0.1)]",
      },
    },
    defaultVariants: {
      size: "default",
      status: "default",
    },
  }
)

const bareInputClass =
  "min-w-0 flex-1 border-0 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:text-muted-foreground"

export type InputSize = NonNullable<
  VariantProps<typeof inputWrapperVariants>["size"]
>
export type InputStatus = NonNullable<
  VariantProps<typeof inputWrapperVariants>["status"]
>

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  size?: InputSize
  status?: InputStatus
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  addonBefore?: React.ReactNode
  addonAfter?: React.ReactNode
  allowClear?: boolean
  onClear?: () => void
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

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      size = "default",
      status = "default",
      prefix,
      suffix,
      addonBefore,
      addonAfter,
      allowClear,
      onClear,
      disabled,
      value,
      defaultValue,
      onChange,
      type = "text",
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(
      () => defaultValue ?? ""
    )
    const isControlled = value !== undefined
    const current = isControlled ? value : uncontrolled
    const showClear =
      allowClear && !disabled && String(current ?? "").length > 0

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setUncontrolled(e.target.value)
      onChange?.(e)
    }

    const handleClear = () => {
      if (!isControlled) setUncontrolled("")
      onClear?.()
      onChange?.({
        target: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>)
    }

    const core = (
      <span
        className={cn(
          inputWrapperVariants({ size, status }),
          inputPaddingMap[size],
          "gap-1",
          addonBefore && "rounded-l-none",
          addonAfter && "rounded-r-none",
          !addonBefore && !addonAfter && className
        )}
      >
        {prefix ? (
          <span className="inline-flex shrink-0 items-center text-muted-foreground">
            {prefix}
          </span>
        ) : null}
        <input
          ref={ref}
          type={type}
          disabled={disabled}
          value={isControlled ? value : undefined}
          defaultValue={isControlled ? undefined : defaultValue}
          onChange={handleChange}
          className={cn(bareInputClass, "h-full w-full")}
          {...props}
        />
        {showClear ? (
          <button
            type="button"
            tabIndex={-1}
            aria-label="Clear"
            className="inline-flex shrink-0 text-muted-foreground hover:text-foreground-secondary"
            onClick={handleClear}
          >
            <Icon name="close-circle" size="sm" theme="filled" />
          </button>
        ) : null}
        {suffix ? (
          <span className="inline-flex shrink-0 items-center text-muted-foreground">
            {suffix}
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
Input.displayName = "Input"

/* ─── Search ─── */

export interface InputSearchProps extends Omit<InputProps, "suffix" | "type"> {
  /** Figma Search-Box Enter: default | icon | text */
  enterButton?: boolean | React.ReactNode
  onSearch?: (
    value: string,
    event?:
      | React.MouseEvent<HTMLElement>
      | React.KeyboardEvent<HTMLInputElement>
  ) => void
  onPressEnter?: React.KeyboardEventHandler<HTMLInputElement>
  loading?: boolean
}

const InputSearch = React.forwardRef<HTMLInputElement, InputSearchProps>(
  (
    {
      enterButton = false,
      onSearch,
      loading,
      allowClear,
      size = "default",
      className,
      onChange,
      onPressEnter,
      ...props
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(
      () => props.defaultValue ?? ""
    )
    const isControlled = props.value !== undefined
    const current = String(isControlled ? props.value : uncontrolled)

    const commitSearch = (
      e?:
        | React.MouseEvent<HTMLElement>
        | React.KeyboardEvent<HTMLInputElement>
    ) => {
      onSearch?.(current, e)
    }

    const searchIcon = loading ? (
      <Icon name="loading" size="sm" spin />
    ) : (
      <Icon name="search" size="sm" />
    )

    const {
      onKeyDown,
      addonAfter: _addonAfter,
      value: valueProp,
      defaultValue,
      disabled,
      ...rest
    } = props

    const shared = {
      ref,
      size,
      allowClear,
      disabled,
      value: isControlled ? valueProp : undefined,
      defaultValue: isControlled ? undefined : defaultValue,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) setUncontrolled(e.target.value)
        onChange?.(e)
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
          commitSearch(e)
          onPressEnter?.(e)
        }
        onKeyDown?.(e)
      },
      ...rest,
    }

    if (enterButton) {
      const buttonContent =
        enterButton === true ? searchIcon : enterButton
      return (
        <span className={cn("inline-flex w-full min-w-0 items-stretch", className)}>
          <Input {...shared} className="rounded-r-none" />
          <button
            type="button"
            disabled={disabled || loading}
            className={cn(
              "inline-flex shrink-0 items-center justify-center rounded-r-[6px] border border-l-0 border-primary bg-primary px-3 text-primary-foreground",
              "hover:bg-primary-hover disabled:pointer-events-none disabled:opacity-50",
              size === "sm" && "h-6 rounded-r-[4px]",
              size === "default" && "h-8",
              size === "lg" && "h-10 rounded-r-[8px] px-4 text-base"
            )}
            onClick={(e) => commitSearch(e)}
          >
            {buttonContent}
          </button>
        </span>
      )
    }

    return (
      <Input
        {...shared}
        className={className}
        suffix={
          <button
            type="button"
            tabIndex={-1}
            aria-label="Search"
            className="inline-flex text-muted-foreground hover:text-foreground"
            disabled={disabled || loading}
            onClick={(e) => commitSearch(e)}
          >
            {searchIcon}
          </button>
        }
      />
    )
  }
)
InputSearch.displayName = "Input.Search"

/* ─── Password ─── */

export interface InputPasswordProps
  extends Omit<InputProps, "type" | "suffix"> {
  /** Figma Password Visible */
  visibilityToggle?: boolean
  iconRender?: (visible: boolean) => React.ReactNode
}

const InputPassword = React.forwardRef<HTMLInputElement, InputPasswordProps>(
  (
    {
      visibilityToggle = true,
      iconRender,
      size = "default",
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = React.useState(false)
    const icon = iconRender?.(visible) ?? (
      <Icon name={visible ? "eye" : "eye-invisible"} size="sm" />
    )

    return (
      <Input
        ref={ref}
        size={size}
        type={visible ? "text" : "password"}
        suffix={
          visibilityToggle ? (
            <button
              type="button"
              tabIndex={-1}
              aria-label={visible ? "Hide password" : "Show password"}
              className="inline-flex text-muted-foreground hover:text-foreground"
              onClick={() => setVisible((v) => !v)}
            >
              {icon}
            </button>
          ) : undefined
        }
        {...props}
      />
    )
  }
)
InputPassword.displayName = "Input.Password"

/* ─── TextArea ─── */

export interface InputTextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  size?: InputSize
  status?: InputStatus
  showCount?: boolean | { formatter?: (info: { count: number; maxLength?: number }) => string }
  autoSize?: boolean | { minRows?: number; maxRows?: number }
}

const textAreaVariants = cva(
  [
    "w-full min-w-0 rounded-[6px] border border-border bg-background text-sm leading-[22px] text-foreground",
    "px-[11px] py-1 outline-none transition-colors",
    "placeholder:text-muted-foreground",
    "hover:border-primary-hover",
    "focus:border-primary focus:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:border-border",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "rounded-[4px] text-sm",
        default: "text-sm",
        lg: "rounded-[8px] text-base leading-6",
      },
      status: {
        default: "",
        error:
          "border-destructive hover:border-destructive focus:border-destructive focus:shadow-[0_0_0_2px_rgba(255,38,5,0.06)]",
        warning:
          "border-warning hover:border-warning focus:border-warning focus:shadow-[0_0_0_2px_rgba(255,215,5,0.1)]",
      },
    },
    defaultVariants: { size: "default", status: "default" },
  }
)

const InputTextArea = React.forwardRef<HTMLTextAreaElement, InputTextAreaProps>(
  (
    {
      className,
      size = "default",
      status = "default",
      showCount,
      autoSize,
      maxLength,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref
  ) => {
    const innerRef = React.useRef<HTMLTextAreaElement | null>(null)
    React.useImperativeHandle(ref, () => innerRef.current as HTMLTextAreaElement)

    const [uncontrolled, setUncontrolled] = React.useState(
      () => defaultValue ?? ""
    )
    const isControlled = value !== undefined
    const current = String(isControlled ? value : uncontrolled)
    const count = Array.from(current).length

    const resize = React.useCallback(() => {
      const el = innerRef.current
      if (!el || !autoSize) return
      const minRows = typeof autoSize === "object" ? autoSize.minRows ?? 1 : 1
      const maxRows = typeof autoSize === "object" ? autoSize.maxRows : undefined
      el.style.height = "auto"
      const lineHeight = 22
      const padding = 10
      const minH = minRows * lineHeight + padding
      let next = Math.max(el.scrollHeight, minH)
      if (maxRows) {
        next = Math.min(next, maxRows * lineHeight + padding)
      }
      el.style.height = `${next}px`
    }, [autoSize])

    React.useEffect(() => {
      resize()
    }, [current, resize])

    const countNode = showCount ? (
      <span className="pointer-events-none absolute bottom-1 right-3 text-sm text-muted-foreground">
        {typeof showCount === "object" && showCount.formatter
          ? showCount.formatter({ count, maxLength })
          : maxLength != null
            ? `${count} / ${maxLength}`
            : String(count)}
      </span>
    ) : null

    return (
      <span className={cn("relative inline-block w-full", className)}>
        <textarea
          ref={innerRef}
          disabled={props.disabled}
          maxLength={maxLength}
          value={isControlled ? value : undefined}
          defaultValue={isControlled ? undefined : defaultValue}
          onChange={(e) => {
            if (!isControlled) setUncontrolled(e.target.value)
            onChange?.(e)
          }}
          className={cn(
            textAreaVariants({ size, status }),
            showCount && "pb-6",
            autoSize && "resize-none overflow-hidden"
          )}
          {...props}
        />
        {countNode}
      </span>
    )
  }
)
InputTextArea.displayName = "Input.TextArea"

const InputNamespace = Object.assign(Input, {
  Search: InputSearch,
  Password: InputPassword,
  TextArea: InputTextArea,
})

export {
  InputNamespace as Input,
  InputSearch,
  InputPassword,
  InputTextArea,
  inputWrapperVariants,
  textAreaVariants,
}

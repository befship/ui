import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Alert — Ant Design Open Source kit (Figma page Alert).
 * API shape: Ant Design Alert. Visual from COMPONENT_SET Alert.
 *
 * Figma axes → props:
 *   Type error|info|success|warning → type
 *   Description true|false → description
 *   Icon True|False → showIcon
 *   Close Btn True|False → closable
 *   Custom True|False → action / closeText
 */

export type AlertType = "success" | "info" | "warning" | "error"

const TYPE_ICON: Record<AlertType, { name: string; color: string }> = {
  success: { name: "check-circle", color: "#52c41a" },
  info: { name: "info-circle", color: "#1677ff" },
  warning: { name: "exclamation-circle", color: "#faad14" },
  error: { name: "close-circle", color: "#ff4d4f" },
}

const alertVariants = cva(
  [
    "box-border relative flex w-full gap-2",
    "rounded-[8px] border border-solid px-3 py-2",
    "text-[14px] leading-[22px] font-normal text-black/[0.88]",
  ].join(" "),
  {
    variants: {
      type: {
        success: "border-[#b7eb8f] bg-[#f6ffed]",
        info: "border-[#91caff] bg-[#e6f4ff]",
        warning: "border-[#ffe58f] bg-[#fffbe6]",
        error: "border-[#ffccc7] bg-[#fff2f0]",
      },
      banner: {
        true: "rounded-none border-x-0 border-t-0",
        false: "",
      },
      withDescription: {
        true: "items-start px-6 py-5",
        false: "items-center",
      },
    },
    defaultVariants: {
      type: "info",
      banner: false,
      withDescription: false,
    },
  }
)

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    Omit<VariantProps<typeof alertVariants>, "withDescription"> {
  /** Figma Type axis */
  type?: AlertType
  /** Title / main message */
  message?: React.ReactNode
  /** Figma Description=true content */
  description?: React.ReactNode
  /** Figma Icon axis */
  showIcon?: boolean
  /** Custom leading icon */
  icon?: React.ReactNode
  /** Figma Close Btn */
  closable?: boolean
  /** Custom close content (Figma Custom / closeText) */
  closeText?: React.ReactNode
  closeIcon?: React.ReactNode
  onClose?: (e: React.MouseEvent<HTMLButtonElement>) => void
  afterClose?: () => void
  /** Full-bleed banner (no side radius / side borders) */
  banner?: boolean
  /** Extra action node (Figma Custom) */
  action?: React.ReactNode
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      type = "info",
      message,
      description,
      showIcon = false,
      icon,
      closable = false,
      closeText,
      closeIcon,
      onClose,
      afterClose,
      banner = false,
      action,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const [closed, setClosed] = React.useState(false)
    if (closed) return null

    const resolvedType = type ?? "info"
    const hasDescription = description != null && description !== false
    const iconMeta = TYPE_ICON[resolvedType]
    const iconNode =
      icon ??
      (showIcon || banner ? (
        <Icon
          name={iconMeta.name}
          theme="filled"
          className={cn(
            hasDescription ? "size-[24px]" : "size-4",
            "shrink-0"
          )}
          style={{ color: iconMeta.color }}
          aria-hidden
        />
      ) : null)

    const handleClose = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClose?.(e)
      if (e.defaultPrevented) return
      setClosed(true)
      afterClose?.()
    }

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          alertVariants({ type: resolvedType, banner, withDescription: hasDescription }),
          className
        )}
        style={style}
        {...props}
      >
        {iconNode != null ? (
          <span
            className={cn(
              "inline-flex shrink-0 items-center justify-center",
              hasDescription ? "mt-0.5" : ""
            )}
          >
            {iconNode}
          </span>
        ) : null}

        <div className="min-w-0 flex-1">
          {message != null ? (
            <div
              className={cn(
                hasDescription
                  ? "mb-1 text-[16px] leading-6 font-normal text-black/[0.88]"
                  : "text-[14px] leading-[22px] text-black/[0.88]"
              )}
            >
              {message}
            </div>
          ) : null}
          {hasDescription ? (
            <div className="text-[14px] leading-[22px] text-black/65">
              {description}
            </div>
          ) : null}
          {children}
        </div>

        {action != null ? (
          <div className="ml-2 shrink-0 self-start">{action}</div>
        ) : null}

        {closable || closeText != null ? (
          <button
            type="button"
            aria-label="Close"
            className={cn(
              "ml-2 inline-flex shrink-0 cursor-pointer items-center justify-center",
              "border-0 bg-transparent p-0 text-black/45 hover:text-black/75",
              "self-start pt-0.5"
            )}
            onClick={handleClose}
          >
            {closeText ??
              closeIcon ?? <Icon name="close" className="size-3.5" aria-hidden />}
          </button>
        ) : null}
      </div>
    )
  }
)
Alert.displayName = "Alert"

export { Alert, alertVariants }

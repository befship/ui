import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "./button"
import { Icon } from "./icon"
import type { PopoverPlacement } from "./popover"

/**
 * Popconfirm — Ant Design Open Source kit (Figma page Popconfirm).
 * COMPONENT_SET Popconfirm · 12 placements.
 * Uses @radix-ui/react-popover (same as popover.tsx).
 *
 * Visual: body white radius 2 pad 16; white arrow; warning icon + message;
 * Button-Group Cancel/OK.
 */

const popconfirmContentVariants = cva(
  [
    "z-50 w-auto max-w-[100vw] rounded-[8px] bg-white p-4 text-foreground",
    "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
    "outline-none",
    "data-[state=open]:animate-in data-[state=closed]:animate-out",
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
  ].join(" "),
  {
    variants: {
      arrow: {
        true: "",
        false: "",
      },
    },
    defaultVariants: { arrow: true },
  }
)

const placementToSide: Record<
  PopoverPlacement,
  {
    side: "top" | "bottom" | "left" | "right"
    align: "start" | "center" | "end"
  }
> = {
  top: { side: "top", align: "center" },
  topLeft: { side: "top", align: "start" },
  topRight: { side: "top", align: "end" },
  bottom: { side: "bottom", align: "center" },
  bottomLeft: { side: "bottom", align: "start" },
  bottomRight: { side: "bottom", align: "end" },
  left: { side: "left", align: "center" },
  leftTop: { side: "left", align: "start" },
  leftBottom: { side: "left", align: "end" },
  right: { side: "right", align: "center" },
  rightTop: { side: "right", align: "start" },
  rightBottom: { side: "right", align: "end" },
}

export type PopconfirmPlacement = PopoverPlacement

export interface PopconfirmProps
  extends VariantProps<typeof popconfirmContentVariants> {
  children: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  onConfirm?: (e?: React.MouseEvent) => void | Promise<void>
  onCancel?: (e?: React.MouseEvent) => void
  okText?: React.ReactNode
  cancelText?: React.ReactNode
  placement?: PopconfirmPlacement
  okButtonProps?: ButtonProps
  cancelButtonProps?: ButtonProps
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Ant Design aliases */
  visible?: boolean
  onVisibleChange?: (open: boolean) => void
  icon?: React.ReactNode
  arrow?: boolean
  className?: string
  contentClassName?: string
  okType?: ButtonProps["variant"] | "default"
}

const Popconfirm = ({
  children,
  title,
  description,
  onConfirm,
  onCancel,
  okText = "OK",
  cancelText = "Cancel",
  placement = "top",
  okButtonProps,
  cancelButtonProps,
  disabled = false,
  open: openProp,
  defaultOpen,
  onOpenChange,
  visible,
  onVisibleChange,
  icon,
  arrow = true,
  className,
  contentClassName,
  okType = "primary",
}: PopconfirmProps) => {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen ?? false)
  const [confirmLoading, setConfirmLoading] = React.useState(false)
  const controlled = openProp ?? visible
  const open = controlled ?? uncontrolled

  const setOpen = (next: boolean) => {
    if (disabled) return
    if (controlled === undefined) setUncontrolled(next)
    onOpenChange?.(next)
    onVisibleChange?.(next)
  }

  const { side, align } = placementToSide[placement]

  const handleCancel = (e: React.MouseEvent) => {
    onCancel?.(e)
    setOpen(false)
  }

  const handleConfirm = async (e: React.MouseEvent) => {
    if (!onConfirm) {
      setOpen(false)
      return
    }
    try {
      const result = onConfirm(e)
      if (result != null && typeof (result as Promise<void>).then === "function") {
        setConfirmLoading(true)
        await result
        setConfirmLoading(false)
      }
      setOpen(false)
    } catch {
      setConfirmLoading(false)
    }
  }

  const triggerNode = React.isValidElement(children) ? (
    children
  ) : (
    <button type="button">{children}</button>
  )

  const warningIcon =
    icon === null ? null : icon !== undefined ? (
      icon
    ) : (
      <Icon
        name="exclamation-circle"
        theme="filled"
        className="mt-0.5 size-[14px] shrink-0 text-[#faad14]"
        aria-hidden
      />
    )

  return (
    <PopoverPrimitive.Root
      open={disabled ? false : open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        if (disabled) return
        setOpen(next)
      }}
    >
      <PopoverPrimitive.Trigger asChild disabled={disabled} className={className}>
        {triggerNode}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={8}
          className={cn(
            popconfirmContentVariants({ arrow }),
            contentClassName
          )}
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <div className="flex gap-2">
            {warningIcon}
            <div className="min-w-0 flex-1">
              {title != null && title !== false ? (
                <div className="text-[14px] font-medium leading-[22px] text-black/[0.88]">
                  {title}
                </div>
              ) : null}
              {description != null ? (
                <div className="mt-1 text-[14px] leading-[22px] text-black/65">
                  {description}
                </div>
              ) : null}
              <div className="mt-3 flex items-center justify-end gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleCancel}
                  {...cancelButtonProps}
                >
                  {cancelText}
                </Button>
                <Button
                  size="sm"
                  variant={
                    !okType || okType === "default" ? "primary" : okType
                  }
                  loading={confirmLoading}
                  onClick={handleConfirm}
                  {...okButtonProps}
                >
                  {okText}
                </Button>
              </div>
            </div>
          </div>
          {arrow ? (
            <PopoverPrimitive.Arrow
              width={11}
              height={6}
              className="fill-white"
            />
          ) : null}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
Popconfirm.displayName = "Popconfirm"

export { Popconfirm, popconfirmContentVariants }

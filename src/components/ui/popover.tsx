import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Popover — Ant Design Open Source kit (Figma page Popover).
 * API shape: Ant Design Popover + Radix Popover. Visual from COMPONENT_SET Popover.
 *
 * Figma axes → props:
 *   Placement (12) → placement
 *   Usage trigger hover|click|focus → trigger
 *   Card-Head / content pads → title + content
 */

const popoverContentVariants = cva(
  [
    "z-50 w-auto max-w-[100vw] rounded-[8px] bg-white text-foreground",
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

export type PopoverPlacement =
  | "top"
  | "topLeft"
  | "topRight"
  | "bottom"
  | "bottomLeft"
  | "bottomRight"
  | "left"
  | "leftTop"
  | "leftBottom"
  | "right"
  | "rightTop"
  | "rightBottom"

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

export type PopoverTriggerType = "hover" | "click" | "focus"

export interface PopoverProps
  extends VariantProps<typeof popoverContentVariants> {
  children: React.ReactNode
  /** Floating card body */
  content?: React.ReactNode
  /** Card-Head title (pad 16) */
  title?: React.ReactNode
  /** Figma Placement — 12 options */
  placement?: PopoverPlacement
  /** Usage: hover | click | focus (default hover) */
  trigger?: PopoverTriggerType | PopoverTriggerType[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Show white arrow (default true) */
  arrow?: boolean
  disabled?: boolean
  className?: string
  contentClassName?: string
  /** Ant Design alias for `open` */
  visible?: boolean
  onVisibleChange?: (open: boolean) => void
}

const Popover = ({
  children,
  content,
  title,
  placement = "top",
  trigger = "hover",
  open: openProp,
  defaultOpen,
  onOpenChange,
  arrow = true,
  disabled = false,
  className,
  contentClassName,
  visible,
  onVisibleChange,
}: PopoverProps) => {
  const triggers = Array.isArray(trigger) ? trigger : [trigger]
  const isHover = triggers.includes("hover")
  const isClick = triggers.includes("click")
  const isFocus = triggers.includes("focus")

  const [hoverOpen, setHoverOpen] = React.useState(false)
  const controlled =
    openProp ??
    visible ??
    (isHover && !isClick && !isFocus ? hoverOpen : undefined)

  const handleOpenChange = (next: boolean) => {
    if (disabled) return
    if (isHover && !isClick) setHoverOpen(next)
    onOpenChange?.(next)
    onVisibleChange?.(next)
  }

  const { side, align } = placementToSide[placement]

  const triggerNode = React.isValidElement(children) ? (
    children
  ) : (
    <button type="button">{children}</button>
  )

  const hoverHandlers =
    isHover && !isClick
      ? {
          onMouseEnter: () => handleOpenChange(true),
          onMouseLeave: () => handleOpenChange(false),
        }
      : {}

  const focusHandlers = isFocus
    ? {
        onFocus: () => handleOpenChange(true),
        onBlur: () => handleOpenChange(false),
      }
    : {}

  return (
    <PopoverPrimitive.Root
      open={disabled ? false : controlled}
      defaultOpen={defaultOpen}
      onOpenChange={isClick || (!isHover && !isFocus) ? handleOpenChange : undefined}
    >
      <PopoverPrimitive.Trigger
        asChild
        disabled={disabled}
        className={className}
        {...hoverHandlers}
        {...focusHandlers}
      >
        {triggerNode}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={8}
          className={cn(popoverContentVariants({ arrow }), contentClassName)}
          onMouseEnter={
            isHover && !isClick ? () => handleOpenChange(true) : undefined
          }
          onMouseLeave={
            isHover && !isClick ? () => handleOpenChange(false) : undefined
          }
          onOpenAutoFocus={(e) => {
            if (isHover || isFocus) e.preventDefault()
          }}
        >
          {title != null && title !== false && title !== "" ? (
            <div className="border-b border-border px-4 py-4 text-[14px] font-medium leading-[22px] text-black/[0.88]">
              {title}
            </div>
          ) : null}
          {content != null ? (
            <div className="px-4 py-3 text-[14px] leading-[22px] text-black/[0.88]">
              {content}
            </div>
          ) : null}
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
Popover.displayName = "Popover"

const PopoverRoot = PopoverPrimitive.Root
const PopoverTrigger = PopoverPrimitive.Trigger
const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> &
    VariantProps<typeof popoverContentVariants>
>(({ className, arrow = true, sideOffset = 8, children, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(popoverContentVariants({ arrow }), className)}
      {...props}
    >
      {children}
      {arrow ? (
        <PopoverPrimitive.Arrow width={11} height={6} className="fill-white" />
      ) : null}
    </PopoverPrimitive.Content>
  </PopoverPrimitive.Portal>
))
PopoverContent.displayName = "PopoverContent"
const PopoverClose = PopoverPrimitive.Close
const PopoverArrow = PopoverPrimitive.Arrow

export {
  Popover,
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
  PopoverArrow,
  popoverContentVariants,
}

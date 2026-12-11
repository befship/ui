import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Dropdown — Ant Design Open Source kit (Figma page Dropdown).
 * API shape: Radix DropdownMenu + Ant Design visual tokens.
 *
 * Figma axes → props:
 *   Dropdown-Menu Arrow → arrow / placement
 *   Menu-Item Icon/Hover/Selected/Danger/Disabled/Checkable → item props / CSS
 *   Dropdown-Trigger Size → size (optional trigger helper)
 *   Usage Trigger mode → trigger (hover via open+onOpenChange; click default)
 */

const dropdownContentVariants = cva(
  [
    "z-50 min-w-[118px] overflow-hidden rounded-[2px] bg-background py-1 text-sm text-foreground",
    "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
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
    defaultVariants: { arrow: false },
  }
)

const dropdownItemVariants = cva(
  [
    "relative flex cursor-pointer select-none items-center gap-2 px-3 py-[5px] text-sm leading-[22px] outline-none",
    "data-[disabled]:pointer-events-none data-[disabled]:text-muted-foreground",
    "data-[highlighted]:bg-muted data-[highlighted]:text-primary",
  ].join(" "),
  {
    variants: {
      danger: {
        true: "text-destructive data-[highlighted]:text-destructive",
        false: "text-foreground",
      },
      selected: {
        true: "bg-primary-bg font-medium",
        false: "",
      },
    },
    defaultVariants: { danger: false, selected: false },
  }
)

export type DropdownPlacement =
  | "bottomLeft"
  | "bottom"
  | "bottomRight"
  | "topLeft"
  | "top"
  | "topRight"

const placementToSide: Record<
  DropdownPlacement,
  { side: "top" | "bottom"; align: "start" | "center" | "end" }
> = {
  bottomLeft: { side: "bottom", align: "start" },
  bottom: { side: "bottom", align: "center" },
  bottomRight: { side: "bottom", align: "end" },
  topLeft: { side: "top", align: "start" },
  top: { side: "top", align: "center" },
  topRight: { side: "top", align: "end" },
}

export type DropdownMenuItemType = {
  key: React.Key
  label?: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
  danger?: boolean
  type?: "item" | "divider" | "group"
  children?: DropdownMenuItemType[]
  onClick?: () => void
}

export interface DropdownProps {
  children: React.ReactNode
  /** Menu items (preferred) or custom overlay via `menu.content` */
  menu?: {
    items?: DropdownMenuItemType[]
    onClick?: (info: { key: React.Key }) => void
    selectable?: boolean
    selectedKeys?: React.Key[]
  }
  /** Figma Arrow placements → show arrow */
  arrow?: boolean
  /** Usage Placement — 6 placements */
  placement?: DropdownPlacement
  /** Usage Trigger mode — click default; hover uses open control */
  trigger?: Array<"click" | "hover" | "contextMenu">
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  contentClassName?: string
}

function renderItems(
  items: DropdownMenuItemType[],
  opts: {
    onClick?: (info: { key: React.Key }) => void
    selectedKeys?: React.Key[]
  }
): React.ReactNode {
  return items.map((item) => {
    if (item.type === "divider") {
      return (
        <DropdownMenuPrimitive.Separator
          key={item.key}
          className="my-1 h-px bg-divider"
        />
      )
    }
    if (item.type === "group") {
      return (
        <DropdownMenuPrimitive.Group key={item.key}>
          {item.label ? (
            <DropdownMenuPrimitive.Label className="px-3 py-1 text-xs text-foreground-secondary">
              {item.label}
            </DropdownMenuPrimitive.Label>
          ) : null}
          {item.children
            ? renderItems(item.children, opts)
            : null}
        </DropdownMenuPrimitive.Group>
      )
    }
    if (item.children?.length) {
      return (
        <DropdownMenuPrimitive.Sub key={item.key}>
          <DropdownMenuPrimitive.SubTrigger
            disabled={item.disabled}
            className={cn(
              dropdownItemVariants({
                danger: !!item.danger,
                selected: opts.selectedKeys?.includes(item.key),
              }),
              "data-[state=open]:bg-muted"
            )}
          >
            {item.icon ? (
              <span className="inline-flex size-3.5 shrink-0 [&_svg]:size-3.5">
                {item.icon}
              </span>
            ) : null}
            <span className="flex-1">{item.label}</span>
            <Icon name="right" size="xs" className="ml-auto" aria-hidden />
          </DropdownMenuPrimitive.SubTrigger>
          <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.SubContent
              className={cn(dropdownContentVariants())}
              sideOffset={4}
            >
              {renderItems(item.children, opts)}
            </DropdownMenuPrimitive.SubContent>
          </DropdownMenuPrimitive.Portal>
        </DropdownMenuPrimitive.Sub>
      )
    }

    const selected = opts.selectedKeys?.includes(item.key)
    return (
      <DropdownMenuPrimitive.Item
        key={item.key}
        disabled={item.disabled}
        className={cn(
          dropdownItemVariants({ danger: !!item.danger, selected: !!selected })
        )}
        onSelect={() => {
          item.onClick?.()
          opts.onClick?.({ key: item.key })
        }}
      >
        {item.icon ? (
          <span className="inline-flex size-3.5 shrink-0 [&_svg]:size-3.5">
            {item.icon}
          </span>
        ) : null}
        <span className="flex-1">{item.label}</span>
        {selected ? (
          <Icon name="check" size="xs" className="text-primary" aria-hidden />
        ) : null}
      </DropdownMenuPrimitive.Item>
    )
  })
}

const Dropdown = ({
  children,
  menu,
  arrow = false,
  placement = "bottomLeft",
  trigger = ["click"],
  disabled = false,
  open,
  defaultOpen,
  onOpenChange,
  className,
  contentClassName,
}: DropdownProps) => {
  const { side, align } = placementToSide[placement]
  const [hoverOpen, setHoverOpen] = React.useState(false)
  const isHover = trigger.includes("hover")
  const isClick = trigger.includes("click") || trigger.length === 0

  const controlledOpen = open ?? (isHover && !isClick ? hoverOpen : undefined)

  const handleOpenChange = (next: boolean) => {
    if (isHover && !isClick) setHoverOpen(next)
    onOpenChange?.(next)
  }

  const triggerProps =
    isHover && !isClick
      ? {
          onMouseEnter: () => handleOpenChange(true),
          onMouseLeave: () => handleOpenChange(false),
        }
      : {}

  return (
    <DropdownMenuPrimitive.Root
      open={controlledOpen}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
      modal={false}
    >
      <DropdownMenuPrimitive.Trigger
        asChild
        disabled={disabled}
        className={className}
        {...triggerProps}
      >
        {React.isValidElement(children) ? (
          children
        ) : (
          <button type="button">{children}</button>
        )}
      </DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          side={side}
          align={align}
          sideOffset={4}
          className={cn(
            dropdownContentVariants({ arrow }),
            contentClassName
          )}
          onMouseEnter={
            isHover && !isClick ? () => handleOpenChange(true) : undefined
          }
          onMouseLeave={
            isHover && !isClick ? () => handleOpenChange(false) : undefined
          }
        >
          {menu?.items
            ? renderItems(menu.items, {
                onClick: menu.onClick,
                selectedKeys: menu.selectedKeys,
              })
            : null}
          {arrow ? (
            <DropdownMenuPrimitive.Arrow className="fill-background" />
          ) : null}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  )
}
Dropdown.displayName = "Dropdown"

/** Low-level primitives for custom menus */
const DropdownMenu = DropdownMenuPrimitive.Root
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger
const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content> &
    VariantProps<typeof dropdownContentVariants>
>(({ className, arrow, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(dropdownContentVariants({ arrow }), className)}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
))
DropdownMenuContent.displayName = "DropdownMenuContent"

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> &
    VariantProps<typeof dropdownItemVariants>
>(({ className, danger, selected, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      dropdownItemVariants({ danger: !!danger, selected: !!selected }),
      className
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = "DropdownMenuItem"

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("my-1 h-px bg-divider", className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = "DropdownMenuSeparator"

export {
  Dropdown,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  dropdownContentVariants,
  dropdownItemVariants,
}

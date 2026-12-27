import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Button — Ant Design Open Source kit (Figma page Button).
 * API shape: shadcn (cva + Slot). Visual tokens from COMPONENT_SET variants.
 *
 * Figma axes → props:
 *   Type → variant | Size → size | Shape → shape
 *   Danger → danger | Ghost → ghost | State=animating → loading
 *   hover/active → CSS | disabled → native disabled
 */
const buttonVariants = cva(
  [
    "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap",
    "text-sm font-normal leading-[22px] transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:border-border",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    "data-[loading=true]:pointer-events-none",
  ].join(" "),
  {
    variants: {
      variant: {
        /** Figma Type=primary */
        primary:
          "border border-transparent bg-primary text-primary-foreground hover:bg-primary-hover hover:border-primary-hover active:bg-primary-active active:border-primary-active",
        /** Figma Type=secondary (Default button) */
        secondary:
          "border border-border bg-background text-foreground hover:border-primary-hover hover:text-primary-hover active:border-primary-active active:text-primary-active",
        /** Figma Type=dashed */
        dashed:
          "border border-dashed border-border bg-background text-foreground hover:border-primary hover:text-primary",
        /** Figma Type=link */
        link: "border-0 bg-transparent text-primary underline-offset-4 hover:text-primary-hover disabled:bg-transparent",
        /** Figma Type=text */
        text: "border-0 bg-transparent text-foreground hover:bg-accent disabled:bg-transparent",
      },
      size: {
        /** Figma Size=small — h-22 · px-7 · text 14 */
        sm: "h-6 rounded-[4px] px-[7px] text-sm leading-[22px]",
        /** Figma Size=medium — h-32 · px-15 */
        default: "h-8 rounded-[6px] px-[15px]",
        /** Figma Size=large — h-40 · px-15 · text 16 */
        lg: "h-10 rounded-[8px] px-[15px] text-base leading-6",
      },
      shape: {
        /** Figma Shape=standard */
        default: "",
        /** Figma Shape=circle — icon-only */
        circle: "rounded-full aspect-square px-0",
        /** Figma Shape=square — icon-only */
        square: "aspect-square px-0",
      },
      danger: {
        true: "",
        false: "",
      },
      ghost: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // danger + filled-like (primary)
      {
        variant: "primary",
        danger: true,
        ghost: false,
        class:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive-hover hover:border-destructive",
      },
      // danger + secondary / dashed
      {
        variant: "secondary",
        danger: true,
        class:
          "border-destructive text-destructive hover:border-destructive-hover hover:text-destructive-hover",
      },
      {
        variant: "dashed",
        danger: true,
        class:
          "border-destructive text-destructive hover:border-destructive-hover hover:text-destructive-hover",
      },
      {
        variant: "link",
        danger: true,
        class: "text-destructive hover:text-destructive-hover",
      },
      {
        variant: "text",
        danger: true,
        class: "text-destructive hover:bg-accent hover:text-destructive-hover",
      },
      // ghost (transparent fill; Usage: complex / dark backgrounds)
      {
        variant: "primary",
        ghost: true,
        danger: false,
        class:
          "bg-transparent border-primary text-primary hover:bg-transparent hover:border-primary-hover hover:text-primary-hover disabled:bg-muted",
      },
      {
        variant: "secondary",
        ghost: true,
        class:
          "bg-transparent border-white text-white hover:border-primary-hover hover:text-primary-hover disabled:bg-transparent disabled:border-border",
      },
      {
        variant: "dashed",
        ghost: true,
        class:
          "bg-transparent border-dashed border-white text-white hover:border-primary-hover hover:text-primary-hover disabled:bg-transparent",
      },
      // icon-only size boxes (Figma circle/square medium = 32²)
      { shape: "circle", size: "sm", class: "h-6 w-6 px-0" },
      { shape: "circle", size: "default", class: "h-8 w-8 px-0" },
      { shape: "circle", size: "lg", class: "h-10 w-10 px-0" },
      { shape: "square", size: "sm", class: "h-6 w-6 px-0" },
      { shape: "square", size: "default", class: "h-8 w-8 px-0" },
      { shape: "square", size: "lg", class: "h-10 w-10 px-0" },
      // link/text: padding 0 (antd-like); medium height ~30
      { variant: "link", size: "sm", class: "h-6 px-[7px]" },
      { variant: "link", size: "default", class: "h-8 px-[15px]" },
      { variant: "link", size: "lg", class: "h-10 px-[15px]" },
      { variant: "text", size: "sm", class: "h-6 px-[7px]" },
      { variant: "text", size: "default", class: "h-8 px-[15px]" },
      { variant: "text", size: "lg", class: "h-10 px-[15px]" },
    ],
    defaultVariants: {
      variant: "secondary",
      size: "default",
      shape: "default",
      danger: false,
      ghost: false,
    },
  }
)

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Usage: loading spinner; maps Figma State=animating */
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      shape,
      danger = false,
      ghost = false,
      loading = false,
      asChild = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"
    const isDisabled = disabled || loading

    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            shape,
            danger: !!danger,
            ghost: !!ghost,
          }),
          className
        )}
        ref={ref}
        disabled={asChild ? undefined : isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        data-loading={loading ? "true" : undefined}
        data-danger={danger ? "true" : undefined}
        data-ghost={ghost ? "true" : undefined}
        {...props}
      >
        {loading ? <Icon name="loading" spin aria-hidden /> : null}
        {children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

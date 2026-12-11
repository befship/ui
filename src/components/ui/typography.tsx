import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Typography — Ant Design Open Source kit (Figma page Typography).
 * Compound API aligned with Ant Design Typography + shadcn patterns.
 *
 * Components frame:
 *   Text/Title, Text/Text (Hierarchy/Bullet/Editable/Copyable), Text/Paragraph
 */

const titleVariants = cva("scroll-m-20 text-foreground font-medium tracking-tight", {
  variants: {
    level: {
      /** ~38/46 kit showcase */
      1: "text-[38px] leading-[46px] font-medium",
      /** ~30/38 */
      2: "text-[30px] leading-[38px] font-medium",
      /** ~24/32 */
      3: "text-2xl leading-8 font-medium",
      /** ~20/28 */
      4: "text-xl leading-7 font-medium",
      /** Figma Text/Title default 16/24 w500 */
      5: "text-base leading-6 font-medium",
    },
  },
  defaultVariants: { level: 5 },
})

const textVariants = cva("text-sm leading-[22px]", {
  variants: {
    /** Figma Hierarchy */
    hierarchy: {
      primary: "text-foreground",
      secondary: "text-black/45",
      link: "text-primary hover:text-primary-hover cursor-pointer",
    },
    mark: { true: "bg-[#ffe58f] px-0.5", false: "" },
    code: {
      true: "rounded-[2px] border border-border bg-muted px-1 py-0.5 font-mono text-[85%]",
      false: "",
    },
    delete: { true: "line-through", false: "" },
    underline: { true: "underline underline-offset-2", false: "" },
    strong: { true: "font-semibold", false: "" },
    italic: { true: "italic", false: "" },
    disabled: { true: "text-muted-foreground cursor-not-allowed", false: "" },
    keyboard: {
      true: "rounded-[2px] border border-border bg-muted px-1.5 font-mono text-[90%] shadow-[inset_0_-1px_0_rgba(0,0,0,0.1)]",
      false: "",
    },
  },
  defaultVariants: {
    hierarchy: "primary",
  },
})

const paragraphVariants = cva("text-[13px] leading-[17px] text-[#333333]", {
  variants: {
    type: {
      default: "",
      secondary: "text-black/45",
      success: "text-[#52c41a]",
      warning: "text-[#faad14]",
      danger: "text-destructive",
    },
  },
  defaultVariants: { type: "default" },
})

type TitleLevel = 1 | 2 | 3 | 4 | 5

export interface TypographyTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof titleVariants> {
  level?: TitleLevel
  asChild?: boolean
}

const TypographyTitle = React.forwardRef<HTMLHeadingElement, TypographyTitleProps>(
  ({ className, level = 5, asChild = false, ...props }, ref) => {
    const classes = cn(titleVariants({ level }), className)
    if (asChild) {
      return <Slot ref={ref} className={classes} {...props} />
    }
    const shared = { ref, className: classes, ...props }
    switch (level) {
      case 1:
        return <h1 {...shared} />
      case 2:
        return <h2 {...shared} />
      case 3:
        return <h3 {...shared} />
      case 4:
        return <h4 {...shared} />
      default:
        return <h5 {...shared} />
    }
  }
)
TypographyTitle.displayName = "Typography.Title"

export interface TypographyTextProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof textVariants> {
  asChild?: boolean
  /** Figma Copyable */
  copyable?: boolean | { text?: string; onCopy?: () => void }
  /** Figma Bullet */
  bullet?: boolean
}

const TypographyText = React.forwardRef<HTMLSpanElement, TypographyTextProps>(
  (
    {
      className,
      hierarchy,
      mark,
      code,
      delete: del,
      underline,
      strong,
      italic,
      disabled,
      keyboard,
      copyable,
      bullet,
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = React.useState(false)
    const Comp = asChild ? Slot : "span"

    const onCopy = async () => {
      if (!copyable) return
      const text =
        typeof copyable === "object" && copyable.text != null
          ? copyable.text
          : typeof children === "string"
            ? children
            : (ref as React.RefObject<HTMLSpanElement | null>)?.current?.textContent ?? ""
      try {
        await navigator.clipboard.writeText(String(text))
        setCopied(true)
        if (typeof copyable === "object") copyable.onCopy?.()
        window.setTimeout(() => setCopied(false), 1500)
      } catch {
        /* ignore */
      }
    }

    return (
      <Comp
        ref={ref}
        className={cn(
          textVariants({
            hierarchy: disabled ? undefined : hierarchy,
            mark: !!mark,
            code: !!code,
            delete: !!del,
            underline: !!underline,
            strong: !!strong,
            italic: !!italic,
            disabled: !!disabled,
            keyboard: !!keyboard,
          }),
          bullet && "inline-flex items-start gap-2",
          className
        )}
        {...props}
      >
        {bullet ? <span aria-hidden className="select-none">•</span> : null}
        {children}
        {copyable ? (
          <button
            type="button"
            className="ml-1 inline-flex align-middle text-primary hover:text-primary-hover"
            aria-label={copied ? "Copied" : "Copy"}
            onClick={onCopy}
          >
            {copied ? (
              <Icon name="check" size="sm" />
            ) : (
              <Icon name="copy" size="sm" />
            )}
          </button>
        ) : null}
      </Comp>
    )
  }
)
TypographyText.displayName = "Typography.Text"

export interface TypographyParagraphProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof paragraphVariants> {
  asChild?: boolean
  ellipsis?: boolean | { rows?: number }
}

const TypographyParagraph = React.forwardRef<
  HTMLParagraphElement,
  TypographyParagraphProps
>(({ className, type, ellipsis, asChild = false, style, ...props }, ref) => {
  const Comp = asChild ? Slot : "p"
  const rows = typeof ellipsis === "object" ? ellipsis.rows ?? 1 : ellipsis ? 1 : undefined

  return (
    <Comp
      ref={ref}
      className={cn(
        paragraphVariants({ type }),
        rows != null && "overflow-hidden",
        className
      )}
      style={
        rows != null
          ? {
              ...style,
              display: "-webkit-box",
              WebkitLineClamp: rows,
              WebkitBoxOrient: "vertical",
            }
          : style
      }
      {...props}
    />
  )
})
TypographyParagraph.displayName = "Typography.Paragraph"

export interface TypographyLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean
}

const TypographyLink = React.forwardRef<HTMLAnchorElement, TypographyLinkProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "a"
    return (
      <Comp
        ref={ref}
        className={cn(
          "text-sm leading-[22px] text-primary hover:text-primary-hover transition-colors",
          className
        )}
        {...props}
      />
    )
  }
)
TypographyLink.displayName = "Typography.Link"

export const Typography = {
  Title: TypographyTitle,
  Text: TypographyText,
  Paragraph: TypographyParagraph,
  Link: TypographyLink,
}

export {
  titleVariants,
  textVariants,
  paragraphVariants,
  TypographyTitle,
  TypographyText,
  TypographyParagraph,
  TypographyLink,
}

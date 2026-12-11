import * as React from "react"
import { ArrowLeft } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * PageHeader — Ant Design Open Source kit (Figma page PageHeader).
 * Composition slots from COMPONENT_SET `Page-Header` + `Components/Heading-Left`.
 *
 * Figma axes → props:
 *   Breadcrumb → breadcrumb | Extra → extra | Content → children | Tabs → footer
 *   Back Button → onBack / backIcon | Avatar → avatar | Subtitle → subTitle | Tag → tags
 *   Usage white background mode → ghost=false
 */

export interface PageHeaderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode
  subTitle?: React.ReactNode
  /** Figma Back Button */
  onBack?: (e: React.MouseEvent<HTMLButtonElement>) => void
  backIcon?: React.ReactNode
  /** Figma Avatar */
  avatar?: React.ReactNode
  /** Figma Tag */
  tags?: React.ReactNode
  /** Figma Extra */
  extra?: React.ReactNode
  /** Figma Breadcrumb */
  breadcrumb?: React.ReactNode
  /** Figma Tabs / footer area */
  footer?: React.ReactNode
  /**
   * Usage: default transparent (`ghost`); set `false` for white background mode.
   * Kit sticker sheets often show white fill — prefer Usage as default.
   */
  ghost?: boolean
}

const PageHeader = React.forwardRef<HTMLElement, PageHeaderProps>(
  (
    {
      className,
      title,
      subTitle,
      onBack,
      backIcon,
      avatar,
      tags,
      extra,
      breadcrumb,
      footer,
      ghost = true,
      children,
      ...props
    },
    ref
  ) => {
    const headingId = React.useId()

    return (
      <header
        ref={ref}
        className={cn(
          "box-border px-6 py-4",
          ghost ? "bg-transparent" : "bg-background",
          className
        )}
        aria-labelledby={title != null ? headingId : undefined}
        {...props}
      >
        {breadcrumb ? <div className="mb-2">{breadcrumb}</div> : null}

        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            {onBack ? (
              <button
                type="button"
                aria-label="Back"
                onClick={onBack}
                className={cn(
                  "inline-flex size-4 shrink-0 items-center justify-center text-foreground",
                  "hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                )}
              >
                {backIcon ?? <ArrowLeft className="size-4" aria-hidden />}
              </button>
            ) : null}

            {avatar ? <div className="shrink-0">{avatar}</div> : null}

            <div className="flex min-w-0 flex-wrap items-center gap-3">
              {title != null ? (
                <h1
                  id={headingId}
                  className="m-0 truncate text-xl font-medium leading-7 text-foreground"
                >
                  {title}
                </h1>
              ) : null}
              {subTitle != null ? (
                <span className="truncate text-sm font-normal leading-[22px] text-foreground-secondary">
                  {subTitle}
                </span>
              ) : null}
              {tags ? <span className="inline-flex items-center gap-2">{tags}</span> : null}
            </div>
          </div>

          {extra ? (
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
              {extra}
            </div>
          ) : null}
        </div>

        {children ? <div className="mt-4">{children}</div> : null}
        {footer ? <div className="mt-4">{footer}</div> : null}
      </header>
    )
  }
)
PageHeader.displayName = "PageHeader"

export { PageHeader }

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Breadcrumb — Ant Design Open Source kit (Figma page Breadcrumb).
 * API shape: shadcn-like. Visual tokens from COMPONENT_SET `Breadcrumb` + `Components/Link`.
 *
 * Figma axes → props:
 *   Count → items length | Link Icon/Current/Dropdown → item.icon / current / menu
 *   Usage separator → separator
 */

export type BreadcrumbItemType = {
  key?: React.Key
  title?: React.ReactNode
  href?: string
  path?: string
  icon?: React.ReactNode
  /** Figma Dropdown=true — trailing caret; optional overlay menu */
  menu?: {
    items: Array<{
      key: React.Key
      label: React.ReactNode
      onClick?: () => void
      disabled?: boolean
    }>
  }
  onClick?: (e: React.MouseEvent) => void
  className?: string
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items?: BreadcrumbItemType[]
  /** Usage: customized separator (default `/`) */
  separator?: React.ReactNode
  /** Max visible items; collapses middle with `…` when exceeded (Figma Count=4+) */
  maxItems?: number
  itemRender?: (
    item: BreadcrumbItemType,
    params: { index: number; items: BreadcrumbItemType[]; isLast: boolean }
  ) => React.ReactNode
}

function DefaultLink({
  href,
  className,
  children,
  onClick,
  current,
}: {
  href?: string
  className?: string
  children: React.ReactNode
  onClick?: React.MouseEventHandler
  current?: boolean
}) {
  if (href && !current) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }
  return (
    <span
      className={className}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
    >
      {children}
    </span>
  )
}

const BreadcrumbLink = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & {
    href?: string
    current?: boolean
    icon?: React.ReactNode
    dropdown?: boolean
  }
>(({ className, href, current, icon, dropdown, children, onClick, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex h-[22px] items-center gap-1 text-sm font-normal leading-[22px]",
        current ? "text-foreground" : "text-foreground-secondary hover:text-primary",
        className
      )}
      {...props}
    >
      <DefaultLink
        href={href}
        current={current}
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-1",
          !current && href ? "cursor-pointer" : undefined
        )}
      >
        {icon ? (
          <span className="inline-flex size-[14px] shrink-0 items-center justify-center [&_svg]:size-[14px]">
            {icon}
          </span>
        ) : null}
        {children}
      </DefaultLink>
      {dropdown ? (
        <ChevronDown className="size-2.5 shrink-0 opacity-70" aria-hidden />
      ) : null}
    </span>
  )
})
BreadcrumbLink.displayName = "BreadcrumbLink"

const BreadcrumbSeparator = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement>
>(({ className, children = "/", ...props }, ref) => (
  <li
    ref={ref}
    role="presentation"
    aria-hidden
    className={cn(
      "mx-2 inline-flex h-[22px] items-center text-sm leading-[22px] text-foreground-secondary",
      className
    )}
    {...props}
  >
    {children}
  </li>
))
BreadcrumbSeparator.displayName = "BreadcrumbSeparator"

function collapseItems(
  items: BreadcrumbItemType[],
  maxItems: number
): BreadcrumbItemType[] {
  if (items.length <= maxItems) return items
  // Keep first, ellipsis, last (maxItems-1) — matches Figma Count=4+ pattern
  const keepEnd = Math.max(1, maxItems - 2)
  return [
    items[0],
    { key: "__ellipsis__", title: "…" },
    ...items.slice(items.length - keepEnd),
  ]
}

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  (
    {
      className,
      items,
      separator = "/",
      maxItems,
      itemRender,
      children,
      ...props
    },
    ref
  ) => {
    const list = React.useMemo(() => {
      if (!items) return null
      return maxItems ? collapseItems(items, maxItems) : items
    }, [items, maxItems])

    return (
      <nav
        ref={ref}
        aria-label="breadcrumb"
        className={cn("text-sm leading-[22px]", className)}
        {...props}
      >
        <ol className="m-0 flex list-none flex-wrap items-center p-0">
          {list
            ? list.map((item, index) => {
                const isLast = index === list.length - 1
                const key = item.key ?? index
                const content = itemRender
                  ? itemRender(item, { index, items: list, isLast })
                  : (
                      <BreadcrumbLink
                        href={item.href ?? item.path}
                        current={isLast}
                        icon={item.icon}
                        dropdown={!!item.menu}
                        onClick={item.onClick}
                        className={item.className}
                      >
                        {item.title}
                      </BreadcrumbLink>
                    )

                return (
                  <React.Fragment key={key}>
                    {index > 0 ? (
                      <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
                    ) : null}
                    <li className="inline-flex items-center">{content}</li>
                  </React.Fragment>
                )
              })
            : children}
        </ol>
      </nav>
    )
  }
)
Breadcrumb.displayName = "Breadcrumb"

const BreadcrumbItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement> & {
    href?: string
    icon?: React.ReactNode
    dropdown?: boolean
  }
>(({ className, href, icon, dropdown, children, onClick, ...props }, ref) => (
  <li ref={ref} className={cn("inline-flex items-center", className)} {...props}>
    <BreadcrumbLink href={href} icon={icon} dropdown={dropdown} onClick={onClick}>
      {children}
    </BreadcrumbLink>
  </li>
))
BreadcrumbItem.displayName = "BreadcrumbItem"

type BreadcrumbCompound = typeof Breadcrumb & {
  Item: typeof BreadcrumbItem
  Separator: typeof BreadcrumbSeparator
  Link: typeof BreadcrumbLink
}

const BreadcrumbExport = Breadcrumb as BreadcrumbCompound
BreadcrumbExport.Item = BreadcrumbItem
BreadcrumbExport.Separator = BreadcrumbSeparator
BreadcrumbExport.Link = BreadcrumbLink

export {
  BreadcrumbExport as Breadcrumb,
  BreadcrumbItem,
  BreadcrumbSeparator,
  BreadcrumbLink,
}

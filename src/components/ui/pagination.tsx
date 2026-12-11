import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
} from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination — Ant Design Open Source kit (Figma page Pagination).
 * API shape: shadcn-like. Visual from `Pagination` + Pagination-Item / Prev / Next / Ellipsis.
 *
 * Figma axes → props:
 *   Size medium/small → size default/sm
 *   Total-text → showTotal | Options boolean → showSizeChanger
 *   State disabled → disabled | Active/Hovered → CSS / aria-current
 */

const paginationItemVariants = cva(
  [
    "inline-flex items-center justify-center rounded-[2px] border text-sm leading-[22px]",
    "select-none transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    "disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:border-border",
  ].join(" "),
  {
    variants: {
      size: {
        /** Figma Size=medium — 32² */
        default: "h-8 min-w-8 px-[7px]",
        /** Figma Size=small — 24² (mini) */
        sm: "h-6 min-w-6 px-2 border-transparent bg-transparent",
      },
      active: {
        true: "border-primary font-medium text-primary",
        false:
          "border-border bg-background text-foreground hover:border-primary hover:text-primary",
      },
    },
    compoundVariants: [
      {
        size: "sm",
        active: false,
        class: "hover:border-transparent hover:bg-transparent hover:text-primary",
      },
      {
        size: "sm",
        active: true,
        class: "border-primary bg-transparent",
      },
    ],
    defaultVariants: {
      size: "default",
      active: false,
    },
  }
)

export type PaginationSize = NonNullable<
  VariantProps<typeof paginationItemVariants>["size"]
>

export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  current?: number
  defaultCurrent?: number
  total?: number
  pageSize?: number
  defaultPageSize?: number
  /** Figma Size */
  size?: PaginationSize
  disabled?: boolean
  /** Usage: Simple mode — `current / totalPages` */
  simple?: boolean
  /** Figma Total-text */
  showTotal?: boolean | ((total: number, range: [number, number]) => React.ReactNode)
  /** Figma Options boolean — page size select */
  showSizeChanger?: boolean
  pageSizeOptions?: number[]
  /** Usage: Jumper */
  showQuickJumper?: boolean
  onChange?: (page: number, pageSize: number) => void
  onShowSizeChange?: (current: number, size: number) => void
  itemRender?: (
    page: number,
    type: "page" | "prev" | "next" | "jump-prev" | "jump-next",
    originalElement: React.ReactNode
  ) => React.ReactNode
}

function rangeOf(current: number, pageSize: number, total: number): [number, number] {
  if (total === 0) return [0, 0]
  const start = (current - 1) * pageSize + 1
  const end = Math.min(current * pageSize, total)
  return [start, end]
}

function buildPages(current: number, totalPages: number): Array<number | "jump-prev" | "jump-next"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }
  const pages: Array<number | "jump-prev" | "jump-next"> = [1]
  if (current > 4) pages.push("jump-prev")
  const start = Math.max(2, current - 2)
  const end = Math.min(totalPages - 1, current + 2)
  for (let p = start; p <= end; p++) pages.push(p)
  if (current < totalPages - 3) pages.push("jump-next")
  pages.push(totalPages)
  return pages
}

const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      className,
      current: currentProp,
      defaultCurrent = 1,
      total = 0,
      pageSize: pageSizeProp,
      defaultPageSize = 10,
      size = "default",
      disabled = false,
      simple = false,
      showTotal,
      showSizeChanger = false,
      pageSizeOptions = [10, 20, 50, 100],
      showQuickJumper = false,
      onChange,
      onShowSizeChange,
      itemRender,
      ...props
    },
    ref
  ) => {
    const [innerCurrent, setInnerCurrent] = React.useState(defaultCurrent)
    const [innerPageSize, setInnerPageSize] = React.useState(defaultPageSize)
    const [jumper, setJumper] = React.useState("")

    const pageSize = pageSizeProp ?? innerPageSize
    const totalPages = Math.max(1, Math.ceil(total / pageSize) || 1)
    const current = Math.min(
      Math.max(1, currentProp ?? innerCurrent),
      totalPages
    )

    const go = (page: number, nextSize = pageSize) => {
      const next = Math.min(Math.max(1, page), Math.max(1, Math.ceil(total / nextSize) || 1))
      if (currentProp === undefined) setInnerCurrent(next)
      onChange?.(next, nextSize)
    }

    const changeSize = (nextSize: number) => {
      if (pageSizeProp === undefined) setInnerPageSize(nextSize)
      onShowSizeChange?.(current, nextSize)
      go(1, nextSize)
    }

    const gap = size === "sm" ? "gap-0" : "gap-2"

    const renderItem = (
      page: number,
      type: "page" | "prev" | "next" | "jump-prev" | "jump-next",
      el: React.ReactNode
    ) => (itemRender ? itemRender(page, type, el) : el)

    if (simple) {
      return (
        <nav
          ref={ref}
          role="navigation"
          aria-label="pagination"
          className={cn(
            "inline-flex items-center gap-2 text-sm text-foreground",
            disabled && "pointer-events-none opacity-50",
            className
          )}
          {...props}
        >
          <button
            type="button"
            aria-label="Previous page"
            disabled={disabled || current <= 1}
            className={cn(paginationItemVariants({ size, active: false }))}
            onClick={() => go(current - 1)}
          >
            {renderItem(current - 1, "prev", <ChevronLeft className="size-3" />)}
          </button>
          <span className="tabular-nums">
            {current} / {totalPages}
          </span>
          <button
            type="button"
            aria-label="Next page"
            disabled={disabled || current >= totalPages}
            className={cn(paginationItemVariants({ size, active: false }))}
            onClick={() => go(current + 1)}
          >
            {renderItem(current + 1, "next", <ChevronRight className="size-3" />)}
          </button>
        </nav>
      )
    }

    const pages = buildPages(current, totalPages)
    const totalNode =
      typeof showTotal === "function"
        ? showTotal(total, rangeOf(current, pageSize, total))
        : showTotal
          ? `Total ${total} items`
          : null

    return (
      <nav
        ref={ref}
        role="navigation"
        aria-label="pagination"
        className={cn(
          "inline-flex flex-wrap items-center text-sm",
          showTotal ? "gap-4" : gap,
          disabled && "pointer-events-none",
          className
        )}
        {...props}
      >
        {totalNode ? (
          <span className="text-foreground leading-8">{totalNode}</span>
        ) : null}

        <ul className={cn("m-0 flex list-none items-center p-0", gap)}>
          <li>
            <button
              type="button"
              aria-label="Previous page"
              disabled={disabled || current <= 1}
              className={cn(paginationItemVariants({ size, active: false }))}
              onClick={() => go(current - 1)}
            >
              {renderItem(
                current - 1,
                "prev",
                <ChevronLeft className="size-3" aria-hidden />
              )}
            </button>
          </li>

          {pages.map((p, i) => {
            if (p === "jump-prev" || p === "jump-next") {
              const target = p === "jump-prev" ? current - 5 : current + 5
              const icon =
                p === "jump-prev" ? (
                  <ChevronsLeft className="size-3" />
                ) : (
                  <ChevronsRight className="size-3" />
                )
              return (
                <li key={`${p}-${i}`}>
                  <button
                    type="button"
                    aria-label={p === "jump-prev" ? "Previous 5 pages" : "Next 5 pages"}
                    disabled={disabled}
                    className={cn(
                      "group relative inline-flex items-center justify-center text-muted-foreground",
                      size === "sm" ? "h-6 min-w-6" : "h-8 min-w-8",
                      "hover:text-primary"
                    )}
                    onClick={() => go(target)}
                  >
                    <MoreHorizontal className="size-3.5 group-hover:opacity-0" />
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      {renderItem(target, p, icon)}
                    </span>
                  </button>
                </li>
              )
            }

            const active = p === current
            const el = (
              <button
                type="button"
                aria-label={`Page ${p}`}
                aria-current={active ? "page" : undefined}
                disabled={disabled}
                className={cn(
                  paginationItemVariants({ size, active }),
                  disabled && !active && "bg-muted text-muted-foreground"
                )}
                onClick={() => go(p)}
              >
                {p}
              </button>
            )
            return <li key={p}>{renderItem(p, "page", el)}</li>
          })}

          <li>
            <button
              type="button"
              aria-label="Next page"
              disabled={disabled || current >= totalPages}
              className={cn(paginationItemVariants({ size, active: false }))}
              onClick={() => go(current + 1)}
            >
              {renderItem(
                current + 1,
                "next",
                <ChevronRight className="size-3" aria-hidden />
              )}
            </button>
          </li>
        </ul>

        {showSizeChanger ? (
          <label className="inline-flex items-center gap-2 text-foreground">
            <select
              className={cn(
                "rounded-[2px] border border-border bg-background px-2 text-sm outline-none",
                size === "sm" ? "h-6" : "h-8",
                "focus-visible:ring-2 focus-visible:ring-primary/40"
              )}
              disabled={disabled}
              value={pageSize}
              onChange={(e) => changeSize(Number(e.target.value))}
              aria-label="Page size"
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt} / page
                </option>
              ))}
            </select>
          </label>
        ) : null}

        {showQuickJumper ? (
          <label className="inline-flex items-center gap-2 text-foreground">
            Go to
            <input
              type="text"
              inputMode="numeric"
              disabled={disabled}
              value={jumper}
              onChange={(e) => setJumper(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && jumper) {
                  go(Number(jumper))
                  setJumper("")
                }
              }}
              onBlur={() => {
                if (jumper) {
                  go(Number(jumper))
                  setJumper("")
                }
              }}
              className={cn(
                "w-12 rounded-[2px] border border-border bg-background px-2 text-center text-sm outline-none",
                size === "sm" ? "h-6" : "h-8",
                "focus-visible:ring-2 focus-visible:ring-primary/40"
              )}
              aria-label="Jump to page"
            />
          </label>
        ) : null}
      </nav>
    )
  }
)
Pagination.displayName = "Pagination"

export { Pagination, paginationItemVariants }

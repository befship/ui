import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Descriptions — Ant Design Open Source kit (Figma page Descriptions).
 * Visual from COMPONENT_SET Descriptions (57591:1075).
 * API shape: Ant Design Descriptions.
 *
 * Figma axes → props:
 *   Layout horizontal|vertical → layout
 *   Size large|medium|small → size default|middle|small
 *   Title / Extra / Bordered → title | extra | bordered
 *   Col-Span → Descriptions.Item span
 */

type DescriptionsSize = "default" | "middle" | "small"
type DescriptionsLayout = "horizontal" | "vertical"

const descriptionsSizeFromFigma = {
  large: "default",
  medium: "middle",
  small: "small",
} as const

const descriptionsCellVariants = cva("box-border text-sm leading-[22px] text-foreground", {
  variants: {
    size: {
      /** Figma large → Ant default: py-4 px-6 */
      default: "px-6 py-4",
      /** Figma medium → Ant middle: py-3 px-6 */
      middle: "px-6 py-3",
      /** Figma small → Ant small: py-2 px-4 */
      small: "px-4 py-2",
    },
    role: {
      label: "bg-[#fafafa] font-normal text-foreground",
      content: "bg-background font-normal",
    },
  },
  defaultVariants: {
    size: "default",
    role: "content",
  },
})

const descriptionsItemPlainVariants = cva("", {
  variants: {
    size: {
      default: "pb-4",
      middle: "pb-3",
      small: "pb-2",
    },
    layout: {
      horizontal: "",
      vertical: "flex flex-col",
    },
  },
  defaultVariants: {
    size: "default",
    layout: "horizontal",
  },
})

export interface DescriptionsItemProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "content"> {
  label?: React.ReactNode
  /** Column span within the row (default 1) */
  span?: number
  labelStyle?: React.CSSProperties
  contentStyle?: React.CSSProperties
  children?: React.ReactNode
}

type DescriptionsItemElement = React.ReactElement<
  DescriptionsItemProps,
  typeof DescriptionsItem
>

function isDescriptionsItem(
  child: React.ReactNode
): child is DescriptionsItemElement {
  return React.isValidElement(child) && child.type === DescriptionsItem
}

const DescriptionsItem = React.forwardRef<HTMLTableCellElement, DescriptionsItemProps>(
  ({ children }, _ref) => {
    // Marker only — parent Descriptions packs/renders items.
    return <>{children}</>
  }
)
DescriptionsItem.displayName = "Descriptions.Item"

export interface DescriptionsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof descriptionsItemPlainVariants> {
  title?: React.ReactNode
  extra?: React.ReactNode
  bordered?: boolean
  /** Columns per row (responsive object simplified to number) */
  column?: number
  /** Ant size: Figma large→default, medium→middle, small→small */
  size?: DescriptionsSize
  layout?: DescriptionsLayout
  /** Append colon after label when not bordered (default true) */
  colon?: boolean
  children?: React.ReactNode
}

interface NormalizedItem {
  key: React.Key
  label?: React.ReactNode
  children?: React.ReactNode
  span: number
  labelStyle?: React.CSSProperties
  contentStyle?: React.CSSProperties
  className?: string
}

function normalizeItems(children: React.ReactNode): NormalizedItem[] {
  const items: NormalizedItem[] = []
  React.Children.forEach(children, (child, index) => {
    if (!isDescriptionsItem(child)) return
    const props = child.props
    items.push({
      key: child.key ?? index,
      label: props.label,
      children: props.children,
      span: Math.max(1, props.span ?? 1),
      labelStyle: props.labelStyle,
      contentStyle: props.contentStyle,
      className: props.className,
    })
  })
  return items
}

function packRows(items: NormalizedItem[], column: number): NormalizedItem[][] {
  const rows: NormalizedItem[][] = []
  let row: NormalizedItem[] = []
  let filled = 0

  items.forEach((item, index) => {
    let span = Math.min(item.span, column)
    if (filled + span > column) {
      if (row.length) {
        // Fill remaining of previous row by expanding last item
        const rest = column - filled
        if (rest > 0 && row.length) {
          row[row.length - 1] = {
            ...row[row.length - 1],
            span: row[row.length - 1].span + rest,
          }
        }
        rows.push(row)
      }
      row = []
      filled = 0
    }

    // Last item fills remaining columns (Ant Design behavior)
    const isLast = index === items.length - 1
    if (isLast && filled + span < column) {
      span = column - filled
    }

    row.push({ ...item, span })
    filled += span

    if (filled >= column) {
      rows.push(row)
      row = []
      filled = 0
    }
  })

  if (row.length) {
    const rest = column - filled
    if (rest > 0) {
      row[row.length - 1] = {
        ...row[row.length - 1],
        span: row[row.length - 1].span + rest,
      }
    }
    rows.push(row)
  }

  return rows
}

function LabelText({
  label,
  colon,
}: {
  label?: React.ReactNode
  colon: boolean
}) {
  if (label == null) return null
  return (
    <>
      {label}
      {colon ? ":" : null}
    </>
  )
}

const DescriptionsRoot = React.forwardRef<HTMLDivElement, DescriptionsProps>(
  (
    {
      className,
      title,
      extra,
      bordered = false,
      column = 3,
      size = "default",
      layout = "horizontal",
      colon = true,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedColumn = Math.max(1, column)
    const items = normalizeItems(children)
    const rows = packRows(items, resolvedColumn)

    return (
      <div
        ref={ref}
        className={cn("box-border text-sm leading-[22px] text-foreground", className)}
        {...props}
      >
          {(title != null || extra != null) && (
            <div className="mb-5 flex items-center justify-between gap-4">
              {title != null ? (
                <div className="text-base font-bold leading-6 text-foreground">
                  {title}
                </div>
              ) : (
                <span />
              )}
              {extra != null ? (
                <div className="ml-auto shrink-0">{extra}</div>
              ) : null}
            </div>
          )}

          {bordered ? (
            <div className="overflow-x-auto rounded-[8px] border border-[#f0f0f0]">
              {/*
                Use table-auto (not fixed): with column=3 → 6 cells, table-fixed +
                w-[1%] labels crush nowrap text so it paints over neighboring values.
              */}
              <table className="w-full border-collapse">
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-[#f0f0f0] last:border-b-0">
                      {row.map((item) => {
                        if (layout === "vertical") {
                          return (
                            <td
                              key={item.key}
                              colSpan={item.span}
                              className="border-r border-[#f0f0f0] p-0 align-top last:border-r-0"
                            >
                              <div
                                className={cn(
                                  descriptionsCellVariants({ size, role: "label" }),
                                  "border-b border-[#f0f0f0] whitespace-nowrap"
                                )}
                                style={item.labelStyle}
                              >
                                {item.label}
                              </div>
                              <div
                                className={cn(
                                  descriptionsCellVariants({ size, role: "content" }),
                                  "min-w-0 break-words",
                                  item.className
                                )}
                                style={item.contentStyle}
                              >
                                {item.children}
                              </div>
                            </td>
                          )
                        }

                        return (
                          <React.Fragment key={item.key}>
                            <th
                              className={cn(
                                descriptionsCellVariants({ size, role: "label" }),
                                "w-px whitespace-nowrap border-r border-[#f0f0f0] text-left font-normal"
                              )}
                              style={item.labelStyle}
                            >
                              {item.label}
                            </th>
                            <td
                              colSpan={Math.max(1, item.span * 2 - 1)}
                              className={cn(
                                descriptionsCellVariants({ size, role: "content" }),
                                "min-w-0 break-words border-r border-[#f0f0f0] last:border-r-0",
                                item.className
                              )}
                              style={item.contentStyle}
                            >
                              {item.children}
                            </td>
                          </React.Fragment>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="w-full">
              {rows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className={cn(
                    "flex flex-wrap",
                    rowIndex < rows.length - 1 &&
                      (size === "small"
                        ? "mb-2"
                        : size === "middle"
                          ? "mb-3"
                          : "mb-4")
                  )}
                >
                  {row.map((item) => {
                    const widthPct = (item.span / resolvedColumn) * 100
                    return (
                      <div
                        key={item.key}
                        className={cn(
                          descriptionsItemPlainVariants({ size, layout }),
                          item.className
                        )}
                        style={{ width: `${widthPct}%` }}
                      >
                        {layout === "vertical" ? (
                          <>
                            <div
                              className="mb-1 text-sm leading-[22px] text-foreground-secondary"
                              style={item.labelStyle}
                            >
                              <LabelText label={item.label} colon={colon} />
                            </div>
                            <div
                              className="text-sm leading-[22px] text-foreground"
                              style={item.contentStyle}
                            >
                              {item.children}
                            </div>
                          </>
                        ) : (
                          <div className="flex">
                            <div
                              className="mr-2 inline-flex shrink-0 items-baseline text-sm leading-[22px] text-foreground-secondary after:content-['']"
                              style={item.labelStyle}
                            >
                              <LabelText label={item.label} colon={colon} />
                            </div>
                            <div
                              className="min-w-0 flex-1 text-sm leading-[22px] text-foreground"
                              style={item.contentStyle}
                            >
                              {item.children}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
    )
  }
)
DescriptionsRoot.displayName = "Descriptions"

const Descriptions = Object.assign(DescriptionsRoot, {
  Item: DescriptionsItem,
})

export {
  Descriptions,
  DescriptionsItem,
  descriptionsCellVariants,
  descriptionsItemPlainVariants,
  descriptionsSizeFromFigma,
}

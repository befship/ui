import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * List — Ant Design Open Source kit (Figma page List).
 * API shape: Ant Design List. Visual from List + List-Item/Basic|Advanced + List-Item-Action.
 *
 * Figma axes → props:
 *   List Size medium|small|large → size default|small|large
 *   Header / Footer / Load More → header / footer / loadMore
 *   List-Item/Basic Size → item padding
 *   List-Item/Advanced Item Layout + Actions → itemLayout / actions
 *   List-Item-Action Items|Icon|separator → actions rendering
 */

export type ListSize = "default" | "small" | "large"
export type ListItemLayout = "horizontal" | "vertical"

const listVariants = cva(
  "box-border text-[14px] leading-[22px] text-foreground",
  {
    variants: {
      bordered: {
        true: "rounded-[2px] border border-solid border-[#f0f0f0]",
        false: "border-0",
      },
      size: {
        small: "",
        default: "",
        large: "",
      },
    },
    defaultVariants: {
      bordered: false,
      size: "default",
    },
  }
)

const listItemVariants = cva(
  "box-border flex bg-white text-[14px] leading-[22px] text-foreground",
  {
    variants: {
      size: {
        /** Figma small: pad 16/8 */
        small: "px-4 py-2",
        /** Figma medium: pad 24/12 */
        default: "px-6 py-3",
        /** Figma large: pad 24/16 */
        large: "px-6 py-4",
      },
      split: {
        true: "border-0 border-b border-solid border-[#f0f0f0] last:border-b-0",
        false: "border-0",
      },
      itemLayout: {
        horizontal: "flex-row items-center",
        vertical: "flex-col items-stretch",
      },
    },
    defaultVariants: {
      size: "default",
      split: true,
      itemLayout: "horizontal",
    },
  }
)

const listHeaderFooterVariants = cva(
  "box-border bg-white text-[14px] leading-[22px] text-foreground",
  {
    variants: {
      size: {
        small: "px-4 py-2",
        default: "px-6 py-3",
        large: "px-6 py-4",
      },
      bordered: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      bordered: false,
    },
  }
)

export type ListGridType = {
  gutter?: number | [number, number]
  column?: number
  xs?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
  xxl?: number
}

export interface ListProps<T = unknown>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof listVariants> {
  size?: ListSize
  header?: React.ReactNode
  footer?: React.ReactNode
  loadMore?: React.ReactNode
  loading?: boolean
  bordered?: boolean
  /** Figma split via List-Item INNER_SHADOW #f0f0f0 — default true */
  split?: boolean
  dataSource?: T[]
  renderItem?: (item: T, index: number) => React.ReactNode
  /** Figma List-Item/Advanced Item Layout */
  itemLayout?: ListItemLayout
  grid?: ListGridType
  rowKey?: string | ((item: T, index: number) => React.Key)
  children?: React.ReactNode
  locale?: { emptyText?: React.ReactNode }
}

type ListContextValue = {
  size: ListSize
  split: boolean
  itemLayout: ListItemLayout
  grid?: ListGridType
}

const ListContext = React.createContext<ListContextValue | null>(null)

function useListContext() {
  return React.useContext(ListContext)
}

function resolveGutter(gutter?: number | [number, number]): [number, number] {
  if (gutter == null) return [0, 0]
  if (Array.isArray(gutter)) return [gutter[0] ?? 0, gutter[1] ?? gutter[0] ?? 0]
  return [gutter, gutter]
}

function ListSkeleton({ size }: { size: ListSize }) {
  const pad =
    size === "small" ? "px-4 py-2" : size === "large" ? "px-6 py-4" : "px-6 py-3"
  const bar = "mb-2 h-3 rounded-sm bg-[#f2f2f2] last:mb-0"
  return (
    <div className="bg-white" aria-busy aria-live="polite">
      {[0, 1, 2].map((i) => (
        <div key={i} className={cn(pad, "border-b border-solid border-[#f0f0f0]")}>
          <div className={cn(bar, "w-[40%]")} />
          <div className={cn(bar, "w-full")} />
          <div className={cn(bar, "w-[70%]")} />
        </div>
      ))}
    </div>
  )
}

export interface ListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  actions?: React.ReactNode[]
  extra?: React.ReactNode
  children?: React.ReactNode
}

const ListItem = React.forwardRef<HTMLDivElement, ListItemProps>(
  ({ className, actions, extra, children, ...props }, ref) => {
    const ctx = useListContext()
    const size = ctx?.size ?? "default"
    const split = ctx?.split ?? true
    const itemLayout = ctx?.itemLayout ?? "horizontal"
    const inGrid = !!ctx?.grid

    const actionNodes =
      actions && actions.length > 0 ? (
        <ul
          className={cn(
            "m-0 flex list-none items-center p-0",
            itemLayout === "vertical" ? "mt-3 gap-2" : "ml-4 gap-2"
          )}
        >
          {actions.map((action, index) => (
            <React.Fragment key={index}>
              {index > 0 ? (
                <li
                  aria-hidden
                  className="mx-0 h-[14px] w-px shrink-0 self-center bg-[rgba(0,0,0,0.06)]"
                />
              ) : null}
              <li className="m-0 inline-flex items-center text-[14px] leading-[22px] text-primary">
                {action}
              </li>
            </React.Fragment>
          ))}
        </ul>
      ) : null

    const main = (
      <div
        className={cn(
          "flex min-w-0 flex-1",
          itemLayout === "vertical" ? "flex-col" : "flex-row items-center"
        )}
      >
        <div className="min-w-0 flex-1">{children}</div>
        {itemLayout === "vertical" ? actionNodes : null}
      </div>
    )

    return (
      <div
        ref={ref}
        className={cn(
          listItemVariants({
            size: inGrid ? "default" : size,
            split: inGrid ? false : split,
            itemLayout: "horizontal",
          }),
          inGrid && "h-full border border-solid border-[#f0f0f0]",
          className
        )}
        {...props}
      >
        {main}
        {extra != null ? (
          <div
            className={cn(
              "shrink-0",
              itemLayout === "vertical" ? "mt-0 ml-10" : "ml-10"
            )}
          >
            {extra}
          </div>
        ) : null}
        {itemLayout === "horizontal" ? actionNodes : null}
      </div>
    )
  }
)
ListItem.displayName = "List.Item"

export interface ListItemMetaProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  avatar?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
}

const ListItemMeta = React.forwardRef<HTMLDivElement, ListItemMetaProps>(
  ({ className, avatar, title, description, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex w-full clear-both", className)} {...props}>
        {avatar != null ? (
          <div className="mr-4 shrink-0 [&>*]:block">{avatar}</div>
        ) : null}
        <div className="min-w-0 flex-1 overflow-hidden">
          {title != null ? (
            <div className="mb-0 text-[14px] font-normal leading-[22px] text-foreground">
              {title}
            </div>
          ) : null}
          {description != null ? (
            <div className="mt-1 text-[14px] leading-[22px] text-foreground-secondary">
              {description}
            </div>
          ) : null}
        </div>
      </div>
    )
  }
)
ListItemMeta.displayName = "List.Item.Meta"

function ListInner<T>(
  {
    className,
    size = "default",
    header,
    footer,
    loadMore,
    loading = false,
    bordered = false,
    split = true,
    dataSource,
    renderItem,
    itemLayout = "horizontal",
    grid,
    rowKey,
    children,
    locale,
    ...props
  }: ListProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  const resolvedSize = size ?? "default"
  const ctx: ListContextValue = {
    size: resolvedSize,
    split: !!split,
    itemLayout: itemLayout ?? "horizontal",
    grid,
  }

  const getKey = (item: T, index: number): React.Key => {
    if (typeof rowKey === "function") return rowKey(item, index)
    if (typeof rowKey === "string" && item && typeof item === "object") {
      return (item as Record<string, unknown>)[rowKey] as React.Key
    }
    return index
  }

  let body: React.ReactNode
  if (loading) {
    body = <ListSkeleton size={resolvedSize} />
  } else if (dataSource && renderItem) {
    if (dataSource.length === 0) {
      body = (
        <div className="px-6 py-8 text-center text-foreground-secondary">
          {locale?.emptyText ?? "No data"}
        </div>
      )
    } else if (grid) {
      const [gx, gy] = resolveGutter(grid.gutter)
      const cols = Math.max(1, grid.column ?? 1)
      body = (
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            columnGap: gx,
            rowGap: gy,
            padding: bordered ? undefined : undefined,
          }}
        >
          {dataSource.map((item, index) => (
            <div key={getKey(item, index)}>{renderItem(item, index)}</div>
          ))}
        </div>
      )
    } else {
      body = (
        <div className="flex flex-col">
          {dataSource.map((item, index) => (
            <React.Fragment key={getKey(item, index)}>
              {renderItem(item, index)}
            </React.Fragment>
          ))}
        </div>
      )
    }
  } else {
    body = <div className="flex flex-col">{children}</div>
  }

  const showSplitChrome = !!split && !grid

  return (
    <ListContext.Provider value={ctx}>
      <div
        ref={ref}
        className={cn(
          listVariants({ bordered, size: resolvedSize }),
          className
        )}
        {...props}
      >
        {header != null ? (
          <div
            className={cn(
              listHeaderFooterVariants({ size: resolvedSize, bordered }),
              showSplitChrome && "border-b border-solid border-[#f0f0f0]",
              bordered && "border-b border-solid border-[#f0f0f0]"
            )}
          >
            {header}
          </div>
        ) : null}

        {body}

        {footer != null ? (
          <div
            className={cn(
              listHeaderFooterVariants({ size: resolvedSize, bordered }),
              showSplitChrome && "border-t border-solid border-[#f0f0f0]",
              bordered && "border-t border-solid border-[#f0f0f0]"
            )}
          >
            {footer}
          </div>
        ) : null}

        {loadMore != null ? (
          <div className="flex justify-center py-3">{loadMore}</div>
        ) : null}
      </div>
    </ListContext.Provider>
  )
}

const ListBase = React.forwardRef(ListInner) as <T = unknown>(
  props: ListProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => React.ReactElement | null

;(ListBase as React.FC).displayName = "List"

type ListItemCompound = typeof ListItem & {
  Meta: typeof ListItemMeta
}

const ListItemWithMeta = ListItem as ListItemCompound
ListItemWithMeta.Meta = ListItemMeta

type ListCompound = typeof ListBase & {
  Item: typeof ListItemWithMeta
}

const ListExport = ListBase as ListCompound
ListExport.Item = ListItemWithMeta

export {
  ListExport as List,
  ListItem,
  ListItemMeta,
  listVariants,
  listItemVariants,
}

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Card — Ant Design Open Source kit (Figma page Card).
 * API shape: Ant Design Card. Visual from COMPONENT_SET Card + Card-Head.
 *
 * Figma axes → props:
 *   Size medium|small → size default|small
 *   Bordered → bordered
 *   Head / Cover / Actions → title|extra / cover / actions
 *   Card-Head Tabs none|tabs-top|card tab → tabList
 */

const cardVariants = cva(
  "relative box-border bg-white text-[14px] leading-[1.5715] text-foreground",
  {
    variants: {
      size: {
        /** Figma medium */
        default: "",
        /** Figma small */
        small: "",
      },
      bordered: {
        true: "border border-solid border-[#f0f0f0]",
        false: "border-0",
      },
      hoverable: {
        true: "cursor-pointer transition-shadow hover:shadow-[0_1px_2px_-2px_rgba(0,0,0,0.16),0_3px_6px_0_rgba(0,0,0,0.12),0_5px_12px_4px_rgba(0,0,0,0.09)]",
        false: "",
      },
      type: {
        default: "rounded-[2px]",
        inner: "rounded-[2px]",
      },
    },
    defaultVariants: {
      size: "default",
      bordered: true,
      hoverable: false,
      type: "default",
    },
  }
)

const cardHeadVariants = cva(
  "flex min-h-0 flex-col border-b border-solid border-[#f0f0f0]",
  {
    variants: {
      size: {
        default: "",
        small: "",
      },
      type: {
        default: "bg-transparent",
        inner: "bg-[#fafafa]",
      },
    },
    defaultVariants: {
      size: "default",
      type: "default",
    },
  }
)

const cardHeadTitleRowVariants = cva(
  "flex items-center justify-between gap-2",
  {
    variants: {
      size: {
        /** Figma medium: pt/pb 16, px 24 */
        default: "px-6 py-4",
        /** Figma small: pt/pb 8, px 16 */
        small: "px-4 py-2",
      },
    },
    defaultVariants: { size: "default" },
  }
)

const cardBodyVariants = cva("", {
  variants: {
    size: {
      /** Figma medium body: 24 */
      default: "p-6",
      /** Figma small body: 16 */
      small: "p-4",
    },
  },
  defaultVariants: { size: "default" },
})

export type CardTabListItem = {
  key: string
  tab: React.ReactNode
  disabled?: boolean
}

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof cardVariants> {
  title?: React.ReactNode
  extra?: React.ReactNode
  /** Figma Bordered — default true */
  bordered?: boolean
  /** Figma Size medium|small → default|small */
  size?: "default" | "small"
  cover?: React.ReactNode
  actions?: React.ReactNode[]
  loading?: boolean
  hoverable?: boolean
  /** Inner card (Usage: Inner card) */
  type?: "default" | "inner"
  tabList?: CardTabListItem[]
  activeTabKey?: string
  defaultActiveTabKey?: string
  onTabChange?: (key: string) => void
  headStyle?: React.CSSProperties
  bodyStyle?: React.CSSProperties
}

function CardSkeleton({ size }: { size: "default" | "small" }) {
  const bar = "mb-3 h-3 rounded-sm bg-[#f2f2f2] last:mb-0"
  return (
    <div className={cn(cardBodyVariants({ size }))} aria-hidden>
      <div className={cn(bar, "w-[38%]")} />
      <div className={cn(bar, "w-full")} />
      <div className={cn(bar, "w-[61%]")} />
    </div>
  )
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      size = "default",
      bordered = true,
      hoverable = false,
      type = "default",
      title,
      extra,
      cover,
      actions,
      loading = false,
      tabList,
      activeTabKey,
      defaultActiveTabKey,
      onTabChange,
      headStyle,
      bodyStyle,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedSize = size ?? "default"
    const resolvedType = type ?? "default"
    const hasTabs = !!tabList && tabList.length > 0
    const [uncontrolledTab, setUncontrolledTab] = React.useState(
      defaultActiveTabKey ?? tabList?.[0]?.key
    )
    const currentTab =
      activeTabKey !== undefined ? activeTabKey : uncontrolledTab
    const hasHead = title != null || extra != null || hasTabs

    return (
      <div
        ref={ref}
        className={cn(
          cardVariants({
            size: resolvedSize,
            bordered,
            hoverable,
            type: resolvedType,
          }),
          className
        )}
        {...props}
      >
        {hasHead ? (
          <div
            className={cn(
              cardHeadVariants({ size: resolvedSize, type: resolvedType })
            )}
            style={headStyle}
          >
            {title != null || extra != null ? (
              <div
                className={cn(
                  cardHeadTitleRowVariants({ size: resolvedSize })
                )}
              >
                {title != null ? (
                  <div className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-[16px] font-medium leading-6 text-foreground">
                    {title}
                  </div>
                ) : (
                  <span />
                )}
                {extra != null ? (
                  <div className="ml-auto shrink-0 text-[14px] leading-[22px] text-primary">
                    {extra}
                  </div>
                ) : null}
              </div>
            ) : null}
            {hasTabs ? (
              <div
                className={cn(
                  "flex items-center gap-8",
                  resolvedSize === "small" ? "px-4" : "px-6"
                )}
                role="tablist"
              >
                {tabList!.map((item) => {
                  const selected = item.key === currentTab
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      disabled={item.disabled}
                      className={cn(
                        "relative -mb-px border-0 border-b-2 border-solid bg-transparent px-0 py-3 text-[14px] leading-[22px] outline-none transition-colors",
                        "disabled:cursor-not-allowed disabled:opacity-40",
                        selected
                          ? "border-primary text-primary"
                          : "border-transparent text-foreground hover:text-primary"
                      )}
                      onClick={() => {
                        if (item.disabled) return
                        if (activeTabKey === undefined) {
                          setUncontrolledTab(item.key)
                        }
                        onTabChange?.(item.key)
                      }}
                    >
                      {item.tab}
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        {cover != null ? (
          <div className="block overflow-hidden [&>img]:block [&>img]:w-full">
            {cover}
          </div>
        ) : null}

        {loading ? (
          <CardSkeleton size={resolvedSize} />
        ) : (
          <div
            className={cn(cardBodyVariants({ size: resolvedSize }))}
            style={bodyStyle}
          >
            {children}
          </div>
        )}

        {actions && actions.length > 0 ? (
          <ul className="m-0 flex list-none items-stretch border-t border-solid border-[#f0f0f0] p-0">
            {actions.map((action, index) => (
              <li
                key={index}
                className={cn(
                  "m-0 flex flex-1 items-center justify-center px-0 py-3 text-center text-foreground-secondary",
                  index > 0 && "border-l border-solid border-[#f0f0f0]"
                )}
              >
                <span className="inline-flex cursor-pointer items-center justify-center text-[16px] leading-none transition-colors hover:text-primary">
                  {action}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    )
  }
)
Card.displayName = "Card"

export interface CardMetaProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  avatar?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
}

const CardMeta = React.forwardRef<HTMLDivElement, CardMetaProps>(
  ({ className, avatar, title, description, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex clear-both", className)}
        {...props}
      >
        {avatar != null ? (
          <div className="pr-4 [&>*]:block">{avatar}</div>
        ) : null}
        <div className="min-w-0 flex-1 overflow-hidden">
          {title != null ? (
            <div className="mb-2 overflow-hidden text-ellipsis whitespace-nowrap text-[16px] font-medium leading-6 text-foreground">
              {title}
            </div>
          ) : null}
          {description != null ? (
            <div className="text-[14px] leading-[22px] text-foreground-secondary">
              {description}
            </div>
          ) : null}
        </div>
      </div>
    )
  }
)
CardMeta.displayName = "Card.Meta"

export interface CardGridProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
}

const CardGrid = React.forwardRef<HTMLDivElement, CardGridProps>(
  ({ className, hoverable = true, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "float-left box-border w-1/3 border-0 border-r border-b border-solid border-[#f0f0f0] p-6 shadow-none",
          hoverable &&
            "cursor-pointer transition-shadow hover:relative hover:z-[1] hover:shadow-[0_1px_2px_-2px_rgba(0,0,0,0.16),0_3px_6px_0_rgba(0,0,0,0.12),0_5px_12px_4px_rgba(0,0,0,0.09)]",
          className
        )}
        style={style}
        {...props}
      />
    )
  }
)
CardGrid.displayName = "Card.Grid"

const CardNamespace = Object.assign(Card, {
  Meta: CardMeta,
  Grid: CardGrid,
})

export {
  CardNamespace as Card,
  CardMeta,
  CardGrid,
  cardVariants,
  cardHeadVariants,
  cardBodyVariants,
}

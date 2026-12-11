import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Checkbox } from "./checkbox"
import { Icon } from "./icon"
import { Input } from "./input"

/**
 * Transfer — Ant Design Open Source kit (Figma page Transfer).
 * API shape: Ant Design Transfer. Visual from COMPONENT_SET Transfer + Item / Header / Footer.
 *
 * Figma axes → props:
 *   Search → showSearch | Footer → footer | Oneway → oneWay
 *   Item Selected/Hovered/Disabled → selection + CSS :hover + disabled
 *   Item-Deletable → one-way target remove
 */

export type TransferDirection = "left" | "right"

export interface TransferItem {
  key: string
  title?: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
  [name: string]: unknown
}

export interface TransferLocale {
  itemUnit?: string
  itemsUnit?: string
  searchPlaceholder?: string
  notFoundContent?: React.ReactNode
}

export interface TransferProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  dataSource?: TransferItem[]
  targetKeys?: string[]
  defaultTargetKeys?: string[]
  selectedKeys?: string[]
  onChange?: (
    nextTargetKeys: string[],
    direction: TransferDirection,
    moveKeys: string[]
  ) => void
  onSelectChange?: (
    sourceSelectedKeys: string[],
    targetSelectedKeys: string[]
  ) => void
  titles?: [React.ReactNode, React.ReactNode]
  render?: (item: TransferItem) => React.ReactNode
  /** Figma Search */
  showSearch?: boolean
  filterOption?: (inputValue: string, item: TransferItem) => boolean
  /** Figma Oneway — only transfer to target; target items deletable */
  oneWay?: boolean
  disabled?: boolean
  listStyle?:
    | React.CSSProperties
    | ((style: { direction: TransferDirection }) => React.CSSProperties)
  operations?: string[]
  /** Figma Footer — render custom footer per list */
  footer?: (props: { direction: TransferDirection }) => React.ReactNode
  locale?: TransferLocale
  showSelectAll?: boolean
}

const transferListVariants = cva(
  "flex w-[180px] flex-col overflow-hidden rounded-[2px] border border-border bg-background"
)

const transferItemVariants = cva(
  [
    "flex h-[34px] cursor-pointer items-center gap-2 px-3 text-sm leading-[22px] text-foreground",
    "transition-colors hover:bg-muted",
  ].join(" "),
  {
    variants: {
      selected: {
        true: "bg-primary-bg hover:bg-[#bae7ff]",
        false: "",
      },
      disabled: {
        true: "cursor-not-allowed text-muted-foreground hover:bg-transparent",
        false: "",
      },
    },
    defaultVariants: {
      selected: false,
      disabled: false,
    },
  }
)

const defaultLocale: Required<
  Pick<TransferLocale, "itemUnit" | "itemsUnit" | "searchPlaceholder">
> & { notFoundContent: React.ReactNode } = {
  itemUnit: "item",
  itemsUnit: "items",
  searchPlaceholder: "Search here",
  notFoundContent: "Not Found",
}

function defaultFilter(inputValue: string, item: TransferItem) {
  const title =
    typeof item.title === "string"
      ? item.title
      : typeof item.title === "number"
        ? String(item.title)
        : item.key
  return title.toLowerCase().includes(inputValue.trim().toLowerCase())
}

function resolveListStyle(
  listStyle: TransferProps["listStyle"],
  direction: TransferDirection
): React.CSSProperties | undefined {
  if (!listStyle) return undefined
  if (typeof listStyle === "function") return listStyle({ direction })
  return listStyle
}

type ListPanelProps = {
  direction: TransferDirection
  title: React.ReactNode
  items: TransferItem[]
  selectedKeys: string[]
  disabled?: boolean
  showSearch?: boolean
  showSelectAll?: boolean
  oneWay?: boolean
  searchValue: string
  onSearchChange: (value: string) => void
  onSelect: (keys: string[]) => void
  onRemove?: (keys: string[]) => void
  renderItem: (item: TransferItem) => React.ReactNode
  filterOption?: (inputValue: string, item: TransferItem) => boolean
  footer?: TransferProps["footer"]
  listStyle?: React.CSSProperties
  locale: typeof defaultLocale
}

function TransferList({
  direction,
  title,
  items,
  selectedKeys,
  disabled,
  showSearch,
  showSelectAll = true,
  oneWay,
  searchValue,
  onSearchChange,
  onSelect,
  onRemove,
  renderItem,
  filterOption = defaultFilter,
  footer,
  listStyle,
  locale,
}: ListPanelProps) {
  const filtered = React.useMemo(() => {
    if (!showSearch || !searchValue) return items
    return items.filter((item) => filterOption(searchValue, item))
  }, [items, showSearch, searchValue, filterOption])

  const enabledKeys = filtered.filter((i) => !i.disabled).map((i) => i.key)
  const checkedCount = selectedKeys.filter((k) =>
    enabledKeys.includes(k)
  ).length
  const checkAll =
    enabledKeys.length > 0 && checkedCount === enabledKeys.length
  const indeterminate = checkedCount > 0 && checkedCount < enabledKeys.length

  const handleCheckAll = (checked: boolean) => {
    if (disabled) return
    if (checked) {
      const next = Array.from(new Set([...selectedKeys, ...enabledKeys]))
      onSelect(next)
    } else {
      onSelect(selectedKeys.filter((k) => !enabledKeys.includes(k)))
    }
  }

  const toggleItem = (key: string, itemDisabled?: boolean) => {
    if (disabled || itemDisabled) return
    if (selectedKeys.includes(key)) {
      onSelect(selectedKeys.filter((k) => k !== key))
    } else {
      onSelect([...selectedKeys, key])
    }
  }

  const unit =
    filtered.length === 1 ? locale.itemUnit : locale.itemsUnit
  const countLabel =
    checkedCount > 0
      ? `${checkedCount}/${filtered.length}`
      : `${filtered.length}`

  const showDelete = oneWay && direction === "right" && !!onRemove

  return (
    <div
      className={cn(transferListVariants())}
      style={listStyle}
      data-direction={direction}
    >
      <div
        className={cn(
          "flex h-[39px] shrink-0 items-center justify-between gap-2 border-b border-divider bg-accent px-3"
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          {showSelectAll && !(oneWay && direction === "right") ? (
            <Checkbox
              checked={checkAll}
              indeterminate={indeterminate}
              disabled={disabled || enabledKeys.length === 0}
              onChange={(e) => handleCheckAll(e.target.checked)}
            />
          ) : null}
          <span className="truncate text-sm text-foreground">
            {countLabel} {unit}
          </span>
        </div>
        {title != null && title !== false ? (
          <span className="shrink-0 text-sm text-foreground">{title}</span>
        ) : null}
      </div>

      {showSearch ? (
        <div className="border-b border-divider p-2">
          <Input
            size="default"
            allowClear
            disabled={disabled}
            placeholder={locale.searchPlaceholder}
            value={searchValue}
            prefix={<Icon name="search" className="size-3.5 text-muted-foreground" />}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange("")}
          />
        </div>
      ) : null}

      <ul
        className="m-0 max-h-[200px] min-h-[200px] list-none overflow-y-auto p-0"
        role="listbox"
        aria-multiselectable={!showDelete}
      >
        {filtered.length === 0 ? (
          <li className="flex h-[200px] items-center justify-center text-sm text-foreground-secondary">
            {locale.notFoundContent}
          </li>
        ) : (
          filtered.map((item) => {
            const selected = selectedKeys.includes(item.key)
            return (
              <li
                key={item.key}
                role="option"
                aria-selected={selected}
                className={cn(
                  transferItemVariants({
                    selected: selected && !showDelete,
                    disabled: !!(disabled || item.disabled),
                  }),
                  showDelete && "justify-between pr-2"
                )}
              >
                {showDelete ? (
                  <>
                    <span className="min-w-0 flex-1 truncate">
                      {renderItem(item)}
                    </span>
                    <button
                      type="button"
                      className={cn(
                        "inline-flex size-5 shrink-0 items-center justify-center rounded-[2px] text-foreground-secondary",
                        "hover:text-foreground",
                        (disabled || item.disabled) &&
                          "pointer-events-none opacity-40"
                      )}
                      disabled={disabled || item.disabled}
                      aria-label="Remove"
                      onClick={() => onRemove?.([item.key])}
                    >
                      <Icon name="close" className="size-3" />
                    </button>
                  </>
                ) : (
                  <Checkbox
                    className="w-full"
                    checked={selected}
                    disabled={disabled || item.disabled}
                    onChange={() => toggleItem(item.key, item.disabled)}
                  >
                    <span className="truncate">{renderItem(item)}</span>
                  </Checkbox>
                )}
              </li>
            )
          })
        )}
      </ul>

      {footer ? (
        <div className="flex min-h-[34px] shrink-0 items-center border-t border-divider bg-background px-3 py-1">
          {footer({ direction })}
        </div>
      ) : null}
    </div>
  )
}

const Transfer = React.forwardRef<HTMLDivElement, TransferProps>(
  (
    {
      className,
      dataSource = [],
      targetKeys: targetKeysProp,
      defaultTargetKeys,
      selectedKeys: selectedKeysProp,
      onChange,
      onSelectChange,
      titles = ["Source", "Target"],
      render,
      showSearch = false,
      filterOption,
      oneWay = false,
      disabled = false,
      listStyle,
      operations = [],
      footer,
      locale: localeProp,
      showSelectAll = true,
      style,
      ...props
    },
    ref
  ) => {
    const locale = { ...defaultLocale, ...localeProp }

    const [uncontrolledTarget, setUncontrolledTarget] = React.useState<string[]>(
      () => defaultTargetKeys ?? []
    )
    const targetKeys = targetKeysProp ?? uncontrolledTarget

    const [uncontrolledSelected, setUncontrolledSelected] = React.useState<{
      left: string[]
      right: string[]
    }>({ left: [], right: [] })

    const sourceSelectedKeys = selectedKeysProp
      ? selectedKeysProp.filter((k) => !targetKeys.includes(k))
      : uncontrolledSelected.left
    const targetSelectedKeys = selectedKeysProp
      ? selectedKeysProp.filter((k) => targetKeys.includes(k))
      : uncontrolledSelected.right

    const [leftSearch, setLeftSearch] = React.useState("")
    const [rightSearch, setRightSearch] = React.useState("")

    const dataMap = React.useMemo(() => {
      const map = new Map<string, TransferItem>()
      for (const item of dataSource) map.set(item.key, item)
      return map
    }, [dataSource])

    const leftItems = React.useMemo(
      () => dataSource.filter((item) => !targetKeys.includes(item.key)),
      [dataSource, targetKeys]
    )
    const rightItems = React.useMemo(
      () =>
        targetKeys
          .map((key) => dataMap.get(key))
          .filter((item): item is TransferItem => !!item),
      [targetKeys, dataMap]
    )

    const updateSelected = (left: string[], right: string[]) => {
      if (selectedKeysProp === undefined) {
        setUncontrolledSelected({ left, right })
      }
      onSelectChange?.(left, right)
    }

    const moveTo = (direction: TransferDirection) => {
      if (disabled) return
      const moveKeys =
        direction === "right"
          ? sourceSelectedKeys.filter((k) => !dataMap.get(k)?.disabled)
          : targetSelectedKeys.filter((k) => !dataMap.get(k)?.disabled)
      if (moveKeys.length === 0) return

      const nextTargetKeys =
        direction === "right"
          ? [...targetKeys, ...moveKeys]
          : targetKeys.filter((k) => !moveKeys.includes(k))

      if (targetKeysProp === undefined) setUncontrolledTarget(nextTargetKeys)
      onChange?.(nextTargetKeys, direction, moveKeys)

      if (direction === "right") {
        updateSelected(
          sourceSelectedKeys.filter((k) => !moveKeys.includes(k)),
          targetSelectedKeys
        )
      } else {
        updateSelected(
          sourceSelectedKeys,
          targetSelectedKeys.filter((k) => !moveKeys.includes(k))
        )
      }
    }

    const removeFromTarget = (keys: string[]) => {
      if (disabled || keys.length === 0) return
      const nextTargetKeys = targetKeys.filter((k) => !keys.includes(k))
      if (targetKeysProp === undefined) setUncontrolledTarget(nextTargetKeys)
      onChange?.(nextTargetKeys, "left", keys)
      updateSelected(
        sourceSelectedKeys,
        targetSelectedKeys.filter((k) => !keys.includes(k))
      )
    }

    const renderItem = (item: TransferItem) =>
      render?.(item) ?? item.title ?? item.key

    const leftCanMove =
      !disabled &&
      sourceSelectedKeys.some((k) => !dataMap.get(k)?.disabled)
    const rightCanMove =
      !disabled &&
      !oneWay &&
      targetSelectedKeys.some((k) => !dataMap.get(k)?.disabled)

    const [toRightLabel, toLeftLabel] = operations

    return (
      <div
        ref={ref}
        className={cn("inline-flex items-center gap-2", className)}
        style={style}
        {...props}
      >
        <TransferList
          direction="left"
          title={titles[0]}
          items={leftItems}
          selectedKeys={sourceSelectedKeys}
          disabled={disabled}
          showSearch={showSearch}
          showSelectAll={showSelectAll}
          oneWay={oneWay}
          searchValue={leftSearch}
          onSearchChange={setLeftSearch}
          onSelect={(keys) => updateSelected(keys, targetSelectedKeys)}
          renderItem={renderItem}
          filterOption={filterOption}
          footer={footer}
          listStyle={resolveListStyle(listStyle, "left")}
          locale={locale}
        />

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="primary"
            size="sm"
            shape="square"
            disabled={!leftCanMove}
            aria-label={toRightLabel ?? "Move to right"}
            className="h-6 w-6 min-w-6 px-0"
            onClick={() => moveTo("right")}
          >
            {toRightLabel ? (
              <span className="text-xs">{toRightLabel}</span>
            ) : (
              <Icon name="right" className="size-3.5" />
            )}
          </Button>
          {!oneWay ? (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              shape="square"
              disabled={!rightCanMove}
              aria-label={toLeftLabel ?? "Move to left"}
              className="h-6 w-6 min-w-6 px-0"
              onClick={() => moveTo("left")}
            >
              {toLeftLabel ? (
                <span className="text-xs">{toLeftLabel}</span>
              ) : (
                <Icon name="left" className="size-3.5" />
              )}
            </Button>
          ) : null}
        </div>

        <TransferList
          direction="right"
          title={titles[1]}
          items={rightItems}
          selectedKeys={targetSelectedKeys}
          disabled={disabled}
          showSearch={showSearch}
          showSelectAll={showSelectAll}
          oneWay={oneWay}
          searchValue={rightSearch}
          onSearchChange={setRightSearch}
          onSelect={(keys) => updateSelected(sourceSelectedKeys, keys)}
          onRemove={removeFromTarget}
          renderItem={renderItem}
          filterOption={filterOption}
          footer={footer}
          listStyle={resolveListStyle(listStyle, "right")}
          locale={locale}
        />
      </div>
    )
  }
)
Transfer.displayName = "Transfer"

export { Transfer, transferListVariants, transferItemVariants }

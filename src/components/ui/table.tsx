import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Checkbox } from "./checkbox"
import { Empty } from "./empty"
import { Icon } from "./icon"
import { Pagination, type PaginationProps } from "./pagination"

/**
 * Table — Ant Design Open Source kit (Figma page Table).
 * API shape: Ant Design Table. Visual from Table/Column-Based,
 * Components/Table-Cell/*, Table-Toolbar, _sorter / _filter.
 *
 * Figma axes → props:
 *   Table/Column-Based Size large|medium|small → size large|middle|small
 *   Pagination → pagination | Toolbar → title / toolbar slot
 *   Header Sorter/Filter/Search → column.sorter / filters / filterDropdown
 *   Row Hover → CSS :hover (#fafafa) | Expandable → expandable
 *   Cell Size pad 16/12/8 → size
 */

export type TableSize = "large" | "middle" | "small"
export type SortOrder = "ascend" | "descend" | null
export type AlignType = "left" | "center" | "right"

export type Key = React.Key

export type ColumnFilterItem = {
  text: React.ReactNode
  value: string | number | boolean
  children?: ColumnFilterItem[]
}

export type ColumnType<RecordType = AnyRecord> = {
  title?: React.ReactNode
  dataIndex?: string | number | readonly (string | number)[]
  key?: Key
  width?: number | string
  align?: AlignType
  ellipsis?: boolean
  className?: string
  fixed?: "left" | "right" | boolean
  sorter?:
    | boolean
    | ((a: RecordType, b: RecordType) => number)
    | { compare?: (a: RecordType, b: RecordType) => number; multiple?: number }
  sortOrder?: SortOrder
  defaultSortOrder?: SortOrder
  sortDirections?: SortOrder[]
  filters?: ColumnFilterItem[]
  filteredValue?: (string | number | boolean)[] | null
  filterMultiple?: boolean
  onFilter?: (value: string | number | boolean, record: RecordType) => boolean
  render?: (
    value: unknown,
    record: RecordType,
    index: number
  ) => React.ReactNode
  onHeaderCell?: (column: ColumnType<RecordType>) => React.ThHTMLAttributes<HTMLTableCellElement>
  onCell?: (
    record: RecordType,
    index?: number
  ) => React.TdHTMLAttributes<HTMLTableCellElement>
  children?: ColumnType<RecordType>[]
}

export type ColumnsType<RecordType = AnyRecord> = ColumnType<RecordType>[]

export type TablePaginationConfig = PaginationProps & {
  position?: ("topLeft" | "topCenter" | "topRight" | "bottomLeft" | "bottomCenter" | "bottomRight")[]
}

export type TableRowSelection<RecordType = AnyRecord> = {
  type?: "checkbox" | "radio"
  selectedRowKeys?: Key[]
  defaultSelectedRowKeys?: Key[]
  onChange?: (
    selectedRowKeys: Key[],
    selectedRows: RecordType[]
  ) => void
  onSelect?: (
    record: RecordType,
    selected: boolean,
    selectedRows: RecordType[],
    nativeEvent: Event
  ) => void
  onSelectAll?: (
    selected: boolean,
    selectedRows: RecordType[],
    changeRows: RecordType[]
  ) => void
  getCheckboxProps?: (
    record: RecordType
  ) => Partial<{ disabled: boolean; name: string }>
  columnWidth?: number | string
  columnTitle?: React.ReactNode
  hideSelectAll?: boolean
  fixed?: boolean
}

export type ExpandableConfig<RecordType = AnyRecord> = {
  expandedRowKeys?: Key[]
  defaultExpandedRowKeys?: Key[]
  expandedRowRender?: (
    record: RecordType,
    index: number,
    indent: number,
    expanded: boolean
  ) => React.ReactNode
  expandRowByClick?: boolean
  onExpand?: (expanded: boolean, record: RecordType) => void
  onExpandedRowsChange?: (expandedKeys: readonly Key[]) => void
  rowExpandable?: (record: RecordType) => boolean
  expandIcon?: (props: {
    expanded: boolean
    onExpand: (
      record: RecordType,
      e: React.MouseEvent<HTMLElement>
    ) => void
    record: RecordType
    expandable: boolean
  }) => React.ReactNode
  columnWidth?: number | string
  columnTitle?: React.ReactNode
  fixed?: boolean
  showExpandColumn?: boolean
}

export type TableLocale = {
  emptyText?: React.ReactNode
  filterConfirm?: string
  filterReset?: string
  selectAll?: string
  selectInvert?: string
}

type AnyRecord = Record<string, unknown>

const tableCellVariants = cva(
  [
    "box-border border-0 border-b border-solid border-[rgba(0,0,0,0.06)]",
    "text-sm leading-[22px] text-[rgba(0,0,0,0.88)]",
    "transition-colors",
  ].join(" "),
  {
    variants: {
      size: {
        /** Figma Size=small — pad 8, h 39 */
        small: "px-2 py-2",
        /** Figma Size=medium — pad 12, h 47 */
        middle: "px-2 py-3",
        /** Figma Size=large — pad 16, h 55 */
        large: "px-4 py-4",
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
      header: {
        true: "bg-[#fafafa] font-semibold whitespace-nowrap",
        false: "bg-transparent font-normal",
      },
      bordered: {
        true: "border border-solid border-[rgba(0,0,0,0.06)]",
        false: "",
      },
      ellipsis: {
        true: "max-w-0 truncate",
        false: "",
      },
    },
    defaultVariants: {
      size: "middle",
      align: "left",
      header: false,
      bordered: false,
      ellipsis: false,
    },
  }
)

const tableRowVariants = cva("transition-colors", {
  variants: {
    hoverable: {
      true: "hover:bg-[#fafafa]",
      false: "",
    },
    selected: {
      /** Ant Design selected row (kit usage); hover kit uses #fafafa */
      true: "bg-[#e6f4ff] hover:bg-[#bae0ff]",
      false: "",
    },
  },
  defaultVariants: {
    hoverable: true,
    selected: false,
  },
})

function getPathValue(record: AnyRecord, path?: ColumnType["dataIndex"]): unknown {
  if (path == null) return undefined
  if (typeof path === "string" || typeof path === "number") {
    return record[String(path)]
  }
  let cur: unknown = record
  for (const key of path) {
    if (cur == null || typeof cur !== "object") return undefined
    cur = (cur as AnyRecord)[String(key)]
  }
  return cur
}

function flattenColumns<RecordType>(
  columns: ColumnsType<RecordType>
): ColumnType<RecordType>[] {
  const out: ColumnType<RecordType>[] = []
  const walk = (cols: ColumnsType<RecordType>) => {
    for (const col of cols) {
      if (col.children?.length) walk(col.children)
      else out.push(col)
    }
  }
  walk(columns)
  return out
}

function columnKey<RecordType>(col: ColumnType<RecordType>, index: number): Key {
  if (col.key != null) return col.key
  if (col.dataIndex != null) {
    return Array.isArray(col.dataIndex)
      ? col.dataIndex.join(".")
      : (col.dataIndex as Key)
  }
  return index
}

function compareValues(a: unknown, b: unknown): number {
  if (a === b) return 0
  if (a == null) return -1
  if (b == null) return 1
  if (typeof a === "number" && typeof b === "number") return a - b
  return String(a).localeCompare(String(b), undefined, { numeric: true })
}

function SorterIcon({ order }: { order: SortOrder }) {
  return (
    <span
      className="ml-1 inline-flex flex-col items-center justify-center gap-px align-middle text-[10px] leading-none"
      aria-hidden
    >
      <Icon
        name="caret-up"
        theme="filled"
        className={cn(
          "size-[10px]",
          order === "ascend" ? "text-primary" : "text-[rgba(0,0,0,0.25)]"
        )}
      />
      <Icon
        name="caret-down"
        theme="filled"
        className={cn(
          "size-[10px] -mt-0.5",
          order === "descend" ? "text-primary" : "text-[rgba(0,0,0,0.25)]"
        )}
      />
    </span>
  )
}

function DefaultExpandIcon({
  expanded,
  expandable,
  onClick,
}: {
  expanded: boolean
  expandable: boolean
  onClick: (e: React.MouseEvent<HTMLElement>) => void
}) {
  if (!expandable) {
    return <span className="inline-block size-4" />
  }
  return (
    <button
      type="button"
      className={cn(
        "inline-flex size-4 items-center justify-center rounded-[4px] border border-solid border-[#d9d9d9]",
        "bg-white text-[10px] leading-none text-[rgba(0,0,0,0.65)]",
        "hover:border-primary hover:text-primary"
      )}
      aria-expanded={expanded}
      onClick={onClick}
    >
      {expanded ? "−" : "+"}
    </button>
  )
}

export interface TableProps<RecordType extends AnyRecord = AnyRecord>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  columns?: ColumnsType<RecordType>
  dataSource?: readonly RecordType[]
  rowKey?: string | ((record: RecordType, index: number) => Key)
  /** Figma Size medium → middle */
  size?: TableSize
  bordered?: boolean
  loading?: boolean
  /** Figma Pagination */
  pagination?: false | TablePaginationConfig
  /** Figma Toolbar title */
  title?: React.ReactNode | ((data: readonly RecordType[]) => React.ReactNode)
  footer?: React.ReactNode | ((data: readonly RecordType[]) => React.ReactNode)
  showHeader?: boolean
  rowSelection?: TableRowSelection<RecordType>
  expandable?: ExpandableConfig<RecordType>
  scroll?: { x?: number | string | true; y?: number | string }
  sticky?: boolean | { offsetHeader?: number }
  locale?: TableLocale
  onChange?: (
    pagination: TablePaginationConfig,
    filters: Record<string, (string | number | boolean)[] | null>,
    sorter:
      | { columnKey?: Key; field?: Key; order?: SortOrder }
      | { columnKey?: Key; field?: Key; order?: SortOrder }[],
    extra: { currentDataSource: RecordType[]; action: "paginate" | "sort" | "filter" }
  ) => void
  onRow?: (
    record: RecordType,
    index?: number
  ) => React.HTMLAttributes<HTMLTableRowElement>
  onHeaderRow?: (
    columns: ColumnsType<RecordType>,
    index?: number
  ) => React.HTMLAttributes<HTMLTableRowElement>
  tableLayout?: "auto" | "fixed"
  indentSize?: number
  className?: string
  style?: React.CSSProperties
}

function TableInner<RecordType extends AnyRecord = AnyRecord>(
  {
    columns = [],
    dataSource = [],
    rowKey = "key",
    size = "middle",
    bordered = false,
    loading = false,
    pagination,
    title,
    footer,
    showHeader = true,
    rowSelection,
    expandable,
    scroll,
    sticky,
    locale,
    onChange,
    onRow,
    onHeaderRow,
    tableLayout,
    className,
    style,
    ...props
  }: TableProps<RecordType>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  const flatCols = React.useMemo(() => flattenColumns(columns), [columns])

  const getRowKey = React.useCallback(
    (record: RecordType, index: number): Key => {
      if (typeof rowKey === "function") return rowKey(record, index)
      const val = record[rowKey]
      return (val as Key) ?? index
    },
    [rowKey]
  )

  const [innerSort, setInnerSort] = React.useState<{
    key: Key
    order: SortOrder
  } | null>(() => {
    for (let i = 0; i < flatCols.length; i++) {
      const col = flatCols[i]
      const order = col.sortOrder ?? col.defaultSortOrder ?? null
      if (order) return { key: columnKey(col, i), order }
    }
    return null
  })

  const controlledSort = flatCols.find((c) => c.sortOrder !== undefined)
  const activeSort = controlledSort
    ? {
        key: columnKey(controlledSort, flatCols.indexOf(controlledSort)),
        order: controlledSort.sortOrder ?? null,
      }
    : innerSort

  const [innerFilters, setInnerFilters] = React.useState<
    Record<string, (string | number | boolean)[] | null>
  >({})

  const [innerSelected, setInnerSelected] = React.useState<Key[]>(
    () => rowSelection?.defaultSelectedRowKeys ?? []
  )
  const selectedKeys = rowSelection?.selectedRowKeys ?? innerSelected

  const [innerExpanded, setInnerExpanded] = React.useState<Key[]>(
    () => expandable?.defaultExpandedRowKeys ?? []
  )
  const expandedKeys = expandable?.expandedRowKeys ?? innerExpanded

  const [page, setPage] = React.useState(
    () =>
      (typeof pagination === "object" ? pagination.current : undefined) ??
      (typeof pagination === "object" ? pagination.defaultCurrent : undefined) ??
      1
  )
  const [pageSize, setPageSize] = React.useState(
    () =>
      (typeof pagination === "object" ? pagination.pageSize : undefined) ??
      (typeof pagination === "object" ? pagination.defaultPageSize : undefined) ??
      10
  )

  React.useEffect(() => {
    if (typeof pagination === "object" && pagination.current != null) {
      setPage(pagination.current)
    }
  }, [pagination])

  React.useEffect(() => {
    if (typeof pagination === "object" && pagination.pageSize != null) {
      setPageSize(pagination.pageSize)
    }
  }, [pagination])

  const filteredData = React.useMemo(() => {
    let rows = [...dataSource] as RecordType[]
    for (let i = 0; i < flatCols.length; i++) {
      const col = flatCols[i]
      const key = String(columnKey(col, i))
      const values =
        col.filteredValue !== undefined
          ? col.filteredValue
          : innerFilters[key]
      if (!values?.length || !col.onFilter) continue
      rows = rows.filter((record) =>
        values.some((v) => col.onFilter!(v, record))
      )
    }
    return rows
  }, [dataSource, flatCols, innerFilters])

  const sortedData = React.useMemo(() => {
    if (!activeSort?.order) return filteredData
    const idx = flatCols.findIndex(
      (c, i) => String(columnKey(c, i)) === String(activeSort.key)
    )
    if (idx < 0) return filteredData
    const col = flatCols[idx]
    if (!col.sorter) return filteredData
    const compare =
      typeof col.sorter === "function"
        ? col.sorter
        : typeof col.sorter === "object" && col.sorter.compare
          ? col.sorter.compare
          : (a: RecordType, b: RecordType) =>
              compareValues(
                getPathValue(a as AnyRecord, col.dataIndex),
                getPathValue(b as AnyRecord, col.dataIndex)
              )
    const next = [...filteredData].sort(compare)
    if (activeSort.order === "descend") next.reverse()
    return next
  }, [filteredData, flatCols, activeSort])

  const paginationEnabled = pagination !== false
  const total = sortedData.length
  const pageData = React.useMemo(() => {
    if (!paginationEnabled) return sortedData
    const start = (page - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, paginationEnabled, page, pageSize])

  const emitChange = (
    nextPage: number,
    nextPageSize: number,
    nextSort: typeof activeSort,
    nextFilters: typeof innerFilters,
    action: "paginate" | "sort" | "filter",
    currentDataSource: RecordType[]
  ) => {
    onChange?.(
      {
        ...(typeof pagination === "object" ? pagination : {}),
        current: nextPage,
        pageSize: nextPageSize,
        total: currentDataSource.length,
      },
      nextFilters,
      nextSort
        ? {
            columnKey: nextSort.key,
            field: nextSort.key,
            order: nextSort.order,
          }
        : {},
      { currentDataSource, action }
    )
  }

  const toggleSort = (col: ColumnType<RecordType>, index: number) => {
    if (!col.sorter) return
    const key = columnKey(col, index)
    const directions =
      col.sortDirections?.filter(Boolean) ??
      (["ascend", "descend", null] as SortOrder[])
    const current =
      activeSort && String(activeSort.key) === String(key)
        ? activeSort.order
        : null
    const curIdx = directions.indexOf(current)
    const nextOrder =
      directions[(curIdx + 1) % directions.length] ?? null
    const next = nextOrder ? { key, order: nextOrder } : null
    if (col.sortOrder === undefined) setInnerSort(next)
    emitChange(page, pageSize, next, innerFilters, "sort", sortedData)
  }

  const setSelected = (keys: Key[], rows: RecordType[]) => {
    if (rowSelection?.selectedRowKeys === undefined) setInnerSelected(keys)
    rowSelection?.onChange?.(keys, rows)
  }

  const setExpanded = (keys: Key[]) => {
    if (expandable?.expandedRowKeys === undefined) setInnerExpanded(keys)
    expandable?.onExpandedRowsChange?.(keys)
  }

  const selectablePage = pageData.filter((r) => {
    const props = rowSelection?.getCheckboxProps?.(r)
    return !props?.disabled
  })
  const selectableKeys = pageData
    .map((r, i) => ({ r, i, key: getRowKey(r, i) }))
    .filter(({ r }) => !rowSelection?.getCheckboxProps?.(r)?.disabled)
    .map(({ key }) => key)
  const selectedOnPage = selectableKeys.filter((k) =>
    selectedKeys.some((s) => String(s) === String(k))
  )
  const allSelected =
    selectableKeys.length > 0 &&
    selectedOnPage.length === selectableKeys.length
  const someSelected =
    selectedOnPage.length > 0 && selectedOnPage.length < selectableKeys.length

  const showExpandCol =
    expandable != null && expandable.showExpandColumn !== false
  const showSelectCol = rowSelection != null

  const emptyText = locale?.emptyText ?? (
    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No Data" />
  )

  const renderTitle =
    typeof title === "function" ? title(pageData) : title
  const renderFooter =
    typeof footer === "function" ? footer(pageData) : footer

  const stickyOffset =
    typeof sticky === "object" ? sticky.offsetHeader : sticky ? 0 : undefined

  const paginationNode =
    paginationEnabled && total > 0 ? (
      <div className="flex justify-end px-0 py-4">
        <Pagination
          {...(typeof pagination === "object" ? pagination : {})}
          current={page}
          pageSize={pageSize}
          total={typeof pagination === "object" && pagination.total != null
            ? pagination.total
            : total}
          size={size === "small" ? "sm" : "default"}
          onChange={(p, ps) => {
            setPage(p)
            setPageSize(ps)
            typeof pagination === "object" &&
              pagination.onChange?.(p, ps)
            emitChange(p, ps, activeSort, innerFilters, "paginate", sortedData)
          }}
          onShowSizeChange={(c, s) => {
            setPage(1)
            setPageSize(s)
            typeof pagination === "object" &&
              pagination.onShowSizeChange?.(c, s)
            emitChange(1, s, activeSort, innerFilters, "paginate", sortedData)
          }}
        />
      </div>
    ) : null

  const colCount =
    flatCols.length + (showSelectCol ? 1 : 0) + (showExpandCol ? 1 : 0)

  return (
    <div
      ref={ref}
      className={cn("relative box-border text-sm leading-[22px]", className)}
      style={style}
      {...props}
    >
      {renderTitle != null ? (
        <div className="box-border px-2 py-5 text-base font-medium text-[rgba(0,0,0,0.88)]">
          {renderTitle}
        </div>
      ) : null}

      <div
        className={cn(
          "relative overflow-auto",
          bordered && "rounded-[8px] border border-solid border-[rgba(0,0,0,0.06)]"
        )}
        style={{
          maxHeight: scroll?.y,
          maxWidth: scroll?.x === true ? undefined : scroll?.x,
        }}
      >
        <table
          className={cn(
            "w-full border-separate border-spacing-0 bg-white",
            tableLayout === "fixed" && "table-fixed"
          )}
          style={{
            // `scroll.x: true` → grow past the viewport (horizontal scroll) while
            // keeping fixed layout so column `width` + ellipsis actually clip.
            // Numeric/string `scroll.x` is an explicit min width.
            // `scroll.x: "max-content"` sizes columns to content, which needs
            // auto layout — fixed layout splits width evenly and nowrap
            // headers paint over neighbouring columns.
            minWidth:
              scroll?.x === true
                ? "max-content"
                : typeof scroll?.x === "number"
                  ? scroll.x
                  : scroll?.x,
            tableLayout:
              tableLayout ??
              (scroll?.x && scroll.x !== "max-content" ? "fixed" : undefined),
          }}
        >
          {showHeader ? (
            <thead>
              <tr {...onHeaderRow?.(flatCols, 0)}>
                {showSelectCol ? (
                  <th
                    className={cn(
                      tableCellVariants({ size, header: true, bordered }),
                      "w-8 whitespace-nowrap"
                    )}
                    style={{
                      width: rowSelection?.columnWidth ?? 32,
                      position: sticky ? "sticky" : undefined,
                      top: stickyOffset,
                      zIndex: sticky ? 2 : undefined,
                    }}
                  >
                    {rowSelection?.columnTitle ??
                      (rowSelection?.type !== "radio" &&
                      !rowSelection?.hideSelectAll ? (
                        <Checkbox
                          checked={allSelected}
                          indeterminate={someSelected}
                          aria-label={locale?.selectAll ?? "Select all"}
                          onChange={(e) => {
                            const on = e.target.checked
                            let next: Key[]
                            if (on) {
                              const merged = new Set([
                                ...selectedKeys.map(String),
                                ...selectableKeys.map(String),
                              ])
                              next = Array.from(merged)
                            } else {
                              const drop = new Set(selectableKeys.map(String))
                              next = selectedKeys.filter(
                                (k) => !drop.has(String(k))
                              )
                            }
                            const rows = sortedData.filter((r, i) =>
                              next.some(
                                (k) => String(k) === String(getRowKey(r, i))
                              )
                            )
                            rowSelection?.onSelectAll?.(
                              on,
                              rows,
                              selectablePage
                            )
                            setSelected(next, rows)
                          }}
                        />
                      ) : null)}
                  </th>
                ) : null}
                {showExpandCol ? (
                  <th
                    className={cn(
                      tableCellVariants({ size, header: true, bordered }),
                      "w-8"
                    )}
                    style={{
                      width: expandable?.columnWidth ?? 32,
                      position: sticky ? "sticky" : undefined,
                      top: stickyOffset,
                      zIndex: sticky ? 2 : undefined,
                    }}
                  >
                    {expandable?.columnTitle}
                  </th>
                ) : null}
                {flatCols.map((col, index) => {
                  const key = columnKey(col, index)
                  const order =
                    activeSort && String(activeSort.key) === String(key)
                      ? activeSort.order
                      : null
                  const headerCell = col.onHeaderCell?.(col) ?? {}
                  const filterActive =
                    (col.filteredValue ?? innerFilters[String(key)])?.length
                  return (
                    <th
                      key={String(key)}
                      className={cn(
                        tableCellVariants({
                          size,
                          align: col.align ?? "left",
                          header: true,
                          bordered,
                          ellipsis: !!col.ellipsis,
                        }),
                        // Fixed/numeric widths + table-fixed still let header
                        // text paint over the next column unless clipped.
                        col.width != null && "overflow-hidden",
                        col.sorter && "cursor-pointer select-none",
                        headerCell.className,
                        col.className
                      )}
                      style={{
                        width: col.width,
                        position: sticky ? "sticky" : undefined,
                        top: stickyOffset,
                        zIndex: sticky ? 2 : undefined,
                        ...headerCell.style,
                      }}
                      onClick={(e) => {
                        headerCell.onClick?.(e)
                        if (col.sorter) toggleSort(col, index)
                      }}
                      {...headerCell}
                    >
                      <span className="inline-flex items-center">
                        {col.title}
                        {col.sorter ? <SorterIcon order={order} /> : null}
                        {col.filters?.length ? (
                          <span
                            className={cn(
                              "ml-1 inline-flex",
                              filterActive
                                ? "text-primary"
                                : "text-[rgba(0,0,0,0.25)]"
                            )}
                            onClick={(e) => {
                              e.stopPropagation()
                              // simple cycle: apply all filter values / clear
                              const all = col.filters!.map((f) => f.value)
                              const cur =
                                col.filteredValue ??
                                innerFilters[String(key)]
                              const nextVal =
                                cur?.length ? null : all
                              const next = {
                                ...innerFilters,
                                [String(key)]: nextVal,
                              }
                              if (col.filteredValue === undefined) {
                                setInnerFilters(next)
                              }
                              emitChange(
                                1,
                                pageSize,
                                activeSort,
                                next,
                                "filter",
                                sortedData
                              )
                              setPage(1)
                            }}
                            role="button"
                            tabIndex={0}
                            aria-label="Filter"
                          >
                            <Icon name="filter" theme="filled" className="size-3" />
                          </span>
                        ) : null}
                      </span>
                    </th>
                  )
                })}
              </tr>
            </thead>
          ) : null}

          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td
                  colSpan={Math.max(colCount, 1)}
                  className="px-4 py-12 text-center"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              pageData.map((record, index) => {
                const key = getRowKey(record, index)
                const selected = selectedKeys.some(
                  (k) => String(k) === String(key)
                )
                const canExpand =
                  expandable?.rowExpandable?.(record) ??
                  !!expandable?.expandedRowRender
                const expanded = expandedKeys.some(
                  (k) => String(k) === String(key)
                )
                const rowProps = onRow?.(record, index) ?? {}
                const checkboxProps =
                  rowSelection?.getCheckboxProps?.(record) ?? {}

                const onExpandClick = (
                  e: React.MouseEvent<HTMLElement>
                ) => {
                  e.stopPropagation()
                  if (!canExpand) return
                  const next = expanded
                    ? expandedKeys.filter((k) => String(k) !== String(key))
                    : [...expandedKeys, key]
                  setExpanded(next)
                  expandable?.onExpand?.(!expanded, record)
                }

                return (
                  <React.Fragment key={String(key)}>
                    <tr
                      className={cn(
                        tableRowVariants({
                          hoverable: true,
                          selected,
                        }),
                        rowProps.className
                      )}
                      {...rowProps}
                      onClick={(e) => {
                        rowProps.onClick?.(e)
                        if (expandable?.expandRowByClick && canExpand) {
                          onExpandClick(e)
                        }
                      }}
                    >
                      {showSelectCol ? (
                        <td
                          className={cn(
                            tableCellVariants({ size, bordered })
                          )}
                        >
                          <Checkbox
                            checked={selected}
                            disabled={checkboxProps.disabled}
                            name={checkboxProps.name}
                            onChange={(e) => {
                              const on = e.target.checked
                              let next: Key[]
                              if (rowSelection?.type === "radio") {
                                next = on ? [key] : []
                              } else {
                                next = on
                                  ? [...selectedKeys, key]
                                  : selectedKeys.filter(
                                      (k) => String(k) !== String(key)
                                    )
                              }
                              const rows = sortedData.filter((r, i) =>
                                next.some(
                                  (k) =>
                                    String(k) === String(getRowKey(r, i))
                                )
                              )
                              rowSelection?.onSelect?.(
                                record,
                                on,
                                rows,
                                e.nativeEvent as unknown as Event
                              )
                              setSelected(next, rows)
                            }}
                          />
                        </td>
                      ) : null}
                      {showExpandCol ? (
                        <td
                          className={cn(
                            tableCellVariants({ size, bordered })
                          )}
                        >
                          {expandable?.expandIcon
                            ? expandable.expandIcon({
                                expanded,
                                onExpand: (_r, e) => onExpandClick(e),
                                record,
                                expandable: canExpand,
                              })
                            : (
                              <DefaultExpandIcon
                                expanded={expanded}
                                expandable={canExpand}
                                onClick={onExpandClick}
                              />
                            )}
                        </td>
                      ) : null}
                      {flatCols.map((col, colIndex) => {
                        const ckey = columnKey(col, colIndex)
                        const raw = getPathValue(
                          record as AnyRecord,
                          col.dataIndex
                        )
                        const content = col.render
                          ? col.render(raw, record, index)
                          : (raw as React.ReactNode)
                        const cellProps = col.onCell?.(record, index) ?? {}
                        return (
                          <td
                            key={String(ckey)}
                            className={cn(
                              tableCellVariants({
                                size,
                                align: col.align ?? "left",
                                bordered,
                                ellipsis: !!col.ellipsis,
                              }),
                              col.className,
                              cellProps.className
                            )}
                            style={{ width: col.width, ...cellProps.style }}
                            {...cellProps}
                          >
                            {content}
                          </td>
                        )
                      })}
                    </tr>
                    {expanded && expandable?.expandedRowRender ? (
                      <tr className="bg-white">
                        <td
                          colSpan={colCount}
                          className={cn(
                            tableCellVariants({ size, bordered }),
                            "bg-[#fafafa]"
                          )}
                        >
                          {expandable.expandedRowRender(
                            record,
                            index,
                            0,
                            expanded
                          )}
                        </td>
                      </tr>
                    ) : null}
                  </React.Fragment>
                )
              })
            )}
          </tbody>
        </table>

        {loading ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
            <Icon
              name="loading"
              spin
              className="size-6 text-primary"
              aria-label="Loading"
            />
          </div>
        ) : null}
      </div>

      {renderFooter != null ? (
        <div className="box-border border-0 border-t border-solid border-[rgba(0,0,0,0.06)] px-2 py-4 text-sm text-[rgba(0,0,0,0.88)]">
          {renderFooter}
        </div>
      ) : null}

      {paginationNode}
    </div>
  )
}

const TableBase = React.forwardRef(TableInner) as <
  RecordType extends AnyRecord = AnyRecord,
>(
  props: TableProps<RecordType> & { ref?: React.Ref<HTMLDivElement> }
) => React.ReactElement | null

type TableComponent = typeof TableBase & {
  displayName?: string
  SELECTION_COLUMN?: symbol
  EXPAND_COLUMN?: symbol
}

const Table = TableBase as TableComponent
Table.displayName = "Table"

export {
  Table,
  tableCellVariants,
  tableRowVariants,
}

export type { VariantProps }

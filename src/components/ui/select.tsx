import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Select — Ant Design Open Source kit (Figma page Select).
 * API shape: Ant Design Select. Visual from Select + Selection-Item.
 *
 * Figma axes → props:
 *   Size large|medium|small → size lg|default|sm
 *   Filled → value present | MultiSelect → mode="multiple"
 *   Custom Tag → tagRender / maxTagCount | Disabled → disabled
 *   Open → open | Hovering → CSS :hover
 */

const selectTriggerVariants = cva(
  [
    "relative flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[6px] border border-border bg-background text-sm leading-[22px]",
    "transition-colors outline-none",
    "hover:border-primary-hover",
    "focus-within:border-primary focus-within:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
    "data-[state=open]:border-primary data-[state=open]:shadow-[0_0_0_2px_rgba(5,145,255,0.1)]",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "min-h-6 rounded-[4px] px-[7px]",
        default: "min-h-8 px-[11px]",
        lg: "min-h-10 rounded-[8px] px-[11px] text-base leading-6",
      },
      filled: {
        true: "text-foreground",
        false: "text-muted-foreground",
      },
      multiple: {
        true: "h-auto py-0.5",
        false: "",
      },
    },
    compoundVariants: [
      { multiple: false, size: "sm", class: "h-6" },
      { multiple: false, size: "default", class: "h-8" },
      { multiple: false, size: "lg", class: "h-10" },
    ],
    defaultVariants: { size: "default", filled: false, multiple: false },
  }
)

const selectOptionVariants = cva(
  [
    "relative flex cursor-pointer select-none items-center px-3 py-[5px] text-sm leading-[22px] outline-none",
  ].join(" "),
  {
    variants: {
      state: {
        default: "bg-background text-foreground hover:bg-muted",
        active: "bg-primary-bg text-foreground font-medium",
        disabled: "pointer-events-none text-muted-foreground",
      },
    },
    defaultVariants: { state: "default" },
  }
)

const selectTagVariants = cva(
  [
    "inline-flex max-w-full items-center gap-1 rounded-[4px] bg-muted text-foreground",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-4 px-1 text-xs leading-4",
        default: "h-6 px-2 text-sm leading-5",
        lg: "my-1 h-8 px-2 text-base leading-6",
      },
      disabled: {
        true: "text-muted-foreground",
        false: "",
      },
    },
    defaultVariants: { size: "default", disabled: false },
  }
)

export type SelectValue = string | number

export type SelectOption = {
  label?: React.ReactNode
  value?: SelectValue
  disabled?: boolean
  /** Nested options → OptGroup */
  options?: SelectOption[]
  /** Group title when using options[] */
  title?: React.ReactNode
}

export type SelectMode = "multiple" | "tags"

export interface SelectProps {
  options?: SelectOption[]
  value?: SelectValue | SelectValue[]
  defaultValue?: SelectValue | SelectValue[]
  onChange?: (
    value: SelectValue | SelectValue[],
    option?: SelectOption | SelectOption[]
  ) => void
  mode?: SelectMode
  size?: NonNullable<VariantProps<typeof selectTriggerVariants>["size"]>
  disabled?: boolean
  placeholder?: string
  allowClear?: boolean
  showSearch?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  popupClassName?: string
  maxTagCount?: number | "responsive"
  tagRender?: (props: {
    label: React.ReactNode
    value: SelectValue
    disabled: boolean
    closable: boolean
    onClose: (e: React.MouseEvent) => void
  }) => React.ReactNode
  filterOption?:
    | boolean
    | ((input: string, option: SelectOption) => boolean)
  notFoundContent?: React.ReactNode
  onSearch?: (value: string) => void
}

function flattenOptions(options: SelectOption[]): SelectOption[] {
  const out: SelectOption[] = []
  for (const opt of options) {
    if (opt.options) {
      out.push(...opt.options.filter((o) => o.value !== undefined))
    } else if (opt.value !== undefined) {
      out.push(opt)
    }
  }
  return out
}

function defaultFilter(input: string, option: SelectOption) {
  const label =
    typeof option.label === "string"
      ? option.label
      : String(option.value ?? "")
  return label.toLowerCase().includes(input.toLowerCase())
}

function toArray(value: SelectValue | SelectValue[] | undefined): SelectValue[] {
  if (value === undefined || value === null || value === "") return []
  return Array.isArray(value) ? value : [value]
}

const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      options = [],
      value,
      defaultValue,
      onChange,
      mode,
      size = "default",
      disabled = false,
      placeholder = "Please select",
      allowClear = false,
      showSearch = false,
      open: openProp,
      onOpenChange,
      className,
      popupClassName,
      maxTagCount,
      tagRender,
      filterOption = true,
      notFoundContent = "No data",
      onSearch,
    },
    ref
  ) => {
    const isMultiple = mode === "multiple" || mode === "tags"
    const [uncontrolled, setUncontrolled] = React.useState<SelectValue[]>(() =>
      toArray(defaultValue)
    )
    const [internalOpen, setInternalOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const searchRef = React.useRef<HTMLInputElement>(null)

    const selected = value !== undefined ? toArray(value) : uncontrolled
    const open = openProp ?? internalOpen
    const filled = selected.length > 0
    const flat = React.useMemo(() => flattenOptions(options), [options])

    const setOpen = (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (!next) setSearch("")
      if (next && showSearch) {
        requestAnimationFrame(() => searchRef.current?.focus())
      }
    }

    const commit = (next: SelectValue[]) => {
      if (value === undefined) setUncontrolled(next)
      if (isMultiple) {
        const opts = next
          .map((v) => flat.find((o) => String(o.value) === String(v)))
          .filter(Boolean) as SelectOption[]
        onChange?.(next, opts)
      } else {
        const v = next[0]
        const opt = flat.find((o) => String(o.value) === String(v))
        onChange?.(v ?? "", opt)
      }
    }

    const filteredGroups = React.useMemo(() => {
      const keep = (opt: SelectOption) => {
        if (filterOption === false || !search) return true
        const fn =
          typeof filterOption === "function" ? filterOption : defaultFilter
        return fn(search, opt)
      }

      const groups: Array<{
        label?: React.ReactNode
        options: SelectOption[]
      }> = []

      for (const opt of options) {
        if (opt.options) {
          const kids = opt.options.filter(keep)
          if (kids.length) {
            groups.push({ label: opt.label ?? opt.title, options: kids })
          }
        } else if (opt.value !== undefined && keep(opt)) {
          const last = groups[groups.length - 1]
          if (last && last.label === undefined) {
            last.options.push(opt)
          } else {
            groups.push({ options: [opt] })
          }
        }
      }

      if (mode === "tags" && search.trim()) {
        const exists = flat.some(
          (o) => String(o.value).toLowerCase() === search.trim().toLowerCase()
        )
        if (!exists) {
          groups.push({
            options: [{ value: search.trim(), label: search.trim() }],
          })
        }
      }

      return groups
    }, [options, search, filterOption, mode, flat])

    const isSelected = (v: SelectValue) =>
      selected.some((s) => String(s) === String(v))

    const handleSelect = (option: SelectOption) => {
      if (option.disabled || option.value === undefined) return
      const v = option.value
      if (isMultiple) {
        const next = isSelected(v)
          ? selected.filter((s) => String(s) !== String(v))
          : [...selected, v]
        commit(next)
        if (showSearch) setSearch("")
      } else {
        commit([v])
        setOpen(false)
      }
    }

    const removeTag = (v: SelectValue, e: React.MouseEvent) => {
      e.stopPropagation()
      commit(selected.filter((s) => String(s) !== String(v)))
    }

    const labelFor = (v: SelectValue) => {
      const found = flat.find((o) => String(o.value) === String(v))
      return found?.label ?? String(v)
    }

    const visibleTags = (() => {
      if (!isMultiple) return []
      if (typeof maxTagCount === "number" && selected.length > maxTagCount) {
        return selected.slice(0, maxTagCount)
      }
      return selected
    })()
    const omitted =
      isMultiple && typeof maxTagCount === "number"
        ? Math.max(0, selected.length - maxTagCount)
        : 0

    const displaySingle = filled ? labelFor(selected[0]) : placeholder

    const triggerInner = (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        data-state={open ? "open" : "closed"}
        className={cn(
          selectTriggerVariants({
            size,
            filled,
            multiple: isMultiple,
          }),
          className
        )}
      >
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1 text-left">
          {isMultiple ? (
            filled ? (
              <>
                {visibleTags.map((v) => {
                  const label = labelFor(v)
                  const closable = !disabled
                  const onClose = (e: React.MouseEvent) => removeTag(v, e)
                  if (tagRender) {
                    return (
                      <React.Fragment key={String(v)}>
                        {tagRender({
                          label,
                          value: v,
                          disabled,
                          closable,
                          onClose,
                        })}
                      </React.Fragment>
                    )
                  }
                  return (
                    <span
                      key={String(v)}
                      className={cn(selectTagVariants({ size, disabled }))}
                    >
                      <span className="truncate">{label}</span>
                      {closable ? (
                        <Icon
                          name="close"
                          size="xs"
                          className="shrink-0 hover:text-foreground"
                          onClick={onClose}
                        />
                      ) : null}
                    </span>
                  )
                })}
                {omitted > 0 ? (
                  <span className={cn(selectTagVariants({ size, disabled }))}>
                    +{omitted}...
                  </span>
                ) : null}
                {showSearch && open ? (
                  <input
                    ref={searchRef}
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      onSearch?.(e.target.value)
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="min-w-[4px] flex-1 border-0 bg-transparent p-0 text-sm outline-none"
                    disabled={disabled}
                  />
                ) : null}
              </>
            ) : showSearch && open ? (
              <input
                ref={searchRef}
                value={search}
                placeholder={placeholder}
                onChange={(e) => {
                  setSearch(e.target.value)
                  onSearch?.(e.target.value)
                }}
                onClick={(e) => e.stopPropagation()}
                className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                disabled={disabled}
              />
            ) : (
              <span className="truncate">{placeholder}</span>
            )
          ) : showSearch && open ? (
            <input
              ref={searchRef}
              value={search}
              placeholder={String(displaySingle)}
              onChange={(e) => {
                setSearch(e.target.value)
                onSearch?.(e.target.value)
              }}
              onClick={(e) => e.stopPropagation()}
              className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              disabled={disabled}
            />
          ) : (
            <span className="truncate">{displaySingle}</span>
          )}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-muted-foreground">
          {allowClear && filled ? (
            <Icon
              name="close"
              size="sm"
              className="hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation()
                commit([])
              }}
            />
          ) : null}
          <Icon name="down" size="sm" aria-hidden />
        </span>
      </button>
    )

    const optionList = filteredGroups.flatMap((g) => g.options)
    const empty = optionList.length === 0

    return (
      <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
        <PopoverPrimitive.Trigger asChild>{triggerInner}</PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            onOpenAutoFocus={(e) => {
              if (showSearch) e.preventDefault()
            }}
            className={cn(
              "z-50 max-h-64 min-w-[var(--radix-popover-trigger-width)] overflow-auto rounded-[8px] bg-background py-1",
              "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
              popupClassName
            )}
          >
            {empty ? (
              <div className="px-3 py-[5px] text-sm text-muted-foreground">
                {notFoundContent}
              </div>
            ) : (
              <ul role="listbox" className="m-0 list-none p-0">
                {filteredGroups.map((group, gi) => (
                  <React.Fragment key={gi}>
                    {group.label != null ? (
                      <li
                        role="presentation"
                        className="px-3 py-1 text-xs text-muted-foreground"
                      >
                        {group.label}
                      </li>
                    ) : null}
                    {group.options.map((option) => {
                      const selectedHere =
                        option.value !== undefined && isSelected(option.value)
                      const state = option.disabled
                        ? "disabled"
                        : selectedHere
                          ? "active"
                          : "default"
                      return (
                        <li
                          key={String(option.value)}
                          role="option"
                          aria-selected={selectedHere}
                          aria-disabled={option.disabled}
                          className={cn(selectOptionVariants({ state }))}
                          onMouseDown={(e) => {
                            e.preventDefault()
                            handleSelect(option)
                          }}
                        >
                          <span className="min-w-0 flex-1 truncate">
                            {option.label ?? String(option.value)}
                          </span>
                          {selectedHere && isMultiple ? (
                            <Icon
                              name="check"
                              size="xs"
                              className="ml-2 text-primary"
                              aria-hidden
                            />
                          ) : null}
                        </li>
                      )
                    })}
                  </React.Fragment>
                ))}
              </ul>
            )}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  }
)
Select.displayName = "Select"

export {
  Select,
  selectTriggerVariants,
  selectOptionVariants,
  selectTagVariants,
}

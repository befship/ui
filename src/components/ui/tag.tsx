import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Tag — Ant Design Open Source kit (Figma page Tag).
 * API shape: Ant Design Tag (+ Tag.CheckableTag). Visual from
 * COMPONENT_SETs Tag, Tag.CheckableTag, TagGroup.
 *
 * Figma axes → props:
 *   Color presets → color
 *   Icon → icon
 *   Closable#… → closable / onClose
 *   Tag.CheckableTag Checked → checked / onChange
 */

export type TagPresetColor =
  | "default"
  | "magenta"
  | "red"
  | "volcano"
  | "orange"
  | "gold"
  | "lime"
  | "green"
  | "cyan"
  | "blue"
  | "geekblue"
  | "purple"

/** Preset tokens from figma/tag.colors.json */
const PRESET_COLORS: Record<
  TagPresetColor,
  { bg: string; border: string; fg: string }
> = {
  default: { bg: "#fafafa", border: "#d9d9d9", fg: "rgba(0,0,0,0.85)" },
  magenta: { bg: "#fff0f6", border: "#ffadd2", fg: "#eb2f96" },
  red: { bg: "#fff1f0", border: "#ffa39e", fg: "#f5222d" },
  volcano: { bg: "#fff2e8", border: "#ffbb96", fg: "#fa541c" },
  orange: { bg: "#fff7e6", border: "#ffd591", fg: "#fa8c16" },
  gold: { bg: "#fffbe6", border: "#ffe58f", fg: "#faad14" },
  lime: { bg: "#fcffe6", border: "#eaff8f", fg: "#a0d911" },
  green: { bg: "#f6ffed", border: "#b7eb8f", fg: "#52c41a" },
  cyan: { bg: "#e6fffb", border: "#87e8de", fg: "#13c2c2" },
  blue: { bg: "#e6f7ff", border: "#91d5ff", fg: "#1890ff" },
  geekblue: { bg: "#f0f5ff", border: "#adc6ff", fg: "#2f54eb" },
  purple: { bg: "#f9f0ff", border: "#d3adf7", fg: "#722ed1" },
}

const tagVariants = cva(
  [
    "inline-flex max-w-full items-center gap-[3px] align-middle",
    "h-[22px] rounded-[2px] border border-solid px-2 py-px",
    "text-[12px] leading-5 font-normal whitespace-nowrap",
    "transition-colors",
  ].join(" "),
  {
    variants: {
      /** Custom solid (hex) vs preset tint */
      solid: {
        true: "border-transparent text-white",
        false: "",
      },
    },
    defaultVariants: { solid: false },
  }
)

function isPresetColor(color?: string): color is TagPresetColor {
  return !!color && color in PRESET_COLORS
}

function isCustomHex(color?: string): boolean {
  if (!color) return false
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color.trim())
}

export interface TagProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color" | "onClose">,
    VariantProps<typeof tagVariants> {
  /** Preset name or custom hex (solid fill) */
  color?: TagPresetColor | (string & {})
  /** Leading icon (Figma Icon=true) */
  icon?: React.ReactNode
  /** Figma Closable BOOLEAN */
  closable?: boolean
  /** Custom close icon; defaults to Icon close */
  closeIcon?: React.ReactNode
  onClose?: (e: React.MouseEvent<HTMLElement>) => void
  /** Prevent default close (hide) when true via onClose preventDefault */
  visible?: boolean
  children?: React.ReactNode
}

const TagRoot = React.forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      className,
      color,
      icon,
      closable = false,
      closeIcon,
      onClose,
      visible,
      children,
      style,
      onClick,
      ...props
    },
    ref
  ) => {
    const [internalVisible, setInternalVisible] = React.useState(true)
    const shown = visible !== undefined ? visible : internalVisible
    if (!shown) return null

    const preset = isPresetColor(color)
      ? PRESET_COLORS[color]
      : color
        ? undefined
        : PRESET_COLORS.default
    const customSolid = !preset && isCustomHex(color)
    const resolved = preset ?? PRESET_COLORS.default

    const colorStyle: React.CSSProperties = customSolid
      ? {
          backgroundColor: color,
          borderColor: color,
          color: "#ffffff",
        }
      : {
          backgroundColor: resolved.bg,
          borderColor: resolved.border,
          color: resolved.fg,
        }

    const handleClose = (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation()
      onClose?.(e)
      if (!e.defaultPrevented && visible === undefined) {
        setInternalVisible(false)
      }
    }

    return (
      <span
        ref={ref}
        className={cn(
          tagVariants({ solid: customSolid }),
          onClick && "cursor-pointer",
          className
        )}
        style={{ ...colorStyle, ...style }}
        onClick={onClick}
        {...props}
      >
        {icon != null ? (
          <span className="inline-flex size-[10.5px] shrink-0 items-center justify-center [&_svg]:size-[10.5px]">
            {icon}
          </span>
        ) : null}
        <span className="inline-block truncate">{children}</span>
        {closable ? (
          <button
            type="button"
            aria-label="Close"
            className={cn(
              "ml-0.5 inline-flex size-2.5 shrink-0 cursor-pointer items-center justify-center",
              "border-0 bg-transparent p-0 opacity-60 hover:opacity-100",
              "[&_svg]:size-2.5"
            )}
            style={{ color: "inherit" }}
            onClick={handleClose}
          >
            {closeIcon ?? <Icon name="close" aria-hidden />}
          </button>
        ) : null}
      </span>
    )
  }
)
TagRoot.displayName = "Tag"

export interface CheckableTagProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange" | "color"> {
  checked?: boolean
  onChange?: (checked: boolean) => void
  children?: React.ReactNode
}

const CheckableTag = React.forwardRef<HTMLSpanElement, CheckableTagProps>(
  (
    { className, checked = false, onChange, onClick, children, style, ...props },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
      onClick?.(e)
      if (e.defaultPrevented) return
      onChange?.(!checked)
    }

    return (
      <span
        ref={ref}
        role="button"
        tabIndex={0}
        aria-pressed={checked}
        className={cn(
          tagVariants(),
          "cursor-pointer select-none border-transparent",
          checked
            ? "bg-[#1890ff] text-white hover:bg-[#40a9ff]"
            : "bg-transparent text-black/85 hover:text-[#1890ff]",
          className
        )}
        style={style}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onChange?.(!checked)
          }
        }}
        {...props}
      >
        <span className="inline-block truncate">{children}</span>
      </span>
    )
  }
)
CheckableTag.displayName = "Tag.CheckableTag"

type TagCompound = typeof TagRoot & {
  CheckableTag: typeof CheckableTag
}

const Tag = TagRoot as TagCompound
Tag.CheckableTag = CheckableTag

export { Tag, CheckableTag, tagVariants, PRESET_COLORS as tagPresetColors }

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { lightPalette } from "@/tokens/colors"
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

/** Preset tokens aligned to figma/colors.json light palette (1 / 3 / 6). */
const PRESET_COLORS: Record<
  TagPresetColor,
  { bg: string; border: string; fg: string }
> = {
  default: {
    bg: lightPalette["gray-2"],
    border: lightPalette["gray-5"],
    fg: "rgba(0,0,0,0.88)",
  },
  magenta: {
    bg: lightPalette["magenta-1"],
    border: lightPalette["magenta-3"],
    fg: lightPalette["magenta-6"],
  },
  red: {
    bg: lightPalette["red-1"],
    border: lightPalette["red-3"],
    fg: lightPalette["red-6"],
  },
  volcano: {
    bg: lightPalette["volcano-1"],
    border: lightPalette["volcano-3"],
    fg: lightPalette["volcano-6"],
  },
  orange: {
    bg: lightPalette["orange-1"],
    border: lightPalette["orange-3"],
    fg: lightPalette["orange-6"],
  },
  gold: {
    bg: lightPalette["gold-1"],
    border: lightPalette["gold-3"],
    fg: lightPalette["gold-6"],
  },
  lime: {
    bg: lightPalette["lime-1"],
    border: lightPalette["lime-3"],
    fg: lightPalette["lime-6"],
  },
  green: {
    bg: lightPalette["green-1"],
    border: lightPalette["green-3"],
    fg: lightPalette["green-6"],
  },
  cyan: {
    bg: lightPalette["cyan-1"],
    border: lightPalette["cyan-3"],
    fg: lightPalette["cyan-6"],
  },
  blue: {
    bg: lightPalette["blue-1"],
    border: lightPalette["blue-3"],
    fg: lightPalette["blue-6"],
  },
  geekblue: {
    bg: lightPalette["geekblue-1"],
    border: lightPalette["geekblue-3"],
    fg: lightPalette["geekblue-6"],
  },
  purple: {
    bg: lightPalette["purple-1"],
    border: lightPalette["purple-3"],
    fg: lightPalette["purple-6"],
  },
}

const tagVariants = cva(
  [
    "inline-flex max-w-full items-center gap-[3px] align-middle",
    "h-[22px] rounded-[4px] border border-solid px-2 py-px",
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
            ? "bg-[#1677ff] text-white hover:bg-[#4096ff]"
            : "bg-transparent text-black/[0.88] hover:text-[#1677ff]",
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

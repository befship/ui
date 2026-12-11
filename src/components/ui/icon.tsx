import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import registry from "@/icons/registry.json"

type Theme = "outlined" | "filled" | "twoTone"

type SimpleIcon = { viewBox: string; paths: string[] }
type TwoToneIcon = {
  viewBox: string
  paths: { d: string; tone: "primary" | "secondary" }[]
}

const catalogs = registry as {
  outlined: Record<string, SimpleIcon>
  filled: Record<string, SimpleIcon>
  twoTone: Record<string, TwoToneIcon>
}

const iconVariants = cva("inline-block shrink-0 align-middle fill-current", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-3.5",
      default: "size-[1em]",
      md: "size-4",
      lg: "size-5",
      xl: "size-6",
    },
    spin: {
      true: "animate-spin",
      false: "",
    },
  },
  defaultVariants: {
    size: "default",
    spin: false,
  },
})

export type IconName = string

export interface IconProps
  extends Omit<React.SVGProps<SVGSVGElement>, "name" | "children">,
    VariantProps<typeof iconVariants> {
  /** kebab-case name from Ant Design kit (e.g. `down`, `up-circle`) */
  name: IconName
  theme?: Theme
  /** Two-tone primary color (defaults to currentColor) */
  twoToneColor?: string
  rotate?: number
}

function resolveIcon(name: string, theme: Theme) {
  if (theme === "twoTone") return catalogs.twoTone[name]
  if (theme === "filled") return catalogs.filled[name] ?? catalogs.outlined[name]
  return catalogs.outlined[name] ?? catalogs.filled[name]
}

const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  (
    {
      name,
      theme = "outlined",
      size,
      spin = false,
      twoToneColor,
      rotate,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const data = resolveIcon(name, theme)
    if (!data) {
      if (import.meta.env.DEV) {
        console.warn(`[Icon] unknown icon "${name}" theme=${theme}`)
      }
      return null
    }

    const isTwoTone = theme === "twoTone" && Array.isArray(data.paths) && typeof data.paths[0] !== "string"

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={data.viewBox}
        role="img"
        aria-hidden={props["aria-label"] || props["aria-labelledby"] ? undefined : true}
        focusable="false"
        className={cn(iconVariants({ size, spin: !!spin }), className)}
        style={{
          ...style,
          ...(rotate != null ? { transform: `rotate(${rotate}deg)` } : null),
        }}
        {...props}
      >
        {isTwoTone
          ? (data as TwoToneIcon).paths.map((p, i) => (
              <path
                key={i}
                d={p.d}
                fill={
                  p.tone === "secondary"
                    ? twoToneColor
                      ? undefined
                      : "currentColor"
                    : "currentColor"
                }
                fillOpacity={p.tone === "secondary" ? 0.3 : 1}
                style={
                  p.tone === "primary" && twoToneColor
                    ? { fill: twoToneColor }
                    : p.tone === "secondary" && twoToneColor
                      ? { fill: twoToneColor, fillOpacity: 0.3 }
                      : undefined
                }
              />
            ))
          : (data as SimpleIcon).paths.map((d, i) => (
              <path key={i} d={d} fill="currentColor" />
            ))}
      </svg>
    )
  }
)
Icon.displayName = "Icon"

export function listIcons(theme: Theme = "outlined"): string[] {
  return Object.keys(catalogs[theme]).sort()
}

export { Icon, iconVariants }

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Skeleton — Ant Design Open Source kit (Figma page Skeleton).
 * Drafted from Usage (no COMPONENT_SET on Components column).
 * API shape: Ant Design Skeleton (+ Button / Avatar / Input / Image / Node).
 *
 * Usage → props:
 *   Basic / Complex → avatar + paragraph + title
 *   Active Animation → active
 *   Button/Avatar/Input/Image shapes & sizes → subcomponents
 */

const skeletonBlock = cva(
  "block bg-[#f2f2f2] [background-size:400%_100%]",
  {
    variants: {
      active: {
        true: "animate-skeleton-loading bg-gradient-to-r from-[#f2f2f2] via-[#e6e6e6] to-[#f2f2f2]",
        false: "",
      },
      round: {
        true: "rounded-full",
        false: "rounded-[2px]",
      },
    },
    defaultVariants: {
      active: false,
      round: false,
    },
  }
)

type SkeletonSize = "large" | "default" | "small"

function sizePx(size: SkeletonSize | undefined, map: Record<SkeletonSize, number>) {
  return map[size ?? "default"]
}

export interface SkeletonButtonProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof skeletonBlock> {
  size?: SkeletonSize
  shape?: "default" | "round" | "circle"
  block?: boolean
}

const SkeletonButton = React.forwardRef<HTMLSpanElement, SkeletonButtonProps>(
  (
    {
      className,
      active = false,
      size = "default",
      shape = "default",
      block = false,
      style,
      ...props
    },
    ref
  ) => {
    const h = sizePx(size, { large: 40, default: 32, small: 24 })
    const isCircle = shape === "circle"
    const isRound = shape === "round" || isCircle
    const w = isCircle ? h : block ? "100%" : sizePx(size, { large: 80, default: 64, small: 48 })
    return (
      <span
        ref={ref}
        aria-hidden
        className={cn(
          skeletonBlock({ active: !!active, round: isRound }),
          block && !isCircle && "w-full",
          className
        )}
        style={{
          width: typeof w === "number" ? w : w,
          height: h,
          ...style,
        }}
        {...props}
      />
    )
  }
)
SkeletonButton.displayName = "Skeleton.Button"

export interface SkeletonAvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof skeletonBlock> {
  size?: SkeletonSize | number
  shape?: "circle" | "square"
}

const SkeletonAvatar = React.forwardRef<HTMLSpanElement, SkeletonAvatarProps>(
  (
    {
      className,
      active = false,
      size = "default",
      shape = "circle",
      style,
      ...props
    },
    ref
  ) => {
    const dim =
      typeof size === "number"
        ? size
        : sizePx(size, { large: 40, default: 32, small: 24 })
    return (
      <span
        ref={ref}
        aria-hidden
        className={cn(
          skeletonBlock({
            active: !!active,
            round: shape !== "square",
          }),
          shape === "square" && "rounded-[2px]",
          className
        )}
        style={{ width: dim, height: dim, ...style }}
        {...props}
      />
    )
  }
)
SkeletonAvatar.displayName = "Skeleton.Avatar"

export interface SkeletonInputProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof skeletonBlock> {
  size?: SkeletonSize
  block?: boolean
}

const SkeletonInput = React.forwardRef<HTMLSpanElement, SkeletonInputProps>(
  (
    {
      className,
      active = false,
      size = "default",
      block = false,
      style,
      ...props
    },
    ref
  ) => {
    const h = sizePx(size, { large: 40, default: 32, small: 24 })
    return (
      <span
        ref={ref}
        aria-hidden
        className={cn(
          skeletonBlock({ active: !!active, round: false }),
          "inline-block min-w-[160px] rounded-[2px]",
          block && "w-full min-w-0",
          className
        )}
        style={{ height: h, width: block ? "100%" : undefined, ...style }}
        {...props}
      />
    )
  }
)
SkeletonInput.displayName = "Skeleton.Input"

export interface SkeletonImageProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonBlock> {}

const SkeletonImage = React.forwardRef<HTMLDivElement, SkeletonImageProps>(
  ({ className, active = false, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden
        className={cn(
          skeletonBlock({ active: !!active, round: false }),
          "relative flex size-[96px] items-center justify-center overflow-hidden rounded-[2px]",
          className
        )}
        style={style}
        {...props}
      >
        <svg
          viewBox="0 0 1098 1024"
          className="size-8 text-black/25"
          fill="currentColor"
          aria-hidden
        >
          <path d="M365.714286 329.142857q0 45.714286-32.036571 77.677714t-77.677714 32.036571-77.677714-32.036571-32.036571-77.677714 32.036571-77.677714 77.677714-32.036571 77.677714 32.036571 32.036571 77.677714zM950.857143 548.571429l0 256-804.571429 0 0-109.714286 182.857143-182.857143 91.428571 91.428571 292.571429-292.571429zM1005.714286 146.285714l-914.285714 0q-7.460571 0-12.873143 5.412571t-5.412571 12.873143l0 694.857143q0 7.460571 5.412571 12.873143t12.873143 5.412571l914.285714 0q7.460571 0 12.873143-5.412571t5.412571-12.873143l0-694.857143q0-7.460571-5.412571-12.873143t-12.873143-5.412571zM1097.142857 164.571429l0 694.857143q0 37.741714-26.843429 64.585143t-64.585143 26.843429l-914.285714 0q-37.741714 0-64.585143-26.843429t-26.843429-64.585143l0-694.857143q0-37.741714 26.843429-64.585143t64.585143-26.843429l914.285714 0q37.741714 0 64.585143 26.843429t26.843429 64.585143z" />
        </svg>
      </div>
    )
  }
)
SkeletonImage.displayName = "Skeleton.Image"

export interface SkeletonNodeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonBlock> {
  fullSize?: boolean
}

const SkeletonNode = React.forwardRef<HTMLDivElement, SkeletonNodeProps>(
  (
    { className, active = false, fullSize = false, children, style, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        aria-hidden
        className={cn(
          skeletonBlock({ active: !!active, round: false }),
          "inline-flex items-center justify-center rounded-[2px]",
          fullSize ? "size-full" : "size-20",
          className
        )}
        style={style}
        {...props}
      >
        {children}
      </div>
    )
  }
)
SkeletonNode.displayName = "Skeleton.Node"

export type SkeletonParagraphProps = {
  rows?: number
  width?: number | string | Array<number | string>
}

export interface SkeletonProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Show skeleton vs children */
  loading?: boolean
  /** Shimmer animation (Usage Active) */
  active?: boolean
  /** Avatar placeholder */
  avatar?: boolean | SkeletonAvatarProps
  /** Title bar (default true when paragraph shown) */
  title?: boolean | { width?: number | string }
  /** Paragraph rows */
  paragraph?: boolean | SkeletonParagraphProps
  /** Round corners on title/paragraph bars */
  round?: boolean
  children?: React.ReactNode
}

function resolveParagraph(
  paragraph: SkeletonProps["paragraph"]
): false | SkeletonParagraphProps {
  if (paragraph === false) return false
  if (paragraph === true || paragraph == null) return { rows: 3 }
  return { rows: 3, ...paragraph }
}

function rowWidth(
  index: number,
  rows: number,
  width?: number | string | Array<number | string>
): number | string {
  if (Array.isArray(width)) {
    return width[index] ?? width[width.length - 1] ?? "100%"
  }
  if (width != null) {
    return index === rows - 1 ? width : "100%"
  }
  return index === rows - 1 ? "61%" : "100%"
}

const SkeletonRoot = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      loading = true,
      active = false,
      avatar = false,
      title,
      paragraph,
      round = false,
      children,
      ...props
    },
    ref
  ) => {
    if (!loading) {
      return <>{children}</>
    }

    const showAvatar = !!avatar
    const avatarProps: SkeletonAvatarProps =
      typeof avatar === "object" ? avatar : {}
    const para = resolveParagraph(paragraph === undefined ? true : paragraph)
    const showTitle =
      title === false ? false : title != null ? true : !!para
    const titleWidth =
      typeof title === "object" && title?.width != null ? title.width : "38%"

    return (
      <div
        ref={ref}
        className={cn("flex w-full gap-4", className)}
        aria-busy="true"
        aria-live="polite"
        {...props}
      >
        {showAvatar ? (
          <SkeletonAvatar active={active} {...avatarProps} />
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-3 pt-1">
          {showTitle ? (
            <span
              aria-hidden
              className={cn(
                skeletonBlock({ active, round }),
                "h-4"
              )}
              style={{ width: titleWidth }}
            />
          ) : null}
          {para ? (
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {Array.from({ length: para.rows ?? 3 }).map((_, i) => (
                <li
                  key={i}
                  aria-hidden
                  className={cn(
                    skeletonBlock({ active, round }),
                    "h-4"
                  )}
                  style={{
                    width: rowWidth(i, para.rows ?? 3, para.width),
                  }}
                />
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    )
  }
)
SkeletonRoot.displayName = "Skeleton"

type SkeletonCompound = typeof SkeletonRoot & {
  Button: typeof SkeletonButton
  Avatar: typeof SkeletonAvatar
  Input: typeof SkeletonInput
  Image: typeof SkeletonImage
  Node: typeof SkeletonNode
}

const Skeleton = SkeletonRoot as SkeletonCompound
Skeleton.Button = SkeletonButton
Skeleton.Avatar = SkeletonAvatar
Skeleton.Input = SkeletonInput
Skeleton.Image = SkeletonImage
Skeleton.Node = SkeletonNode

export {
  Skeleton,
  SkeletonButton,
  SkeletonAvatar,
  SkeletonInput,
  SkeletonImage,
  SkeletonNode,
  skeletonBlock,
}

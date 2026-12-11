import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Avatar — Ant Design Open Source kit (Figma page Avatar).
 * API shape: Ant Design Avatar (+ Avatar.Group). Visual from
 * COMPONENT_SETs Avatar, Avatar-Group.
 *
 * Figma axes → props:
 *   Size medium|large|small|custom → size default|large|small|number
 *   Type image|text|icon → src / children / icon
 *   Shape circle|square → shape
 *   Badge none|numeric|dot → compose with Badge (not reimplemented)
 *   Avatar-Group Size + Items → Group size / maxCount
 */

const SIZE_MAP = {
  large: 40,
  default: 32,
  small: 24,
} as const

export type AvatarSize = number | "large" | "default" | "small"

function resolveSizePx(size: AvatarSize = "default"): number {
  if (typeof size === "number") return size
  return SIZE_MAP[size] ?? SIZE_MAP.default
}

function fontSizeFor(px: number): number {
  if (px <= 24) return 12
  if (px <= 32) return 14
  if (px <= 40) return 16
  return Math.floor(px / 2) - 4
}

const avatarVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
    "align-middle whitespace-nowrap select-none",
  ].join(" "),
  {
    variants: {
      shape: {
        circle: "rounded-full",
        /** Figma square radius 2 */
        square: "rounded-[2px]",
      },
    },
    defaultVariants: {
      shape: "circle",
    },
  }
)

type AvatarContextValue = {
  size?: AvatarSize
  shape?: "circle" | "square"
}

const AvatarContext = React.createContext<AvatarContextValue>({})

export interface AvatarProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">,
    VariantProps<typeof avatarVariants> {
  /** Figma Size — large=40, default/medium=32, small=24; number = custom */
  size?: AvatarSize
  shape?: "circle" | "square"
  src?: string
  srcSet?: string
  alt?: string
  /** Icon node when no image / text (default: user icon) */
  icon?: React.ReactNode
  /** Letter / custom text content */
  children?: React.ReactNode
  /**
   * Unit gap (px) between text and avatar edges for autoset font size
   * (Usage: Autoset Font Size).
   */
  gap?: number
  onError?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => boolean | void
  draggable?: boolean
  crossOrigin?: React.ImgHTMLAttributes<HTMLImageElement>["crossOrigin"]
}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      className,
      size: sizeProp,
      shape: shapeProp,
      src,
      srcSet,
      alt,
      icon,
      children,
      gap = 4,
      onError,
      style,
      draggable,
      crossOrigin,
      ...props
    },
    ref
  ) => {
    const group = React.useContext(AvatarContext)
    const size = sizeProp ?? group.size ?? "default"
    const shape = shapeProp ?? group.shape ?? "circle"
    const px = resolveSizePx(size)

    const [imgError, setImgError] = React.useState(false)
    React.useEffect(() => {
      setImgError(false)
    }, [src])

    const hasImage = !!src && !imgError
    const hasText =
      !hasImage &&
      children != null &&
      children !== false &&
      children !== ""
    const showIcon = !hasImage && !hasText

    const textRef = React.useRef<HTMLSpanElement>(null)
    const [textScale, setTextScale] = React.useState(1)

    React.useLayoutEffect(() => {
      if (!hasText || !textRef.current) {
        setTextScale(1)
        return
      }
      const el = textRef.current
      const textWidth = el.scrollWidth
      const available = Math.max(px - gap * 2, 1)
      if (textWidth > available) {
        setTextScale(available / textWidth)
      } else {
        setTextScale(1)
      }
    }, [hasText, children, px, gap])

    let bg = "#cccccc"
    let color = "#ffffff"
    if (hasText) {
      bg = "#1890ff"
      color = "#ffffff"
    } else if (showIcon) {
      bg = "#bfbfbf"
      color = "#ffffff"
    } else if (hasImage) {
      bg = "transparent"
    }

    const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
      const result = onError?.(e)
      if (result !== false) setImgError(true)
    }

    const defaultIcon = (
      <Icon
        name="user"
        className="text-white"
        style={{ fontSize: px / 2, width: px / 2, height: px / 2 }}
      />
    )

    return (
      <span
        ref={ref}
        className={cn(avatarVariants({ shape }), className)}
        style={{
          width: px,
          height: px,
          fontSize: fontSizeFor(px),
          backgroundColor: bg,
          color,
          ...style,
        }}
        {...props}
      >
        {hasImage ? (
          <img
            src={src}
            srcSet={srcSet}
            alt={alt}
            draggable={draggable}
            crossOrigin={crossOrigin}
            onError={handleError}
            className="block size-full object-cover"
          />
        ) : null}
        {hasText ? (
          <span
            ref={textRef}
            className="inline-block origin-center"
            style={{
              transform: `scale(${textScale})`,
            }}
          >
            {children}
          </span>
        ) : null}
        {showIcon ? (icon ?? defaultIcon) : null}
      </span>
    )
  }
)
Avatar.displayName = "Avatar"

export interface AvatarGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Max visible avatars; remainder shown as `+N` */
  maxCount?: number
  /** Style for the overflow avatar */
  maxStyle?: React.CSSProperties
  size?: AvatarSize
  shape?: "circle" | "square"
  children?: React.ReactNode
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      className,
      maxCount,
      maxStyle,
      size = "default",
      shape = "circle",
      children,
      style,
      ...props
    },
    ref
  ) => {
    const items = React.Children.toArray(children).filter(Boolean)
    const max = maxCount != null && maxCount > 0 ? maxCount : items.length
    const visible = items.slice(0, max)
    const overflow = items.length - visible.length

    const ctx = React.useMemo(
      () => ({ size, shape }),
      [size, shape]
    )

    return (
      <AvatarContext.Provider value={ctx}>
        <div
          ref={ref}
          className={cn("inline-flex flex-row items-center", className)}
          style={style}
          {...props}
        >
          {visible.map((child, index) => (
            <span
              key={
                React.isValidElement(child) && child.key != null
                  ? String(child.key)
                  : index
              }
              className={cn(
                "relative inline-flex rounded-full ring-2 ring-white",
                index > 0 && "-ml-2"
              )}
            >
              {React.isValidElement(child)
                ? React.cloneElement(
                    child as React.ReactElement<AvatarProps>,
                    {
                      size:
                        (child as React.ReactElement<AvatarProps>).props
                          .size ?? size,
                      shape:
                        (child as React.ReactElement<AvatarProps>).props
                          .shape ?? shape,
                    }
                  )
                : child}
            </span>
          ))}
          {overflow > 0 ? (
            <span className="relative inline-flex -ml-2 rounded-full ring-2 ring-white">
              <Avatar
                size={size}
                shape={shape}
                style={{
                  backgroundColor: "#f0f0f0",
                  color: "rgba(0,0,0,0.65)",
                  ...maxStyle,
                }}
              >
                {`+${overflow}`}
              </Avatar>
            </span>
          ) : null}
        </div>
      </AvatarContext.Provider>
    )
  }
)
AvatarGroup.displayName = "Avatar.Group"

type AvatarCompound = typeof Avatar & {
  Group: typeof AvatarGroup
}

const AvatarNamespace = Avatar as AvatarCompound
AvatarNamespace.Group = AvatarGroup

export {
  AvatarNamespace as Avatar,
  AvatarGroup,
  avatarVariants,
  SIZE_MAP as avatarSizeMap,
}

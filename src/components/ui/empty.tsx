import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty — Ant Design Open Source kit (Figma page Empty).
 * Drafted from Usage (no COMPONENT_SET on Components column).
 * API shape: Ant Design Empty.
 *
 * Usage → props:
 *   image / Empty.PRESENTED_IMAGE_SIMPLE → image
 *   description / imageStyle / children (extra)
 */

const PRESENTED_IMAGE_DEFAULT = "default" as const
const PRESENTED_IMAGE_SIMPLE = "simple" as const

export type EmptyImagePreset =
  | typeof PRESENTED_IMAGE_DEFAULT
  | typeof PRESENTED_IMAGE_SIMPLE

const emptyVariants = cva(
  "box-border flex flex-col items-center justify-center text-center text-sm leading-[22px] text-foreground-secondary",
  {
    variants: {
      image: {
        default: "",
        simple: "",
      },
    },
    defaultVariants: {
      image: "default",
    },
  }
)

function DefaultEmptyImage({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-[100px] w-[184px]", className)}
      viewBox="0 0 184 152"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g fill="none" fillRule="evenodd">
        <g transform="translate(24 31.67)">
          <ellipse
            fillOpacity="0.8"
            fill="#F5F5F5"
            cx="67.586"
            cy="91.29"
            rx="67.586"
            ry="12.668"
          />
          <path
            d="M122.034 69.674L98.109 40.229c-1.015-1.244-2.561-1.953-4.139-1.953H34.532c-1.578 0-3.124.709-4.139 1.953L6.468 69.674v15.383h115.566V69.674z"
            fill="#AEB8C2"
          />
          <path
            d="M101.537 86.214L80.62 61.102c-1.015-1.244-2.561-1.953-4.139-1.953H41.513c-1.578 0-3.124.709-4.139 1.953L16.457 86.214v10.796h85.08V86.214z"
            fill="#F5F5F7"
          />
          <path
            d="M33.83 0h67.933v56.286H33.83z"
            fill="#FFF"
          />
          <path
            d="M42.678 7.953h50.237v8.385H42.678zm0 17.385h50.237v8.385H42.678zm0 17.385h25.119v8.385H42.678z"
            fill="#DCDEE0"
          />
          <path
            d="M123.447 69.611H24.083L6.468 91.29c3.544 2.544 11.341 5.908 22.286 5.908h84.141c10.944 0 18.741-3.364 22.286-5.908l-11.734-21.679z"
            fill="#DCE0E6"
          />
        </g>
        <path
          d="M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.76-4.109-10.916C138.802 8.101 148.92 0 161.402 0 173.881 0 184 8.101 184 18.089c0 9.988-10.118 18.089-22.599 18.089-4.528 0-8.744-1.066-12.28-2.886z"
          fill="#FFF"
        />
        <g transform="translate(149.65 15.383)" fill="#FFF">
          <circle cx="7.867" cy="7.867" r="7.867" fill="#FFF" />
          <rect x="5.867" y="4" width="4" height="10" rx="1" fill="#DCE0E6" />
          <rect
            transform="rotate(90 7.867 9)"
            x="5.867"
            y="4"
            width="4"
            height="10"
            rx="1"
            fill="#DCE0E6"
          />
        </g>
      </g>
    </svg>
  )
}

function SimpleEmptyImage({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-10 w-16", className)}
      viewBox="0 0 64 41"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g transform="translate(0 1)" fill="none" fillRule="evenodd">
        <ellipse fill="#F5F5F5" cx="32" cy="33" rx="32" ry="7" />
        <g fillRule="nonzero" stroke="#D9D9D9">
          <path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z" />
          <path
            d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z"
            fill="#FAFAFA"
          />
        </g>
      </g>
    </svg>
  )
}

function renderImage(
  image: React.ReactNode | string | undefined,
  imageStyle?: React.CSSProperties
) {
  if (image === null) return null

  const wrap = (node: React.ReactNode) => (
    <div className="mb-2 h-[100px] text-[80px] leading-[100px]" style={imageStyle}>
      {node}
    </div>
  )

  if (image === undefined || image === PRESENTED_IMAGE_DEFAULT) {
    return wrap(<DefaultEmptyImage />)
  }
  if (image === PRESENTED_IMAGE_SIMPLE) {
    return (
      <div className="mb-2" style={imageStyle}>
        <SimpleEmptyImage />
      </div>
    )
  }
  if (typeof image === "string") {
    return wrap(
      <img src={image} alt="" className="mx-auto h-full max-h-[100px] object-contain" />
    )
  }
  return wrap(image)
}

export interface EmptyProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Preset symbol/string, image URL, or custom ReactNode */
  image?: React.ReactNode | string
  imageStyle?: React.CSSProperties
  /** `false` hides description */
  description?: React.ReactNode
  /** Extra content below description (e.g. Create Now button) */
  children?: React.ReactNode
}

const EmptyRoot = React.forwardRef<HTMLDivElement, EmptyProps>(
  (
    {
      className,
      image = PRESENTED_IMAGE_DEFAULT,
      imageStyle,
      description = "No Data",
      children,
      ...props
    },
    ref
  ) => {
    const showDescription = description !== false && description != null

    return (
      <div
        ref={ref}
        className={cn(emptyVariants(), className)}
        {...props}
      >
        {renderImage(image, imageStyle)}
        {showDescription ? (
          <div className="text-sm leading-[22px] text-foreground-secondary">
            {description}
          </div>
        ) : null}
        {children != null ? (
          <div className="mt-4">{children}</div>
        ) : null}
      </div>
    )
  }
)
EmptyRoot.displayName = "Empty"

const Empty = Object.assign(EmptyRoot, {
  PRESENTED_IMAGE_DEFAULT,
  PRESENTED_IMAGE_SIMPLE,
})

export {
  Empty,
  emptyVariants,
  PRESENTED_IMAGE_DEFAULT,
  PRESENTED_IMAGE_SIMPLE,
}

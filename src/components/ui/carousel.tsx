import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Carousel — Ant Design Open Source kit (Figma page Carousel).
 * API shape: Ant Design Carousel. Visual from COMPONENT_SET Slick (dot states).
 *
 * Figma axes → props:
 *   Slick State inactive|hover|active → CSS on dots (not props)
 * Usage → autoplay, fade, dotPosition top|bottom|left|right
 */

export type CarouselDotPosition = "top" | "bottom" | "left" | "right"
export type CarouselEffect = "scrollx" | "fade"

const carouselDotVariants = cva(
  [
    "mx-0.5 block h-[3px] cursor-pointer rounded-[1px] border-0 p-0 transition-[width,background-color] duration-200",
    "outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
  ].join(" "),
  {
    variants: {
      state: {
        /** Figma inactive — ~16×3 */
        inactive: "w-4 bg-black/15 hover:bg-black/30",
        /** Figma active — ~24×3 */
        active: "w-6 bg-primary",
      },
      vertical: {
        true: "mx-0 my-0.5 h-4 w-[3px]",
        false: "",
      },
    },
    compoundVariants: [
      {
        state: "active",
        vertical: true,
        class: "h-6 w-[3px]",
      },
      {
        state: "inactive",
        vertical: true,
        class: "h-4 w-[3px]",
      },
    ],
    defaultVariants: {
      state: "inactive",
      vertical: false,
    },
  }
)

export interface CarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  autoplay?: boolean
  autoplaySpeed?: number
  /** Usage: Position Top|Bottom|Left|Right */
  dotPosition?: CarouselDotPosition
  dots?: boolean | { className?: string }
  /** scrollx (default) | fade */
  effect?: CarouselEffect
  afterChange?: (current: number) => void
  beforeChange?: (from: number, to: number) => void
  children?: React.ReactNode
}

function toSlides(children: React.ReactNode) {
  return React.Children.toArray(children).filter((child) => {
    if (child == null || typeof child === "boolean") return false
    return true
  })
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      className,
      autoplay = false,
      autoplaySpeed = 3000,
      dotPosition = "bottom",
      dots = true,
      effect = "scrollx",
      afterChange,
      beforeChange,
      children,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const slides = toSlides(children)
    const count = slides.length
    const [current, setCurrent] = React.useState(0)
    const [paused, setPaused] = React.useState(false)
    const vertical = dotPosition === "left" || dotPosition === "right"
    const showDots = dots !== false && count > 0

    const goTo = React.useCallback(
      (index: number) => {
        if (count === 0) return
        const next = ((index % count) + count) % count
        setCurrent((prev) => {
          if (prev === next) return prev
          beforeChange?.(prev, next)
          queueMicrotask(() => afterChange?.(next))
          return next
        })
      },
      [afterChange, beforeChange, count]
    )

    React.useEffect(() => {
      if (!autoplay || paused || count <= 1) return
      const id = window.setInterval(() => {
        setCurrent((prev) => {
          const to = (prev + 1) % count
          beforeChange?.(prev, to)
          queueMicrotask(() => afterChange?.(to))
          return to
        })
      }, autoplaySpeed)
      return () => window.clearInterval(id)
    }, [afterChange, autoplay, autoplaySpeed, beforeChange, count, paused])

    const dotsClassName =
      typeof dots === "object" && dots ? dots.className : undefined

    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full overflow-hidden",
          vertical && "flex",
          className
        )}
        onMouseEnter={(e) => {
          setPaused(true)
          onMouseEnter?.(e)
        }}
        onMouseLeave={(e) => {
          setPaused(false)
          onMouseLeave?.(e)
        }}
        {...props}
      >
        <div
          className={cn(
            "relative w-full overflow-hidden",
            vertical && "min-w-0 flex-1"
          )}
        >
          {effect === "fade" ? (
            <div className="relative w-full">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={cn(
                    "w-full transition-opacity duration-500",
                    index === current
                      ? "relative z-[1] opacity-100"
                      : "pointer-events-none absolute inset-0 z-0 opacity-0"
                  )}
                  aria-hidden={index !== current}
                >
                  {slide}
                </div>
              ))}
            </div>
          ) : vertical ? (
            <div className="relative h-full min-h-[160px] w-full overflow-hidden">
              <div
                className="h-full transition-transform duration-500 ease-out"
                style={{
                  transform: `translate3d(0, -${current * 100}%, 0)`,
                }}
              >
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className="h-full w-full"
                    aria-hidden={index !== current}
                  >
                    {slide}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              className="flex w-full transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(-${current * 100}%, 0, 0)`,
              }}
            >
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className="w-full shrink-0 grow-0 basis-full"
                  aria-hidden={index !== current}
                >
                  {slide}
                </div>
              ))}
            </div>
          )}
        </div>

        {showDots ? (
          <ul
            className={cn(
              "absolute z-[1] m-0 flex list-none justify-center p-0",
              dotPosition === "bottom" &&
                "inset-x-0 bottom-3 flex-row items-center",
              dotPosition === "top" &&
                "inset-x-0 top-3 flex-row items-center",
              dotPosition === "left" &&
                "inset-y-0 left-3 w-4 flex-col items-center justify-center",
              dotPosition === "right" &&
                "inset-y-0 right-3 w-4 flex-col items-center justify-center",
              dotsClassName
            )}
            role="tablist"
            aria-label="Carousel pagination"
          >
            {slides.map((_, index) => {
              const active = index === current
              return (
                <li key={index} className="leading-none" role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-label={`Slide ${index + 1}`}
                    aria-selected={active}
                    className={cn(
                      carouselDotVariants({
                        state: active ? "active" : "inactive",
                        vertical,
                      })
                    )}
                    onClick={() => goTo(index)}
                  />
                </li>
              )
            })}
          </ul>
        ) : null}
      </div>
    )
  }
)
Carousel.displayName = "Carousel"

export { Carousel, carouselDotVariants }

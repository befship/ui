import * as React from "react"
import { createPortal } from "react-dom"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Drawer — Ant Design Open Source kit (Figma page Drawer).
 * COMPONENT_SET Drawer Placement Right/Left | Top/Bottom.
 * Portal + fixed overlay (no @radix-ui/react-dialog).
 *
 * Visual: header white pad 24/16 h-64; Close 16; body/footer pad 24;
 * side width 378; top/bottom height 378.
 */

export type DrawerPlacement = "right" | "left" | "top" | "bottom"

const drawerPanelVariants = cva(
  [
    "pointer-events-auto flex flex-col bg-white text-foreground outline-none",
    "transition-transform duration-300 ease-out",
  ].join(" "),
  {
    variants: {
      placement: {
        right: "ml-auto h-full",
        left: "mr-auto h-full",
        top: "mt-0 w-full",
        bottom: "mb-0 mt-auto w-full",
      },
    },
    defaultVariants: { placement: "right" },
  }
)

export interface DrawerProps
  extends VariantProps<typeof drawerPanelVariants> {
  open?: boolean
  /** Ant Design alias */
  visible?: boolean
  title?: React.ReactNode
  children?: React.ReactNode
  placement?: DrawerPlacement
  width?: number | string
  height?: number | string
  onClose?: (e?: React.MouseEvent | React.KeyboardEvent) => void
  afterOpenChange?: (open: boolean) => void
  closable?: boolean
  extra?: React.ReactNode
  footer?: React.ReactNode
  mask?: boolean
  maskClosable?: boolean
  destroyOnClose?: boolean
  keyboard?: boolean
  getContainer?: HTMLElement | (() => HTMLElement | null) | false
  zIndex?: number
  className?: string
  bodyClassName?: string
  headerClassName?: string
  footerClassName?: string
  maskClassName?: string
}

function resolveContainer(
  getContainer?: DrawerProps["getContainer"]
): HTMLElement | null {
  if (getContainer === false) return null
  if (typeof getContainer === "function") return getContainer()
  if (getContainer) return getContainer
  if (typeof document === "undefined") return null
  return document.body
}

function useBodyScrollLock(locked: boolean) {
  React.useEffect(() => {
    if (!locked || typeof document === "undefined") return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [locked])
}

function useFocusTrap(
  active: boolean,
  containerRef: React.RefObject<HTMLElement | null>
) {
  React.useEffect(() => {
    if (!active || !containerRef.current) return
    const root = containerRef.current
    const focusable = () =>
      Array.from(
        root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null)

    const previouslyFocused = document.activeElement as HTMLElement | null
    const nodes = focusable()
    ;(nodes[0] ?? root).focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return
      const list = focusable()
      if (list.length === 0) {
        e.preventDefault()
        root.focus()
        return
      }
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === root) {
          e.preventDefault()
          last.focus()
        }
      } else if (document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    root.addEventListener("keydown", onKeyDown)
    return () => {
      root.removeEventListener("keydown", onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [active, containerRef])
}

const closedTransform: Record<DrawerPlacement, string> = {
  right: "translate-x-full",
  left: "-translate-x-full",
  top: "-translate-y-full",
  bottom: "translate-y-full",
}

const Drawer = ({
  open: openProp,
  visible,
  title,
  children,
  placement = "right",
  width = 378,
  height = 378,
  onClose,
  afterOpenChange,
  closable = true,
  extra,
  footer,
  mask = true,
  maskClosable = true,
  destroyOnClose = false,
  keyboard = true,
  getContainer,
  zIndex = 50,
  className,
  bodyClassName,
  headerClassName,
  footerClassName,
  maskClassName,
}: DrawerProps) => {
  const open = openProp ?? visible ?? false
  const [rendered, setRendered] = React.useState(open)
  const [entered, setEntered] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (open) {
      setRendered(true)
      const id = requestAnimationFrame(() => setEntered(true))
      return () => cancelAnimationFrame(id)
    }
    setEntered(false)
    const t = window.setTimeout(() => {
      if (destroyOnClose) setRendered(false)
      afterOpenChange?.(false)
    }, 300)
    return () => window.clearTimeout(t)
  }, [open, destroyOnClose, afterOpenChange])

  React.useEffect(() => {
    if (open && entered) afterOpenChange?.(true)
  }, [open, entered, afterOpenChange])

  useBodyScrollLock(open && mask)
  useFocusTrap(open, panelRef)

  React.useEffect(() => {
    if (!open || !keyboard) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation()
        onClose?.(e as unknown as React.KeyboardEvent)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, keyboard, onClose])

  if (typeof document === "undefined") return null
  if (!rendered && !open) return null

  const container =
    getContainer === false ? null : resolveContainer(getContainer)
  const useAbsolute =
    getContainer === false ||
    (container != null &&
      typeof document !== "undefined" &&
      container !== document.body)

  const isSide = placement === "left" || placement === "right"
  const sizeStyle: React.CSSProperties = isSide
    ? {
        width: typeof width === "number" ? `${width}px` : width,
        maxWidth: "100%",
      }
    : {
        height: typeof height === "number" ? `${height}px` : height,
        maxHeight: "100%",
      }

  const node = (
    <div
      className={cn(
        "inset-0 flex",
        useAbsolute ? "absolute" : "fixed",
        placement === "left" || placement === "right"
          ? "flex-row"
          : "flex-col",
        // Kept mounted after close (no destroyOnClose) — the transparent
        // mask must not keep swallowing clicks on the page underneath.
        !open && "pointer-events-none"
      )}
      style={{ zIndex }}
      aria-hidden={!open}
    >
      {mask ? (
        <div
          className={cn(
            "absolute inset-0 bg-black/45 transition-opacity duration-300",
            entered && open ? "opacity-100" : "opacity-0",
            maskClassName
          )}
          onClick={maskClosable ? () => onClose?.() : undefined}
        />
      ) : null}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? "ui-drawer-title" : undefined}
        tabIndex={-1}
        className={cn(
          drawerPanelVariants({ placement }),
          entered && open ? "translate-x-0 translate-y-0" : closedTransform[placement],
          !open && "pointer-events-none",
          className
        )}
        style={sizeStyle}
        onClick={(e) => e.stopPropagation()}
      >
        {(title != null && title !== false) || closable || extra != null ? (
          <div
            className={cn(
              "flex h-16 shrink-0 items-center gap-3 border-b border-border px-6 py-4",
              headerClassName
            )}
          >
            {closable ? (
              <button
                type="button"
                aria-label="Close"
                className="inline-flex size-4 shrink-0 items-center justify-center text-black/45 hover:text-black/75"
                onClick={(e) => onClose?.(e)}
              >
                <Icon name="close" size="sm" aria-hidden />
              </button>
            ) : null}
            {title != null && title !== false ? (
              <div
                id="ui-drawer-title"
                className="min-w-0 flex-1 truncate text-[16px] font-medium leading-6 text-black/[0.88]"
              >
                {title}
              </div>
            ) : (
              <div className="flex-1" />
            )}
            {extra ? (
              <div className="flex shrink-0 items-center gap-2">{extra}</div>
            ) : null}
          </div>
        ) : null}
        <div
          className={cn(
            "min-h-0 flex-1 overflow-auto px-6 py-6 text-[14px] leading-[22px] text-black/[0.88]",
            bodyClassName
          )}
        >
          {(!destroyOnClose || open || rendered) && children}
        </div>
        {footer != null ? (
          <div
            className={cn(
              "flex h-16 shrink-0 items-center border-t border-border px-6 py-4",
              footerClassName
            )}
          >
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )

  if (getContainer === false) return node
  if (!container) return null
  return createPortal(node, container)
}
Drawer.displayName = "Drawer"

export { Drawer, drawerPanelVariants }

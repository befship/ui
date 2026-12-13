import * as React from "react"
import { createPortal } from "react-dom"
import { createRoot, type Root } from "react-dom/client"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "./button"
import { Icon } from "./icon"

/**
 * Modal — Ant Design Open Source kit (Figma page Modal).
 * No COMPONENT_SET in export; drafted from Usage + Ant Design 5 Modal tokens.
 * Implemented with React portal + fixed overlay (no @radix-ui/react-dialog).
 *
 * Visual (Ant Design 5, non-wireframe):
 * mask rgba(0,0,0,0.45); content white · radius 8 (borderRadiusLG) · pad 20/24;
 * title 16 / 600 / rgba(0,0,0,0.88); header mb 8; body pad 0; footer mt 12 right-aligned;
 * close absolute 32² top/end 12.
 */

const modalContentVariants = cva(
  [
    "relative flex w-full flex-col bg-white text-foreground",
    "rounded-[8px] px-6 py-5",
    "shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]",
    "outline-none",
  ].join(" "),
  {
    variants: {
      centered: {
        true: "",
        false: "",
      },
    },
    defaultVariants: { centered: false },
  }
)

/** Ant Design `ClosableType` — boolean or close-button config */
export type ModalClosable =
  | boolean
  | {
      "aria-label"?: string
      closeIcon?: React.ReactNode
      disabled?: boolean
      onClose?: () => void
    }

function resolveClosable(closable: ModalClosable | undefined): {
  show: boolean
  ariaLabel: string
  closeIcon?: React.ReactNode
  disabled: boolean
  onClose?: () => void
} {
  if (closable === false) {
    return { show: false, ariaLabel: "Close", disabled: false }
  }
  if (closable === true || closable == null) {
    return { show: true, ariaLabel: "Close", disabled: false }
  }
  return {
    show: true,
    ariaLabel: closable["aria-label"] ?? "Close",
    closeIcon: closable.closeIcon,
    disabled: closable.disabled ?? false,
    onClose: closable.onClose,
  }
}

type OkType = NonNullable<ButtonProps["variant"]> | "default"

function mapOkType(okType?: OkType): ButtonProps["variant"] {
  if (!okType || okType === "default") return "primary"
  return okType
}

export interface ModalProps
  extends VariantProps<typeof modalContentVariants> {
  open?: boolean
  /** Ant Design alias for `open` */
  visible?: boolean
  title?: React.ReactNode
  children?: React.ReactNode
  onOk?: (e?: React.MouseEvent | React.KeyboardEvent) => void | Promise<void>
  onCancel?: (e?: React.MouseEvent | React.KeyboardEvent) => void
  afterClose?: () => void
  confirmLoading?: boolean
  /** `null` hides footer; custom node replaces default buttons */
  footer?: React.ReactNode | null
  width?: number | string
  centered?: boolean
  destroyOnClose?: boolean
  maskClosable?: boolean
  keyboard?: boolean
  /** Show close (x); pass object for aria-label / closeIcon / disabled */
  closable?: ModalClosable
  /** Custom close icon; `null` / `false` hides the close button */
  closeIcon?: React.ReactNode
  okText?: React.ReactNode
  cancelText?: React.ReactNode
  okType?: OkType
  okButtonProps?: ButtonProps
  cancelButtonProps?: ButtonProps
  className?: string
  maskClassName?: string
  zIndex?: number
  /** When false, hide cancel button (info-style dialogs) */
  cancelButtonVisible?: boolean
  /** Confirm-style icon in body (static methods) */
  icon?: React.ReactNode
  getContainer?: HTMLElement | (() => HTMLElement | null) | false
}

function resolveContainer(
  getContainer?: ModalProps["getContainer"]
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
        if (
          document.activeElement === first ||
          document.activeElement === root
        ) {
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

interface ModalPanelProps extends ModalProps {
  onRequestClose: (e?: React.MouseEvent | React.KeyboardEvent) => void
}

const ModalPanel = React.forwardRef<HTMLDivElement, ModalPanelProps>(
  (
    {
      title,
      children,
      onOk,
      onRequestClose,
      confirmLoading = false,
      footer,
      width = 520,
      centered = false,
      closable = true,
      closeIcon,
      okText = "OK",
      cancelText = "Cancel",
      okType = "primary",
      okButtonProps,
      cancelButtonProps,
      className,
      cancelButtonVisible = true,
      icon,
    },
    ref
  ) => {
    const [internalLoading, setInternalLoading] = React.useState(false)
    const loading = confirmLoading || internalLoading
    const closeCfg = resolveClosable(closable)
    const resolvedCloseIcon =
      closeIcon !== undefined ? closeIcon : closeCfg.closeIcon
    const showClose =
      closeCfg.show && resolvedCloseIcon !== null && resolvedCloseIcon !== false

    const handleOk = async (e: React.MouseEvent) => {
      if (!onOk) {
        onRequestClose(e)
        return
      }
      try {
        const result = onOk(e)
        if (
          result != null &&
          typeof (result as Promise<void>).then === "function"
        ) {
          setInternalLoading(true)
          await result
          setInternalLoading(false)
          onRequestClose(e)
        }
      } catch {
        setInternalLoading(false)
      }
    }

    const handleClose = (e: React.MouseEvent | React.KeyboardEvent) => {
      if (closeCfg.disabled) return
      closeCfg.onClose?.()
      onRequestClose(e)
    }

    const widthStyle =
      typeof width === "number" ? `${width}px` : (width ?? "520px")

    const defaultButtons = (
      <>
        {cancelButtonVisible ? (
          <Button
            variant="secondary"
            onClick={onRequestClose}
            {...cancelButtonProps}
          >
            {cancelText}
          </Button>
        ) : null}
        <Button
          variant={mapOkType(okType)}
          loading={loading}
          onClick={handleOk}
          {...okButtonProps}
        >
          {okText}
        </Button>
      </>
    )

    const footerNode =
      footer === null ? null : footer !== undefined ? (
        <div className="mt-3">{footer}</div>
      ) : (
        <div className="mt-3 flex items-center justify-end gap-2">
          {defaultButtons}
        </div>
      )

    return (
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? "ui-modal-title" : undefined}
        tabIndex={-1}
        className={cn(modalContentVariants({ centered }), className)}
        style={{ width: widthStyle, maxWidth: "calc(100vw - 32px)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {showClose ? (
          <button
            type="button"
            aria-label={closeCfg.ariaLabel}
            disabled={closeCfg.disabled}
            className={cn(
              "absolute end-3 top-3 inline-flex size-8 items-center justify-center rounded-[4px]",
              "text-black/45 transition-colors hover:bg-black/[0.06] hover:text-black/88",
              "disabled:pointer-events-none disabled:opacity-40"
            )}
            onClick={handleClose}
          >
            {resolvedCloseIcon ?? (
              <Icon name="close" size="sm" aria-hidden />
            )}
          </button>
        ) : null}
        {title != null && title !== false ? (
          <div className={cn("mb-2 min-w-0", showClose && "pr-8")}>
            <div
              id="ui-modal-title"
              className="text-[16px] font-semibold leading-6 text-black/[0.88]"
            >
              {title}
            </div>
          </div>
        ) : null}
        <div className="text-[14px] leading-[22px] text-black/[0.88] [&_p]:mb-2 [&_p]:mt-0 [&_p:last-child]:mb-0">
          {icon ? (
            <div className="flex gap-4">
              <span className="mt-0.5 shrink-0 text-[22px] leading-none">
                {icon}
              </span>
              <div className="min-w-0 flex-1">{children}</div>
            </div>
          ) : (
            children
          )}
        </div>
        {footerNode}
      </div>
    )
  }
)
ModalPanel.displayName = "ModalPanel"

const ModalRoot = ({
  open: openProp,
  visible,
  onCancel,
  afterClose,
  destroyOnClose = false,
  maskClosable = true,
  keyboard = true,
  centered = false,
  maskClassName,
  zIndex = 50,
  getContainer,
  className,
  children,
  ...rest
}: ModalProps) => {
  const open = openProp ?? visible ?? false
  const wasOpen = React.useRef(open)
  const [mounted, setMounted] = React.useState(open)
  const panelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (open) {
      setMounted(true)
    } else if (destroyOnClose) {
      setMounted(false)
    }
  }, [open, destroyOnClose])

  React.useEffect(() => {
    if (wasOpen.current && !open) {
      afterClose?.()
    }
    wasOpen.current = open
  }, [open, afterClose])

  const handleClose = React.useCallback(
    (e?: React.MouseEvent | React.KeyboardEvent) => {
      onCancel?.(e)
    },
    [onCancel]
  )

  useBodyScrollLock(open)
  useFocusTrap(open, panelRef)

  React.useEffect(() => {
    if (!open || !keyboard) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation()
        handleClose(e as unknown as React.KeyboardEvent)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, keyboard, handleClose])

  if (typeof document === "undefined") return null

  const shouldRender = open || (mounted && !destroyOnClose)
  if (!shouldRender) return null

  const node = (
    <div
      className={cn(!open && "pointer-events-none invisible")}
      style={{ zIndex }}
      aria-hidden={!open}
    >
      {/* Mask must be fixed (not absolute inside the scroll wrap) so it always covers the viewport */}
      <div
        className={cn("fixed inset-0 bg-black/45", maskClassName)}
        style={{ zIndex }}
        onClick={maskClosable ? handleClose : undefined}
      />
      <div
        className={cn(
          "fixed inset-0",
          centered ? "flex items-center justify-center" : "overflow-auto"
        )}
        style={{ zIndex }}
      >
        <div
          className={cn(
            "relative",
            centered ? "mx-4" : "mx-auto my-[100px] flex justify-center px-4"
          )}
        >
          <ModalPanel
            ref={panelRef}
            centered={centered}
            className={className}
            onRequestClose={handleClose}
            {...rest}
          >
            {children}
          </ModalPanel>
        </div>
      </div>
    </div>
  )

  if (getContainer === false) return node
  const container = resolveContainer(getContainer)
  if (!container) return null
  return createPortal(node, container)
}
ModalRoot.displayName = "Modal"

/* ── Imperative confirm API ───────────────────────────────────────── */

export type ModalFuncProps = Omit<
  ModalProps,
  "open" | "visible" | "children"
> & {
  content?: React.ReactNode
  type?: "confirm" | "info" | "success" | "error" | "warning"
}

type DestroyFn = () => void

const openInstances = new Set<DestroyFn>()

function typeIcon(type?: ModalFuncProps["type"]) {
  switch (type) {
    case "info":
      return (
        <Icon
          name="info-circle"
          theme="filled"
          className="text-primary"
          aria-hidden
        />
      )
    case "success":
      return (
        <Icon
          name="check-circle"
          theme="filled"
          className="text-[#52c41a]"
          aria-hidden
        />
      )
    case "error":
      return (
        <Icon
          name="close-circle"
          theme="filled"
          className="text-destructive"
          aria-hidden
        />
      )
    case "warning":
    case "confirm":
      return (
        <Icon
          name="exclamation-circle"
          theme="filled"
          className="text-[#faad14]"
          aria-hidden
        />
      )
    default:
      return null
  }
}

function openModalFunc(config: ModalFuncProps): {
  destroy: DestroyFn
  update: (next: ModalFuncProps) => void
} {
  const host = document.createElement("div")
  document.body.appendChild(host)
  const root: Root = createRoot(host)
  let current: ModalFuncProps = { ...config }
  let closed = false

  const destroy: DestroyFn = () => {
    if (closed) return
    closed = true
    openInstances.delete(destroy)
    root.unmount()
    host.parentNode?.removeChild(host)
    current.afterClose?.()
  }
  openInstances.add(destroy)

  const render = (props: ModalFuncProps) => {
    const type = props.type ?? "confirm"
    const isInfoStyle = type !== "confirm"
    root.render(
      <ModalRoot
        open
        centered
        title={props.title}
        icon={props.icon ?? typeIcon(type)}
        cancelButtonVisible={
          !isInfoStyle && props.cancelButtonVisible !== false
        }
        okText={props.okText ?? "OK"}
        cancelText={props.cancelText ?? "Cancel"}
        okType={props.okType ?? "primary"}
        okButtonProps={props.okButtonProps}
        cancelButtonProps={props.cancelButtonProps}
        width={props.width ?? 416}
        closable={props.closable ?? false}
        maskClosable={props.maskClosable ?? false}
        keyboard={props.keyboard ?? true}
        footer={props.footer}
        confirmLoading={props.confirmLoading}
        className={props.className}
        zIndex={props.zIndex}
        onOk={async (e) => {
          const result = props.onOk?.(e)
          if (
            result != null &&
            typeof (result as Promise<void>).then === "function"
          ) {
            await result
          }
          destroy()
        }}
        onCancel={(e) => {
          props.onCancel?.(e)
          destroy()
        }}
      >
        {props.content}
      </ModalRoot>
    )
  }

  render(current)

  return {
    destroy,
    update: (next) => {
      current = { ...current, ...next }
      render(current)
    },
  }
}

function destroyAll() {
  Array.from(openInstances).forEach((d) => d())
}

type ModalComponent = typeof ModalRoot & {
  confirm: (props: ModalFuncProps) => ReturnType<typeof openModalFunc>
  info: (props: ModalFuncProps) => ReturnType<typeof openModalFunc>
  success: (props: ModalFuncProps) => ReturnType<typeof openModalFunc>
  error: (props: ModalFuncProps) => ReturnType<typeof openModalFunc>
  warning: (props: ModalFuncProps) => ReturnType<typeof openModalFunc>
  destroyAll: () => void
}

const Modal = ModalRoot as ModalComponent
Modal.confirm = (props) => openModalFunc({ ...props, type: "confirm" })
Modal.info = (props) => openModalFunc({ ...props, type: "info" })
Modal.success = (props) => openModalFunc({ ...props, type: "success" })
Modal.error = (props) => openModalFunc({ ...props, type: "error" })
Modal.warning = (props) => openModalFunc({ ...props, type: "warning" })
Modal.destroyAll = destroyAll

export { Modal, modalContentVariants }

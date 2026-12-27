import * as React from "react"
import { createPortal } from "react-dom"
import { createRoot, type Root } from "react-dom/client"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Notification — Ant Design Open Source kit (Figma page Notification).
 * API shape: Ant Design notification (static + useNotification). Visual from
 * COMPONENT_SET Notification Icon.
 *
 * Figma axes → props:
 *   Icon true|false → icon / type presets
 */

export type NotificationType = "success" | "info" | "warning" | "error"

export type NotificationPlacement =
  | "topLeft"
  | "topRight"
  | "bottomLeft"
  | "bottomRight"

const TYPE_ICON: Record<NotificationType, { name: string; color: string }> = {
  success: { name: "check-circle", color: "#52c41a" },
  info: { name: "info-circle", color: "#1677ff" },
  warning: { name: "exclamation-circle", color: "#faad14" },
  error: { name: "close-circle", color: "#ff4d4f" },
}

const notificationCardVariants = cva(
  [
    "pointer-events-auto relative box-border flex w-[384px] max-w-[calc(100vw-32px)] gap-3",
    "rounded-[8px] bg-white px-6 py-4",
    "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
  ].join(" ")
)

const placementClass: Record<NotificationPlacement, string> = {
  topLeft: "left-0 top-0 items-start",
  topRight: "right-0 top-0 items-end",
  bottomLeft: "bottom-0 left-0 items-start",
  bottomRight: "bottom-0 right-0 items-end",
}

export interface NotificationArgsProps {
  message?: React.ReactNode
  description?: React.ReactNode
  type?: NotificationType
  /** Seconds; default 4.5. `0` = never auto-close */
  duration?: number
  icon?: React.ReactNode
  /** Custom footer / action button */
  btn?: React.ReactNode
  key?: React.Key
  onClose?: () => void
  onClick?: () => void
  placement?: NotificationPlacement
  className?: string
  style?: React.CSSProperties
  closeIcon?: React.ReactNode
}

interface InternalNotice extends NotificationArgsProps {
  key: React.Key
  placement: NotificationPlacement
}

export interface NotificationInstance {
  open: (config: NotificationArgsProps) => void
  success: (config: NotificationArgsProps) => void
  info: (config: NotificationArgsProps) => void
  warning: (config: NotificationArgsProps) => void
  error: (config: NotificationArgsProps) => void
  destroy: (key?: React.Key) => void
}

export interface NotificationConfigOptions {
  placement?: NotificationPlacement
  duration?: number
  top?: number
  bottom?: number
  maxCount?: number
  getContainer?: () => HTMLElement
}

let globalConfig: NotificationConfigOptions = {
  placement: "topRight",
  duration: 4.5,
  top: 24,
  bottom: 24,
  maxCount: undefined,
}

function NoticeIcon({
  type,
  icon,
}: {
  type?: NotificationType
  icon?: React.ReactNode
}) {
  if (icon === null) return null
  if (icon != null) {
    return (
      <span className="inline-flex size-6 shrink-0 items-center justify-center [&_svg]:size-6">
        {icon}
      </span>
    )
  }
  if (!type) return null
  const meta = TYPE_ICON[type]
  return (
    <Icon
      name={meta.name}
      theme="filled"
      className="size-6 shrink-0"
      style={{ color: meta.color }}
      aria-hidden
    />
  )
}

function NoticeCard({
  notice,
  onClose,
}: {
  notice: InternalNotice
  onClose: () => void
}) {
  const showIcon = notice.icon !== null && (notice.icon != null || notice.type != null)

  return (
    <div
      className={cn(notificationCardVariants(), notice.className)}
      style={notice.style}
      role="alert"
      onClick={notice.onClick}
    >
      {showIcon ? <NoticeIcon type={notice.type} icon={notice.icon} /> : null}
      <div className="min-w-0 flex-1 pr-5">
        {notice.message != null ? (
          <div className="mb-1 text-[16px] leading-6 font-medium text-black/[0.88]">
            {notice.message}
          </div>
        ) : null}
        {notice.description != null ? (
          <div className="text-[14px] leading-[22px] text-black/[0.88]">
            {notice.description}
          </div>
        ) : null}
        {notice.btn != null ? (
          <div className="mt-2 flex justify-end">{notice.btn}</div>
        ) : null}
      </div>
      <button
        type="button"
        aria-label="Close"
        className={cn(
          "absolute top-4 right-6 inline-flex size-3.5 cursor-pointer items-center justify-center",
          "border-0 bg-transparent p-0 text-black/45 hover:text-black/75"
        )}
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
      >
        {notice.closeIcon ?? <Icon name="close" className="size-3.5" aria-hidden />}
      </button>
    </div>
  )
}

function NotificationStacks({
  notices,
  onRemove,
  top,
  bottom,
}: {
  notices: InternalNotice[]
  onRemove: (key: React.Key) => void
  top: number
  bottom: number
}) {
  const byPlacement = React.useMemo(() => {
    const map: Record<NotificationPlacement, InternalNotice[]> = {
      topLeft: [],
      topRight: [],
      bottomLeft: [],
      bottomRight: [],
    }
    for (const n of notices) {
      map[n.placement].push(n)
    }
    return map
  }, [notices])

  const container = globalConfig.getContainer?.() ?? document.body

  return createPortal(
    <>
      {(Object.keys(byPlacement) as NotificationPlacement[]).map((placement) => {
        const list = byPlacement[placement]
        if (!list.length) return null
        const isBottom = placement.startsWith("bottom")
        return (
          <div
            key={placement}
            className={cn(
              "pointer-events-none fixed z-[1010] flex max-h-screen flex-col gap-4 overflow-auto p-6",
              placementClass[placement]
            )}
            style={isBottom ? { bottom } : { top }}
          >
            {list.map((n) => (
              <NoticeCard
                key={n.key}
                notice={n}
                onClose={() => onRemove(n.key)}
              />
            ))}
          </div>
        )
      })}
    </>,
    container
  )
}

type HolderRef = {
  open: (config: NotificationArgsProps) => void
  destroy: (key?: React.Key) => void
}

const NotificationHolder = React.forwardRef<
  HolderRef,
  { maxCount?: number; top?: number; bottom?: number }
>(({ maxCount, top = 24, bottom = 24 }, ref) => {
  const [notices, setNotices] = React.useState<InternalNotice[]>([])
  const timers = React.useRef(new Map<React.Key, ReturnType<typeof setTimeout>>())
  const onCloseMap = React.useRef(new Map<React.Key, (() => void) | undefined>())

  const remove = React.useCallback((key: React.Key) => {
    const t = timers.current.get(key)
    if (t) {
      clearTimeout(t)
      timers.current.delete(key)
    }
    setNotices((prev) => prev.filter((n) => n.key !== key))
    const onClose = onCloseMap.current.get(key)
    onCloseMap.current.delete(key)
    onClose?.()
  }, [])

  const open = React.useCallback(
    (config: NotificationArgsProps) => {
      const key = config.key ?? `nty_${Date.now()}_${Math.random()}`
      const placement =
        config.placement ?? globalConfig.placement ?? "topRight"
      onCloseMap.current.set(key, config.onClose)

      const existing = timers.current.get(key)
      if (existing) clearTimeout(existing)

      setNotices((prev) => {
        const next = [
          ...prev.filter((n) => n.key !== key),
          { ...config, key, placement },
        ]
        if (maxCount != null && next.length > maxCount) {
          const dropped = next.slice(0, next.length - maxCount)
          for (const d of dropped) {
            const t = timers.current.get(d.key)
            if (t) clearTimeout(t)
            timers.current.delete(d.key)
            onCloseMap.current.delete(d.key)
          }
          return next.slice(next.length - maxCount)
        }
        return next
      })

      const duration =
        config.duration === undefined ? globalConfig.duration ?? 4.5 : config.duration
      if (duration && duration > 0) {
        timers.current.set(
          key,
          setTimeout(() => remove(key), duration * 1000)
        )
      }
    },
    [maxCount, remove]
  )

  const destroy = React.useCallback(
    (key?: React.Key) => {
      if (key == null) {
        timers.current.forEach(clearTimeout)
        timers.current.clear()
        onCloseMap.current.clear()
        setNotices([])
        return
      }
      remove(key)
    },
    [remove]
  )

  React.useImperativeHandle(ref, () => ({ open, destroy }), [open, destroy])

  return (
    <NotificationStacks
      notices={notices}
      onRemove={remove}
      top={top}
      bottom={bottom}
    />
  )
})
NotificationHolder.displayName = "NotificationHolder"

function useNotification(
  config?: NotificationConfigOptions
): [NotificationInstance, React.ReactElement] {
  const ref = React.useRef<HolderRef>(null)
  const maxCount = config?.maxCount ?? globalConfig.maxCount
  const top = config?.top ?? globalConfig.top ?? 24
  const bottom = config?.bottom ?? globalConfig.bottom ?? 24

  const api = React.useMemo<NotificationInstance>(() => {
    const open = (cfg: NotificationArgsProps) => ref.current?.open(cfg)
    const typed =
      (type: NotificationType) => (cfg: NotificationArgsProps) =>
        open({ ...cfg, type })
    return {
      open: (cfg) => open(cfg),
      success: typed("success"),
      info: typed("info"),
      warning: typed("warning"),
      error: typed("error"),
      destroy: (key?: React.Key) => ref.current?.destroy(key),
    }
  }, [])

  const holder = (
    <NotificationHolder ref={ref} maxCount={maxCount} top={top} bottom={bottom} />
  )
  return [api, holder]
}

/* ——— Global singleton ——— */

let globalRoot: Root | null = null
let globalHolderRef: HolderRef | null = null
let globalWrapper: HTMLDivElement | null = null

function ensureGlobalHolder() {
  if (typeof document === "undefined") return
  if (globalHolderRef) return

  globalWrapper = document.createElement("div")
  globalWrapper.setAttribute("data-ui-notification-root", "")
  document.body.appendChild(globalWrapper)
  globalRoot = createRoot(globalWrapper)

  const Bridge = () => {
    const ref = React.useRef<HolderRef>(null)
    React.useEffect(() => {
      globalHolderRef = ref.current
      return () => {
        globalHolderRef = null
      }
    })
    return (
      <NotificationHolder
        ref={ref}
        maxCount={globalConfig.maxCount}
        top={globalConfig.top}
        bottom={globalConfig.bottom}
      />
    )
  }
  globalRoot.render(<Bridge />)
}

function waitForHolder(): Promise<HolderRef> {
  return new Promise((resolve) => {
    const tryGet = () => {
      ensureGlobalHolder()
      if (globalHolderRef) {
        resolve(globalHolderRef)
        return
      }
      requestAnimationFrame(tryGet)
    }
    tryGet()
  })
}

function openGlobal(config: NotificationArgsProps) {
  void waitForHolder().then((holder) => holder.open(config))
}

function typedGlobal(type: NotificationType) {
  return (config: NotificationArgsProps) => openGlobal({ ...config, type })
}

function destroyGlobal(key?: React.Key) {
  globalHolderRef?.destroy(key)
}

function configGlobal(options: NotificationConfigOptions) {
  globalConfig = { ...globalConfig, ...options }
  if (globalRoot && globalWrapper) {
    globalHolderRef = null
    const Bridge = () => {
      const ref = React.useRef<HolderRef>(null)
      React.useEffect(() => {
        globalHolderRef = ref.current
      })
      return (
        <NotificationHolder
          ref={ref}
          maxCount={globalConfig.maxCount}
          top={globalConfig.top}
          bottom={globalConfig.bottom}
        />
      )
    }
    globalRoot.render(<Bridge />)
  }
}

const notification = {
  open: openGlobal,
  success: typedGlobal("success"),
  info: typedGlobal("info"),
  warning: typedGlobal("warning"),
  error: typedGlobal("error"),
  destroy: destroyGlobal,
  config: configGlobal,
  useNotification,
} as NotificationInstance & {
  config: typeof configGlobal
  useNotification: typeof useNotification
}

export {
  notification,
  useNotification,
  notificationCardVariants,
  NotificationHolder,
}

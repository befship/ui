import * as React from "react"
import { createPortal } from "react-dom"
import { createRoot, type Root } from "react-dom/client"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Message — Ant Design Open Source kit (Figma page Message).
 * API shape: Ant Design message (static + useMessage). Visual from
 * COMPONENT_SET Message Type.
 *
 * Figma axes → props:
 *   Type error|info|loading|success|warning → type
 */

export type MessageType =
  | "success"
  | "error"
  | "info"
  | "warning"
  | "loading"

const TYPE_ICON: Record<MessageType, { name: string; color: string; spin?: boolean }> = {
  success: { name: "check-circle", color: "#52c41a" },
  error: { name: "close-circle", color: "#ff4d4f" },
  info: { name: "info-circle", color: "#1677ff" },
  warning: { name: "exclamation-circle", color: "#faad14" },
  loading: { name: "loading", color: "#1677ff", spin: true },
}

const messageItemVariants = cva(
  [
    "pointer-events-auto inline-flex items-center gap-2",
    "rounded-[8px] bg-white px-3 py-[9px]",
    "text-[14px] leading-[22px] font-normal text-black/[0.88]",
    "shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]",
  ].join(" ")
)

export interface MessageArgsProps {
  type?: MessageType
  content?: React.ReactNode
  /** Seconds; default 3. `0` = no auto-close */
  duration?: number
  icon?: React.ReactNode
  key?: React.Key
  onClose?: () => void
  className?: string
  style?: React.CSSProperties
}

export type MessageArgs = React.ReactNode | MessageArgsProps

interface InternalMessage extends MessageArgsProps {
  key: React.Key
}

type OpenResult = {
  then: (
    resolve: (closed: boolean) => void | PromiseLike<void>
  ) => Promise<boolean>
}

function makeOpenResult(promise: Promise<boolean>): OpenResult {
  return {
    then(resolve) {
      return promise.then((v) => {
        resolve(v)
        return v
      })
    },
  }
}

export interface MessageInstance {
  open: (config: MessageArgsProps) => OpenResult
  success: (content: MessageArgs, duration?: number, onClose?: () => void) => OpenResult
  error: (content: MessageArgs, duration?: number, onClose?: () => void) => OpenResult
  info: (content: MessageArgs, duration?: number, onClose?: () => void) => OpenResult
  warning: (content: MessageArgs, duration?: number, onClose?: () => void) => OpenResult
  loading: (content: MessageArgs, duration?: number, onClose?: () => void) => OpenResult
  destroy: (key?: React.Key) => void
}

export interface MessageConfigOptions {
  top?: number
  duration?: number
  maxCount?: number
  getContainer?: () => HTMLElement
}

let globalConfig: MessageConfigOptions = {
  top: 8,
  duration: 3,
  maxCount: undefined,
}

function normalizeArgs(
  type: MessageType,
  content: MessageArgs,
  duration?: number,
  onClose?: () => void
): MessageArgsProps {
  if (content != null && typeof content === "object" && !React.isValidElement(content)) {
    return { type, ...(content as MessageArgsProps) }
  }
  return { type, content: content as React.ReactNode, duration, onClose }
}

function MessageIcon({ type, icon }: { type: MessageType; icon?: React.ReactNode }) {
  if (icon != null) return <>{icon}</>
  const meta = TYPE_ICON[type]
  return (
    <Icon
      name={meta.name}
      theme={type === "loading" ? "outlined" : "filled"}
      spin={!!meta.spin}
      className="size-4 shrink-0"
      style={{ color: meta.color }}
      aria-hidden
    />
  )
}

function MessageList({
  messages,
  top,
}: {
  messages: InternalMessage[]
  top: number
}) {
  return createPortal(
    <div
      className="pointer-events-none fixed inset-x-0 z-[1010] flex flex-col items-center gap-2"
      style={{ top }}
      role="region"
      aria-live="polite"
    >
      {messages.map((msg) => (
        <div
          key={msg.key}
          className={cn(messageItemVariants(), msg.className)}
          style={msg.style}
          role="alert"
        >
          <MessageIcon type={msg.type ?? "info"} icon={msg.icon} />
          <span>{msg.content}</span>
        </div>
      ))}
    </div>,
    (globalConfig.getContainer?.() ?? document.body)
  )
}

/* ——— Hook / context holder ——— */

type HolderRef = {
  open: (config: MessageArgsProps) => OpenResult
  destroy: (key?: React.Key) => void
}

const MessageHolder = React.forwardRef<HolderRef, { top?: number; maxCount?: number }>(
  ({ top = 8, maxCount }, ref) => {
    const [messages, setMessages] = React.useState<InternalMessage[]>([])
    const closeFns = React.useRef(new Map<React.Key, () => void>())
    const timers = React.useRef(new Map<React.Key, ReturnType<typeof setTimeout>>())
    const onCloseMap = React.useRef(new Map<React.Key, (() => void) | undefined>())

    const remove = React.useCallback((key: React.Key) => {
      const t = timers.current.get(key)
      if (t) {
        clearTimeout(t)
        timers.current.delete(key)
      }
      setMessages((prev) => prev.filter((m) => m.key !== key))
      const fn = closeFns.current.get(key)
      closeFns.current.delete(key)
      fn?.()
      const onClose = onCloseMap.current.get(key)
      onCloseMap.current.delete(key)
      onClose?.()
    }, [])

    const open = React.useCallback(
      (config: MessageArgsProps): OpenResult => {
        const key = config.key ?? `msg_${Date.now()}_${Math.random()}`
        let resolveClose: ((v: boolean) => void) | undefined
        const promise = new Promise<boolean>((resolve) => {
          resolveClose = resolve
        })
        closeFns.current.set(key, () => resolveClose?.(true))
        onCloseMap.current.set(key, config.onClose)

        const existing = timers.current.get(key)
        if (existing) clearTimeout(existing)

        setMessages((prev) => {
          const next = [...prev.filter((m) => m.key !== key), { ...config, key }]
          if (maxCount != null && next.length > maxCount) {
            const dropped = next.slice(0, next.length - maxCount)
            for (const d of dropped) {
              const t = timers.current.get(d.key)
              if (t) clearTimeout(t)
              timers.current.delete(d.key)
              closeFns.current.delete(d.key)
              onCloseMap.current.delete(d.key)
            }
            return next.slice(next.length - maxCount)
          }
          return next
        })

        const duration =
          config.duration === undefined ? globalConfig.duration ?? 3 : config.duration
        if (duration && duration > 0) {
          timers.current.set(
            key,
            setTimeout(() => remove(key), duration * 1000)
          )
        }

        return makeOpenResult(promise)
      },
      [maxCount, remove]
    )

    const destroy = React.useCallback((key?: React.Key) => {
      if (key == null) {
        timers.current.forEach(clearTimeout)
        timers.current.clear()
        setMessages([])
        closeFns.current.forEach((fn) => fn())
        closeFns.current.clear()
        onCloseMap.current.clear()
        return
      }
      remove(key)
    }, [remove])

    React.useImperativeHandle(ref, () => ({ open, destroy }), [open, destroy])

    return <MessageList messages={messages} top={top} />
  }
)
MessageHolder.displayName = "MessageHolder"

function useMessage(
  config?: MessageConfigOptions
): [MessageInstance, React.ReactElement] {
  const ref = React.useRef<HolderRef>(null)
  const top = config?.top ?? globalConfig.top ?? 8
  const maxCount = config?.maxCount ?? globalConfig.maxCount

  const api = React.useMemo<MessageInstance>(() => {
    const open = (cfg: MessageArgsProps) =>
      ref.current?.open(cfg) ?? makeOpenResult(Promise.resolve(true))

    const typed =
      (type: MessageType) =>
      (content: MessageArgs, duration?: number, onClose?: () => void) =>
        open(normalizeArgs(type, content, duration, onClose))

    return {
      open,
      success: typed("success"),
      error: typed("error"),
      info: typed("info"),
      warning: typed("warning"),
      loading: typed("loading"),
      destroy: (key?: React.Key) => ref.current?.destroy(key),
    }
  }, [])

  const holder = <MessageHolder ref={ref} top={top} maxCount={maxCount} />
  return [api, holder]
}

/* ——— Global singleton (static message.*) ——— */

let globalRoot: Root | null = null
let globalHolderRef: HolderRef | null = null
let globalWrapper: HTMLDivElement | null = null

function ensureGlobalHolder() {
  if (typeof document === "undefined") return null
  if (globalHolderRef) return globalHolderRef

  globalWrapper = document.createElement("div")
  globalWrapper.setAttribute("data-ui-message-root", "")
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
      <MessageHolder
        ref={ref}
        top={globalConfig.top}
        maxCount={globalConfig.maxCount}
      />
    )
  }

  globalRoot.render(<Bridge />)
  return globalHolderRef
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

function openGlobal(config: MessageArgsProps): OpenResult {
  let resolveClose: ((v: boolean) => void) | undefined
  const promise = new Promise<boolean>((resolve) => {
    resolveClose = resolve
  })

  void waitForHolder().then((holder) => {
    const result = holder.open({
      ...config,
      onClose: () => {
        config.onClose?.()
        resolveClose?.(true)
      },
    })
    // If holder already resolved via its own then, keep both
    void result.then(() => resolveClose?.(true))
  })

  return makeOpenResult(promise)
}

function typedGlobal(type: MessageType) {
  return (content: MessageArgs, duration?: number, onClose?: () => void) =>
    openGlobal(normalizeArgs(type, content, duration, onClose))
}

function destroyGlobal(key?: React.Key) {
  globalHolderRef?.destroy(key)
}

function configGlobal(options: MessageConfigOptions) {
  globalConfig = { ...globalConfig, ...options }
  // Remount if already created so top/maxCount apply
  if (globalRoot && globalWrapper) {
    globalHolderRef = null
    const Bridge = () => {
      const ref = React.useRef<HolderRef>(null)
      React.useEffect(() => {
        globalHolderRef = ref.current
      })
      return (
        <MessageHolder
          ref={ref}
          top={globalConfig.top}
          maxCount={globalConfig.maxCount}
        />
      )
    }
    globalRoot.render(<Bridge />)
  }
}

const message = {
  open: openGlobal,
  success: typedGlobal("success"),
  error: typedGlobal("error"),
  info: typedGlobal("info"),
  warning: typedGlobal("warning"),
  loading: typedGlobal("loading"),
  destroy: destroyGlobal,
  config: configGlobal,
  useMessage,
} as MessageInstance & {
  config: typeof configGlobal
  useMessage: typeof useMessage
}

export { message, useMessage, messageItemVariants, MessageHolder }

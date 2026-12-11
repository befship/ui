import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Image — Ant Design Open Source kit (Figma page Image).
 * API shape: Ant Design Image (+ Image.PreviewGroup).
 * Visual from COMPONENT_SET Image (Ratio + Placeholder).
 *
 * Figma axes → props:
 *   Ratio → ratio (aspect-ratio) | custom → free size
 *   Placeholder → placeholder overlay while loading
 *   Usage Preview / Fault tolerant → preview / fallback
 */

export type ImageRatio =
  | "1.618:1"
  | "16:10"
  | "16:9"
  | "1:1"
  | "1:1.618"
  | "2:1"
  | "2:3"
  | "3:1"
  | "3:2"
  | "3:4"
  | "4:3"
  | "5:2"
  | "custom"

const RATIO_CSS: Record<Exclude<ImageRatio, "custom">, string> = {
  "1.618:1": "1.618 / 1",
  "16:10": "16 / 10",
  "16:9": "16 / 9",
  "1:1": "1 / 1",
  "1:1.618": "1 / 1.618",
  "2:1": "2 / 1",
  "2:3": "2 / 3",
  "3:1": "3 / 1",
  "3:2": "3 / 2",
  "3:4": "3 / 4",
  "4:3": "4 / 3",
  "5:2": "5 / 2",
}

const imageRootVariants = cva(
  "relative inline-block overflow-hidden align-middle",
  {
    variants: {
      placeholder: {
        true: "bg-[#fafafa]",
        false: "",
      },
    },
    defaultVariants: { placeholder: false },
  }
)

type PreviewConfig = {
  visible?: boolean
  onVisibleChange?: (visible: boolean, prevVisible: boolean) => void
  src?: string
  mask?: React.ReactNode | boolean
  maskClassName?: string
}

type PreviewGroupContextValue = {
  register: (id: string, src: string) => void
  unregister: (id: string) => void
  openAt: (id: string) => void
  items?: string[]
}

const PreviewGroupContext =
  React.createContext<PreviewGroupContextValue | null>(null)

function usePreviewOverlay(opts: {
  src?: string
  visible: boolean
  onClose: () => void
  items?: string[]
  index: number
  onIndexChange?: (i: number) => void
}) {
  const { src, visible, onClose, items, index, onIndexChange } = opts
  const displaySrc = items?.length ? items[index] : src

  React.useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (items && items.length > 1) {
        if (e.key === "ArrowLeft")
          onIndexChange?.((index - 1 + items.length) % items.length)
        if (e.key === "ArrowRight")
          onIndexChange?.((index + 1) % items.length)
      }
    }
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [visible, onClose, items, index, onIndexChange])

  if (!visible || typeof document === "undefined") return null

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/45"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
        aria-label="Close preview"
        onClick={onClose}
      >
        <Icon name="close" className="size-4" />
      </button>
      {items && items.length > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-4 flex size-10 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation()
              onIndexChange?.((index - 1 + items.length) % items.length)
            }}
          >
            <Icon name="left" className="size-5" />
          </button>
          <button
            type="button"
            className="absolute right-4 flex size-10 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation()
              onIndexChange?.((index + 1) % items.length)
            }}
          >
            <Icon name="right" className="size-5" />
          </button>
        </>
      ) : null}
      {displaySrc ? (
        <img
          src={displaySrc}
          alt=""
          className="max-h-[90vh] max-w-[90vw] object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      ) : null}
    </div>,
    document.body
  )
}

export interface ImageProps
  extends Omit<
    React.ImgHTMLAttributes<HTMLImageElement>,
    "placeholder" | "width" | "height"
  > {
  src?: string
  /** Figma Ratio axis */
  ratio?: ImageRatio
  width?: number | string
  height?: number | string
  /** Fault-tolerant image when load fails */
  fallback?: string
  /** Show placeholder while loading (node or boolean) */
  placeholder?: React.ReactNode | boolean
  /** Preview lightbox; `false` disables */
  preview?: boolean | PreviewConfig
  wrapperClassName?: string
  wrapperStyle?: React.CSSProperties
}

const ImageRoot = React.forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      className,
      wrapperClassName,
      wrapperStyle,
      src,
      alt = "",
      ratio = "custom",
      width,
      height,
      fallback,
      placeholder,
      preview = true,
      onError,
      onLoad,
      style,
      ...props
    },
    ref
  ) => {
    const id = React.useId()
    const group = React.useContext(PreviewGroupContext)
    const [status, setStatus] = React.useState<"loading" | "loaded" | "error">(
      "loading"
    )
    const [uncontrolledVisible, setUncontrolledVisible] = React.useState(false)

    const previewCfg: PreviewConfig | false =
      preview === false ? false : preview === true ? {} : preview

    const controlledVisible = previewCfg ? previewCfg.visible : undefined
    const visible = controlledVisible ?? uncontrolledVisible

    const setVisible = (next: boolean) => {
      const prev = visible
      if (controlledVisible === undefined) setUncontrolledVisible(next)
      if (previewCfg && typeof previewCfg === "object") {
        previewCfg.onVisibleChange?.(next, prev)
      }
    }

    const displaySrc =
      status === "error" && fallback ? fallback : src
    const previewSrc =
      (previewCfg && typeof previewCfg === "object" && previewCfg.src) ||
      displaySrc

    React.useEffect(() => {
      setStatus("loading")
    }, [src])

    React.useEffect(() => {
      if (!group || !previewSrc) return
      group.register(id, previewSrc)
      return () => group.unregister(id)
    }, [group, id, previewSrc])

    const showPlaceholder =
      (placeholder === true && status === "loading") ||
      (placeholder != null &&
        placeholder !== false &&
        placeholder !== true &&
        status === "loading")
    const placeholderNode =
      placeholder === true || placeholder === false || placeholder == null
        ? null
        : placeholder

    const aspectStyle: React.CSSProperties =
      ratio && ratio !== "custom"
        ? { aspectRatio: RATIO_CSS[ratio] }
        : {}

    const sizeStyle: React.CSSProperties = {
      width: width ?? undefined,
      height: height ?? undefined,
      ...aspectStyle,
      ...wrapperStyle,
    }

    const canPreview = preview !== false && !!previewSrc
    const mask =
      previewCfg && typeof previewCfg === "object"
        ? previewCfg.mask
        : undefined
    const showMask = canPreview && mask !== false

    const openPreview = () => {
      if (!canPreview) return
      if (group) {
        group.openAt(id)
        return
      }
      setVisible(true)
    }

    return (
      <>
        <div
          className={cn(
            imageRootVariants({
              placeholder: placeholder === true || status === "loading",
            }),
            canPreview && "cursor-pointer",
            wrapperClassName
          )}
          style={sizeStyle}
        >
          {showPlaceholder ? (
            <div className="absolute inset-0 flex items-center justify-center bg-[#fafafa] text-muted-foreground">
              {placeholderNode ?? (
                <Icon name="picture" className="size-8 opacity-40" />
              )}
            </div>
          ) : null}
          {displaySrc ? (
            <img
              ref={ref}
              src={displaySrc}
              alt={alt}
              className={cn(
                "block h-full w-full object-cover",
                status === "loading" && "opacity-0",
                className
              )}
              style={style}
              onLoad={(e) => {
                setStatus("loaded")
                onLoad?.(e)
              }}
              onError={(e) => {
                setStatus("error")
                onError?.(e)
              }}
              {...props}
            />
          ) : null}
          {showMask ? (
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 transition-opacity hover:opacity-100",
                previewCfg &&
                  typeof previewCfg === "object" &&
                  previewCfg.maskClassName
              )}
              onClick={openPreview}
              role={canPreview ? "button" : undefined}
              tabIndex={canPreview ? 0 : undefined}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  openPreview()
                }
              }}
            >
              {typeof mask !== "boolean" && mask != null ? (
                mask
              ) : (
                <span className="inline-flex items-center gap-1 text-sm">
                  <Icon name="eye" className="size-4" /> Preview
                </span>
              )}
            </div>
          ) : canPreview ? (
            <button
              type="button"
              className="absolute inset-0 cursor-pointer border-0 bg-transparent"
              aria-label="Preview"
              onClick={openPreview}
            />
          ) : null}
        </div>
        {!group ? (
          <ImagePreviewPortal
            src={previewSrc}
            visible={visible}
            onClose={() => setVisible(false)}
          />
        ) : null}
      </>
    )
  }
)
ImageRoot.displayName = "Image"

/** Isolated portal so ImageRoot does not call hooks conditionally */
function ImagePreviewPortal(props: {
  src?: string
  visible: boolean
  onClose: () => void
  items?: string[]
  index?: number
  onIndexChange?: (i: number) => void
}) {
  return usePreviewOverlay({
    src: props.src,
    visible: props.visible,
    onClose: props.onClose,
    items: props.items,
    index: props.index ?? 0,
    onIndexChange: props.onIndexChange,
  })
}

export interface ImagePreviewGroupProps {
  children: React.ReactNode
  /** Explicit preview src list; otherwise collected from child Images */
  items?: Array<string | { src: string }>
  preview?: PreviewConfig
}

const ImagePreviewGroup = ({
  children,
  items: itemsProp,
  preview,
}: ImagePreviewGroupProps) => {
  const mapRef = React.useRef<Map<string, string>>(new Map())
  const orderRef = React.useRef<string[]>([])
  const [version, setVersion] = React.useState(0)
  const [visible, setVisible] = React.useState(false)
  const [index, setIndex] = React.useState(0)

  const controlled = preview?.visible
  const isOpen = controlled ?? visible

  const setOpen = React.useCallback(
    (next: boolean) => {
      const prev = controlled ?? visible
      if (controlled === undefined) setVisible(next)
      preview?.onVisibleChange?.(next, prev)
    },
    [controlled, visible, preview]
  )

  const resolvedItems = React.useMemo(() => {
    if (itemsProp?.length) {
      return itemsProp.map((it) => (typeof it === "string" ? it : it.src))
    }
    return orderRef.current
      .map((id) => mapRef.current.get(id))
      .filter(Boolean) as string[]
  }, [itemsProp, version])

  const ctx = React.useMemo<PreviewGroupContextValue>(
    () => ({
      items: resolvedItems,
      register: (rid, src) => {
        if (!mapRef.current.has(rid)) orderRef.current.push(rid)
        mapRef.current.set(rid, src)
        setVersion((n) => n + 1)
      },
      unregister: (rid) => {
        mapRef.current.delete(rid)
        orderRef.current = orderRef.current.filter((x) => x !== rid)
        setVersion((n) => n + 1)
      },
      openAt: (rid) => {
        const list = itemsProp?.length
          ? itemsProp.map((it) => (typeof it === "string" ? it : it.src))
          : (orderRef.current
              .map((x) => mapRef.current.get(x))
              .filter(Boolean) as string[])
        const src = mapRef.current.get(rid)
        const i = src ? list.indexOf(src) : orderRef.current.indexOf(rid)
        setIndex(i >= 0 ? i : 0)
        setOpen(true)
      },
    }),
    [resolvedItems, itemsProp, setOpen]
  )

  return (
    <PreviewGroupContext.Provider value={ctx}>
      {children}
      <ImagePreviewPortal
        items={resolvedItems}
        index={index}
        onIndexChange={setIndex}
        visible={isOpen}
        onClose={() => setOpen(false)}
        src={resolvedItems[index]}
      />
    </PreviewGroupContext.Provider>
  )
}
ImagePreviewGroup.displayName = "Image.PreviewGroup"

type ImageCompound = typeof ImageRoot & {
  PreviewGroup: typeof ImagePreviewGroup
}

const Image = ImageRoot as ImageCompound
Image.PreviewGroup = ImagePreviewGroup

export {
  Image,
  ImagePreviewGroup,
  imageRootVariants,
  RATIO_CSS as imageRatioCss,
}

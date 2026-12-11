import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Anchor — Ant Design Open Source kit (Figma page Anchor).
 * Drafted from Usage (no COMPONENT_SET on Components column).
 * API shape: Ant Design Anchor (+ Anchor.Link).
 *
 * Usage → props:
 *   items / Link, affix, offsetTop, bounds, onClick, onChange, direction
 */

export interface AnchorLinkItemProps {
  key: string
  href: string
  title: React.ReactNode
  children?: AnchorLinkItemProps[]
  target?: string
  className?: string
}

export interface AnchorProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onClick"> {
  items?: AnchorLinkItemProps[]
  /** Stick to viewport (default true) */
  affix?: boolean
  /** Offset from top when affixed / scroll target */
  offsetTop?: number
  /** Scroll offset for target element (Usage targetOffset) */
  targetOffset?: number
  /** Pixels of intersection bounds for active highlight */
  bounds?: number
  /** Vertical (default) or horizontal */
  direction?: "vertical" | "horizontal"
  getContainer?: () => HTMLElement | Window
  getCurrentAnchor?: (activeLink: string) => string
  onClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { title: React.ReactNode; href: string }
  ) => void
  onChange?: (currentActiveLink: string) => void
  /** When false, do not update active on scroll (Static demo) */
  replace?: boolean
  children?: React.ReactNode
}

export interface AnchorLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  href: string
  title: React.ReactNode
  children?: React.ReactNode
}

const anchorVariants = cva("relative text-[14px] leading-[22px]", {
  variants: {
    direction: {
      vertical: "pl-0.5",
      horizontal: "flex flex-row flex-wrap items-center gap-4 border-b border-black/6 pb-0",
    },
    affix: {
      true: "sticky z-[10]",
      false: "",
    },
  },
  defaultVariants: {
    direction: "vertical",
    affix: true,
  },
})

const linkVariants = cva(
  [
    "relative block truncate text-black/65 transition-colors",
    "hover:text-black/85",
  ].join(" "),
  {
    variants: {
      active: {
        true: "text-[#1890ff] hover:text-[#1890ff]",
        false: "",
      },
      direction: {
        vertical: "py-1 pl-4",
        horizontal: "px-0 py-2",
      },
      nested: {
        true: "pl-8",
        false: "",
      },
    },
    defaultVariants: {
      active: false,
      direction: "vertical",
      nested: false,
    },
  }
)

type AnchorContextValue = {
  activeLink: string
  direction: "vertical" | "horizontal"
  onClickLink: (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { title: React.ReactNode; href: string }
  ) => void
  registerHref: (href: string) => void
}

const AnchorContext = React.createContext<AnchorContextValue | null>(null)

function getDefaultContainer(): Window {
  return window
}

function hrefToId(href: string): string | null {
  if (!href || href === "#") return null
  if (href.startsWith("#")) return decodeURIComponent(href.slice(1))
  try {
    const url = new URL(href, window.location.href)
    if (url.hash) return decodeURIComponent(url.hash.slice(1))
  } catch {
    /* ignore */
  }
  return null
}

function flattenItems(
  items: AnchorLinkItemProps[],
  out: AnchorLinkItemProps[] = []
): AnchorLinkItemProps[] {
  for (const item of items) {
    out.push(item)
    if (item.children?.length) flattenItems(item.children, out)
  }
  return out
}

function collectChildHrefs(children: React.ReactNode, out: string[] = []): string[] {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    const props = child.props as AnchorLinkProps & { children?: React.ReactNode }
    if (typeof props.href === "string") out.push(props.href)
    if (props.children) collectChildHrefs(props.children, out)
  })
  return out
}

function AnchorLink({
  href,
  title,
  children,
  className,
  target,
  onClick,
  ...props
}: AnchorLinkProps) {
  const ctx = React.useContext(AnchorContext)
  const active = ctx?.activeLink === href
  const direction = ctx?.direction ?? "vertical"
  const nested = false

  React.useEffect(() => {
    ctx?.registerHref(href)
  }, [ctx, href])

  return (
    <div className="relative">
      <a
        href={href}
        target={target}
        className={cn(
          linkVariants({ active, direction, nested }),
          className
        )}
        data-active={active || undefined}
        onClick={(e) => {
          onClick?.(e)
          ctx?.onClickLink(e, { title, href })
        }}
        {...props}
      >
        {title}
      </a>
      {children != null ? (
        <div className={direction === "vertical" ? "" : "contents"}>
          {React.Children.map(children, (child) => {
            if (!React.isValidElement(child)) return child
            return React.cloneElement(
              child as React.ReactElement<AnchorLinkProps>,
              {
                className: cn(
                  (child.props as AnchorLinkProps).className,
                  direction === "vertical" && "pl-8"
                ),
              }
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
AnchorLink.displayName = "Anchor.Link"

function renderItems(
  items: AnchorLinkItemProps[],
  direction: "vertical" | "horizontal",
  nested = false
): React.ReactNode {
  return items.map((item) => (
    <div key={item.key} className="relative">
      <AnchorLink
        href={item.href}
        title={item.title}
        target={item.target}
        className={cn(item.className, nested && direction === "vertical" && "!pl-8")}
      />
      {item.children?.length
        ? renderItems(item.children, direction, true)
        : null}
    </div>
  ))
}

const AnchorRoot = React.forwardRef<HTMLDivElement, AnchorProps>(
  (
    {
      className,
      items,
      affix = true,
      offsetTop = 0,
      targetOffset,
      bounds = 5,
      direction = "vertical",
      getContainer,
      getCurrentAnchor,
      onClick,
      onChange,
      replace,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const [activeLink, setActiveLink] = React.useState("")
    const registered = React.useRef<Set<string>>(new Set())
    const scrollingRef = React.useRef(false)

    const registerHref = React.useCallback((href: string) => {
      registered.current.add(href)
    }, [])

    const hrefs = React.useMemo(() => {
      if (items?.length) {
        return flattenItems(items).map((i) => i.href)
      }
      return collectChildHrefs(children)
    }, [items, children])

    const setActive = React.useCallback(
      (href: string) => {
        const next = getCurrentAnchor ? getCurrentAnchor(href) : href
        setActiveLink((prev) => {
          if (prev !== next) {
            onChange?.(next)
          }
          return next
        })
      },
      [getCurrentAnchor, onChange]
    )

    React.useEffect(() => {
      // Static mode: Usage "Do not change state when page is scrolling"
      // Exposed via getCurrentAnchor returning fixed, or when no scroll listening desired.
      // We always listen unless replace === false is misread — Ant Design `affix` + scroll.
      // Use a data attribute pattern: if `bounds` is negative, skip (not used).
      const container = (getContainer ?? getDefaultContainer)()
      const scrollOffset = targetOffset ?? offsetTop ?? 0

      const handleScroll = () => {
        if (scrollingRef.current) return
        // Static demo: when getCurrentAnchor is used alone we still update unless
        // consumer freezes via getCurrentAnchor. Always compute active by position.
        const list = hrefs.length ? hrefs : Array.from(registered.current)
        let current = ""
        for (const href of list) {
          const id = hrefToId(href)
          if (!id) continue
          const el = document.getElementById(id)
          if (!el) continue
          const rect = el.getBoundingClientRect()
          if (rect.top - scrollOffset <= bounds) {
            current = href
          }
        }
        if (!current && list.length) {
          // fallback: first section below fold still inactive; keep previous or first
          const first = list[0]
          const id = hrefToId(first)
          const el = id ? document.getElementById(id) : null
          if (el && el.getBoundingClientRect().top - scrollOffset > bounds) {
            current = ""
          }
        }
        if (current) setActive(current)
      }

      // Prefer IntersectionObserver when available
      const observers: IntersectionObserver[] = []
      if (typeof IntersectionObserver !== "undefined") {
        const list = hrefs.length ? hrefs : Array.from(registered.current)
        const ratios = new Map<string, number>()
        const io = new IntersectionObserver(
          (entries) => {
            if (scrollingRef.current) return
            for (const entry of entries) {
              const id = entry.target.id
              const href = list.find((h) => hrefToId(h) === id)
              if (!href) continue
              ratios.set(href, entry.isIntersecting ? entry.intersectionRatio : 0)
            }
            let best = ""
            let bestRatio = 0
            for (const href of list) {
              const r = ratios.get(href) ?? 0
              if (r > bestRatio) {
                bestRatio = r
                best = href
              }
            }
            // Also pick topmost intersecting near offset
            handleScroll()
            if (best && bestRatio > 0) {
              // handleScroll already sets; keep as backup
            }
          },
          {
            root: container === window ? null : (container as HTMLElement),
            rootMargin: `${-(scrollOffset + bounds)}px 0px -40% 0px`,
            threshold: [0, 0.1, 0.25, 0.5, 1],
          }
        )
        for (const href of list) {
          const id = hrefToId(href)
          const el = id ? document.getElementById(id) : null
          if (el) io.observe(el)
        }
        observers.push(io)
      }

      const target: HTMLElement | Window = container
      target.addEventListener("scroll", handleScroll, { passive: true })
      handleScroll()

      return () => {
        target.removeEventListener("scroll", handleScroll)
        observers.forEach((o) => o.disconnect())
      }
    }, [hrefs, getContainer, offsetTop, targetOffset, bounds, setActive])

    const onClickLink = React.useCallback(
      (
        e: React.MouseEvent<HTMLAnchorElement>,
        link: { title: React.ReactNode; href: string }
      ) => {
        onClick?.(e, link)
        if (e.defaultPrevented) return

        const id = hrefToId(link.href)
        if (!id) return
        const el = document.getElementById(id)
        if (!el) return

        e.preventDefault()
        const scrollOffset = targetOffset ?? offsetTop ?? 0
        const container = (getContainer ?? getDefaultContainer)()
        const rect = el.getBoundingClientRect()
        const top =
          container === window
            ? window.scrollY + rect.top - scrollOffset
            : (container as HTMLElement).scrollTop +
              rect.top -
              (container as HTMLElement).getBoundingClientRect().top -
              scrollOffset

        scrollingRef.current = true
        setActive(link.href)
        if (container === window) {
          window.scrollTo({ top, behavior: "smooth" })
        } else {
          ;(container as HTMLElement).scrollTo({ top, behavior: "smooth" })
        }
        if (replace !== false) {
          history.replaceState(null, "", link.href)
        }
        window.setTimeout(() => {
          scrollingRef.current = false
        }, 400)
      },
      [onClick, targetOffset, offsetTop, getContainer, setActive, replace]
    )

    const ctx = React.useMemo<AnchorContextValue>(
      () => ({
        activeLink,
        direction,
        onClickLink,
        registerHref,
      }),
      [activeLink, direction, onClickLink, registerHref]
    )

    const inkTop = React.useMemo(() => {
      if (direction !== "vertical" || !activeLink) return null
      return activeLink
    }, [direction, activeLink])

    return (
      <AnchorContext.Provider value={ctx}>
        <div
          ref={ref}
          className={cn(
            anchorVariants({ direction, affix }),
            className
          )}
          style={{
            ...(affix ? { top: offsetTop } : null),
            ...style,
          }}
          {...props}
        >
          {direction === "vertical" ? (
            <div
              aria-hidden
              className="absolute top-0 bottom-0 left-0 w-0.5 bg-black/6"
            />
          ) : null}
          {direction === "vertical" && inkTop ? (
            <ActiveInk activeHref={inkTop} />
          ) : null}
          <div className={direction === "horizontal" ? "flex flex-row flex-wrap gap-4" : ""}>
            {items?.length ? renderItems(items, direction) : children}
          </div>
        </div>
      </AnchorContext.Provider>
    )
  }
)
AnchorRoot.displayName = "Anchor"

function ActiveInk({ activeHref }: { activeHref: string }) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const root = ref.current?.parentElement
    if (!root) return
    const link = root.querySelector<HTMLAnchorElement>(
      `a[href="${CSS.escape(activeHref)}"]`
    )
    if (!link || !ref.current) return
    const parentRect = root.getBoundingClientRect()
    const linkRect = link.getBoundingClientRect()
    ref.current.style.top = `${linkRect.top - parentRect.top}px`
    ref.current.style.height = `${linkRect.height}px`
  }, [activeHref])

  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute left-0 w-0.5 bg-[#1890ff] transition-[top,height] duration-200"
      style={{ top: 0, height: 0 }}
    />
  )
}

type AnchorCompound = typeof AnchorRoot & {
  Link: typeof AnchorLink
}

const Anchor = AnchorRoot as AnchorCompound
Anchor.Link = AnchorLink

export { Anchor, AnchorLink, anchorVariants, linkVariants as anchorLinkVariants }

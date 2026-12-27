import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Result — Ant Design Open Source kit (Figma page Result).
 * API shape: Ant Design Result. Visual from COMPONENT_SET Result.
 *
 * Figma axes → props:
 *   Status success|error|info|warning|403|404|500 → status
 *   Subtitle → subTitle
 *   Extra → extra
 *   children → content area (error details / supplements)
 */

export type ResultStatus =
  | "success"
  | "error"
  | "info"
  | "warning"
  | "403"
  | "404"
  | "500"

const resultVariants = cva(
  "box-border flex w-full flex-col items-center px-8 py-12 text-center",
  {
    variants: {
      status: {
        success: "",
        error: "",
        info: "",
        warning: "",
        "403": "",
        "404": "",
        "500": "",
      },
    },
    defaultVariants: {
      status: "info",
    },
  }
)

const STATUS_ICON: Record<
  "success" | "error" | "info" | "warning",
  { name: string; color: string; theme?: "outlined" | "filled" }
> = {
  success: { name: "check-circle", color: "#52c41a", theme: "filled" },
  error: { name: "close-circle", color: "#ff4d4f", theme: "filled" },
  info: { name: "exclamation-circle", color: "#1677ff", theme: "filled" },
  warning: { name: "warning", color: "#ffc53d", theme: "filled" },
}

function Exception403({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-[294px] w-[254px]", className)}
      viewBox="0 0 254 294"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <ellipse cx="127" cy="250" rx="100" ry="18" fill="#f5f5f5" />
      <path
        d="M40 210c20-70 50-140 87-160 37 20 67 90 87 160H40z"
        fill="#e4ebf7"
      />
      <rect x="88" y="96" width="78" height="100" rx="8" fill="#fff" />
      <path
        d="M108 130h38M108 148h28M108 166h32"
        stroke="#bfbfbf"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="168" cy="88" r="28" fill="#1677ff" opacity="0.15" />
      <path
        d="M158 88h20M168 78v20"
        stroke="#1677ff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Exception404({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-[294px] w-[254px]", className)}
      viewBox="0 0 254 294"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <ellipse cx="127" cy="250" rx="100" ry="18" fill="#f5f5f5" />
      <path
        d="M36 208c18-68 48-138 91-158 43 20 73 90 91 158H36z"
        fill="#e4ebf7"
      />
      <circle cx="127" cy="128" r="48" fill="#fff" />
      <text
        x="127"
        y="140"
        textAnchor="middle"
        fontSize="36"
        fontFamily="sans-serif"
        fill="#1677ff"
      >
        404
      </text>
    </svg>
  )
}

function Exception500({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-[294px] w-[254px]", className)}
      viewBox="0 0 254 294"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <ellipse cx="127" cy="250" rx="100" ry="18" fill="#f5f5f5" />
      <circle cx="127" cy="130" r="90" fill="#e4ebf7" />
      <circle cx="127" cy="130" r="42" fill="#fff" />
      <circle cx="127" cy="130" r="28" fill="#ff603b" opacity="0.9" />
      <path
        d="M127 112v22M127 146h.01"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function DefaultIcon({ status }: { status: ResultStatus }) {
  if (status === "403") return <Exception403 />
  if (status === "404") return <Exception404 />
  if (status === "500") return <Exception500 />
  const meta = STATUS_ICON[status]
  return (
    <Icon
      name={meta.name}
      theme={meta.theme ?? "filled"}
      className="size-20"
      style={{ color: meta.color }}
      aria-hidden
    />
  )
}

export interface ResultProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof resultVariants> {
  status?: ResultStatus
  title?: React.ReactNode
  subTitle?: React.ReactNode
  /** Action buttons (Figma Extra) */
  extra?: React.ReactNode
  /** Override status icon / illustration */
  icon?: React.ReactNode
  children?: React.ReactNode
}

const Result = React.forwardRef<HTMLDivElement, ResultProps>(
  (
    {
      className,
      status = "info",
      title,
      subTitle,
      extra,
      icon,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedStatus = status ?? "info"

    return (
      <div
        ref={ref}
        className={cn(resultVariants({ status: resolvedStatus }), className)}
        role="status"
        {...props}
      >
        <div className="mb-6 flex justify-center">
          {icon != null ? icon : <DefaultIcon status={resolvedStatus} />}
        </div>
        {title != null ? (
          <div className="text-2xl leading-8 font-normal text-black/[0.88]">
            {title}
          </div>
        ) : null}
        {subTitle != null ? (
          <div className="mt-1 text-[14px] leading-[22px] text-black/45">
            {subTitle}
          </div>
        ) : null}
        {children != null ? (
          <div className="mt-6 w-full max-w-[600px] rounded-none bg-[#fafafa] px-10 py-6 text-left">
            {children}
          </div>
        ) : null}
        {extra != null ? (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {extra}
          </div>
        ) : null}
      </div>
    )
  }
)
Result.displayName = "Result"

export { Result, resultVariants }

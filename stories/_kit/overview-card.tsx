import type { ReactNode } from "react"

/** Mini card matching Figma Components Overview sticker tiles. */
export function OverviewCard({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex w-[210px] flex-col overflow-hidden rounded-sm border border-border bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex h-[148px] items-center justify-center overflow-hidden bg-[#fafafa] p-4">
        {children}
      </div>
      <div className="border-t border-border px-3 py-2 text-[13px] leading-5 text-foreground">
        {title}
      </div>
    </div>
  )
}

export function OverviewSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="space-y-3">
      <h2 className="m-0 text-base font-medium text-foreground">{title}</h2>
      <div className="flex flex-wrap gap-4">{children}</div>
    </section>
  )
}

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Comment — Ant Design Open Source kit (Figma page Comment).
 * Drafted from Usage (no COMPONENT_SET on Components column).
 * API shape: Ant Design Comment.
 *
 * Structure: flex row avatar | body (author+datetime, content, actions).
 * Nested replies via children. Avatar is a ReactNode slot (no hard Avatar dep).
 */

const commentVariants = cva("relative flex gap-3 text-sm leading-[22px] text-foreground")

const commentNestedVariants = cva("mt-4")

export interface CommentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content"> {
  /** Author name / link */
  author?: React.ReactNode
  /** Avatar slot — pass `<Avatar>` or img/span when available */
  avatar?: React.ReactNode
  content?: React.ReactNode
  datetime?: React.ReactNode
  /** Action nodes (Reply to, Like, …) */
  actions?: React.ReactNode[]
  /** Nested comments */
  children?: React.ReactNode
}

const Comment = React.forwardRef<HTMLDivElement, CommentProps>(
  (
    {
      className,
      author,
      avatar,
      content,
      datetime,
      actions,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn(commentVariants(), className)} {...props}>
        {avatar != null ? (
          <div className="shrink-0">
            <span className="relative flex size-8 overflow-hidden rounded-full bg-muted text-center text-sm leading-8 text-foreground-secondary [&_img]:size-full [&_img]:object-cover">
              {avatar}
            </span>
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          {(author != null || datetime != null) && (
            <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              {author != null ? (
                <span
                  className={cn(
                    "text-xs leading-5 text-primary",
                    "[&_a]:text-primary [&_a]:no-underline hover:[&_a]:text-primary-hover"
                  )}
                >
                  {author}
                </span>
              ) : null}
              {datetime != null ? (
                <span className="text-xs leading-5 text-[#bfbfbf]">{datetime}</span>
              ) : null}
            </div>
          )}

          {content != null ? (
            <div className="text-sm leading-[22px] text-foreground">{content}</div>
          ) : null}

          {actions && actions.length > 0 ? (
            <ul className="mt-2 mb-0 flex list-none flex-wrap items-center gap-4 p-0 text-xs leading-5 text-foreground-secondary">
              {actions.map((action, index) => (
                <li
                  key={index}
                  className="cursor-pointer hover:text-foreground [&_a]:text-inherit"
                >
                  {action}
                </li>
              ))}
            </ul>
          ) : null}

          {children != null ? (
            <div className={cn(commentNestedVariants())}>{children}</div>
          ) : null}
        </div>
      </div>
    )
  }
)
Comment.displayName = "Comment"

export { Comment, commentVariants, commentNestedVariants }

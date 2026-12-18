import * as React from "react"

import { cn } from "@/lib/utils"

type CardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Top-right slot, such as a ghost IconButton. */
  action?: React.ReactNode
  /** Bottom row above a hairline. */
  footer?: React.ReactNode
  /** sm = 16, md = 24 (default), none = 0 (for tables). */
  padding?: "none" | "sm" | "md"
  /** A note under the card; the card then sits on a tray. */
  note?: React.ReactNode
  noteAction?: React.ReactNode
  /** aura = the soft pink-lavender-blue gradient tray. */
  noteTone?: "neutral" | "aura"
}

/** A white surface with a hairline and a soft shadow; optional heading, action, footer and note tray. */
function Card({ className, title, description, action, footer, padding = "md", note, noteAction, noteTone = "neutral", children, ...props }: CardProps) {
  const head = title || description || action
  const card = (
    <div
      data-slot="card"
      className={cn(
        "box-border flex min-w-0 flex-col gap-4 rounded-(--radius-container) border border-(--color-border-default) bg-(--color-bg-default) font-sans text-(--color-text-primary) shadow-(--shadow-100)",
        padding === "sm" && "p-4",
        padding === "md" && "p-6",
        padding === "none" && "overflow-hidden p-0",
        note && "border-transparent shadow-[0_0_0_1px_rgba(10,10,10,0.04),0_2px_8px_-2px_rgba(10,10,10,0.08)]",
        !note && className
      )}
      {...(note ? {} : props)}
    >
      {head && (
        <div className={cn("flex items-start gap-3", padding === "none" && "px-6 pt-6")}>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {title && <h3 className="m-0 text-lg leading-[26px] font-medium text-(--color-text-primary)">{title}</h3>}
            {description && <p className="m-0 text-sm leading-5 text-(--color-text-tertiary)">{description}</p>}
          </div>
          {action && <div className="inline-flex shrink-0 gap-2">{action}</div>}
        </div>
      )}
      {children !== undefined && <div className="min-w-0 text-base leading-6 text-(--color-text-secondary)">{children}</div>}
      {footer && <div className="flex items-center gap-2 border-t border-(--color-border-default) pt-4">{footer}</div>}
    </div>
  )
  if (!note) return card
  return (
    <div
      className={cn(
        "flex flex-col rounded-[calc(var(--radius-container)+2px)] border px-0.5 pt-0.5 font-sans",
        noteTone === "aura"
          ? "border-[color-mix(in_srgb,var(--color-bg-default)_60%,transparent)] bg-linear-[100deg] from-(--color-bg-aura-pink) via-(--color-bg-aura-lavender) via-55% to-(--color-bg-aura-blue)"
          : "border-(--color-border-default) bg-(--color-bg-subtle)",
        className
      )}
      {...props}
    >
      {card}
      <div className="flex min-h-12 items-center justify-between gap-3 pr-3 pl-4 text-sm leading-5 text-(--color-text-tertiary)">
        <span>{note}</span>
        {noteAction && <span className="inline-flex">{noteAction}</span>}
      </div>
    </div>
  )
}

export { Card }
export type { CardProps }

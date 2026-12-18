import * as React from "react"
import { IconInbox } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** A 24px icon; default an inbox tray. null hides it. */
  icon?: React.ReactNode | null
  /** Colour of the icon circle. */
  tone?: "neutral" | "positive" | "negative"
  title: React.ReactNode
  description?: React.ReactNode
  /** Buttons, 8px apart. */
  actions?: React.ReactNode
  /** sm for cards and panels, md (default) for pages. */
  size?: "sm" | "md"
}

const tones = {
  neutral: "bg-(--color-bg-subtle) text-(--color-text-tertiary)",
  positive: "bg-(--color-bg-positive-subtle) text-(--color-text-positive)",
  negative: "bg-(--color-bg-negative-subtle) text-(--color-text-negative)",
}

/** Centred icon circle, title, description and actions for a list or page with nothing in it yet. */
function EmptyState({ className, icon, tone = "neutral", title, description, actions, size = "md", ...props }: EmptyStateProps) {
  const px = size === "sm" ? 20 : 24
  const mark = icon === undefined ? <IconInbox width={px} height={px} stroke={(1.25 * 24) / px} /> : icon
  return (
    <div
      data-slot="empty-state"
      className={cn("mx-auto flex max-w-[360px] flex-col items-center text-center font-sans", size === "sm" ? "gap-3 px-3 py-4" : "gap-4 px-4 py-6", className)}
      {...props}
    >
      {mark && (
        <span aria-hidden className={cn("inline-flex items-center justify-center rounded-full", size === "sm" ? "size-10" : "size-12", tones[tone])}>
          {mark}
        </span>
      )}
      <div className="flex flex-col gap-1">
        <p className={cn("m-0 font-medium text-(--color-text-primary)", size === "sm" ? "text-sm leading-5" : "text-base leading-6")}>{title}</p>
        {description && <p className="m-0 text-sm leading-5 text-(--color-text-tertiary)">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  )
}

export { EmptyState }
export type { EmptyStateProps }

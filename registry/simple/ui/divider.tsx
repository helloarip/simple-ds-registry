"use client"

import * as React from "react"
import { Separator } from "@base-ui/react/separator"

import { cn } from "@/lib/utils"

type DividerProps = Omit<Separator.Props, "orientation"> & {
  orientation?: "horizontal" | "vertical"
  /** Text in the middle of a horizontal divider, such as "or". */
  label?: React.ReactNode
  /** Space on both sides, in px. Default 0. */
  spacing?: number
}

/** A 1px border-subtle line, with an optional centred 12px label. */
function Divider({ className, orientation = "horizontal", label, spacing = 0, style, ...props }: DividerProps) {
  const space = spacing ? (orientation === "vertical" ? { marginInline: spacing } : { marginBlock: spacing }) : undefined
  if (label && orientation === "horizontal") {
    return (
      <div
        data-slot="divider"
        role="separator"
        className={cn(
          "flex w-full items-center gap-3 font-sans text-xs leading-4 text-(--color-text-tertiary)",
          "before:h-px before:flex-1 before:bg-(--color-border-subtle) after:h-px after:flex-1 after:bg-(--color-border-subtle)",
          className
        )}
        style={{ ...space, ...(style as React.CSSProperties) }}
      >
        {label}
      </div>
    )
  }
  return (
    <Separator
      data-slot="divider"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-(--color-border-subtle)",
        orientation === "vertical" ? "min-h-4 w-px self-stretch" : "h-px w-full",
        className
      )}
      style={{ ...space, ...(style as React.CSSProperties) }}
      {...props}
    />
  )
}

export { Divider }
export type { DividerProps }

"use client"

import * as React from "react"
import { Toggle } from "@base-ui/react/toggle"
import { IconCheck, IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const chipClass = (size: "sm" | "md") =>
  cn(
    "box-border inline-flex items-center gap-0.5 rounded-(--radius-control) border border-(--color-border-default) bg-(--color-bg-default) font-sans font-medium whitespace-nowrap text-(--color-text-secondary) no-underline outline-none",
    "transition-[border-color,background-color,color,transform] duration-(--duration-fast) ease-(--ease-standard) motion-safe:active:scale-[.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
    "[&_svg]:size-4",
    size === "sm" ? "h-6 px-2 text-xs leading-4 data-pressed:pl-1" : "h-8 px-3 text-sm leading-5"
  )
const interactive = "cursor-pointer hover:border-(--color-border-strong) hover:text-(--color-text-primary)"
const disabledClass = "data-disabled:cursor-not-allowed data-disabled:border-(--color-border-subtle) data-disabled:bg-(--color-bg-subtle) data-disabled:text-(--color-text-muted)"

type ChipProps = Omit<Toggle.Props, "children"> & {
  children: React.ReactNode
  /** A 16px icon before the label. */
  icon?: React.ReactNode
  /** sm = 24px with 12px text, md = 32px with 14px text (default). */
  size?: "sm" | "md"
  /** Adds an X button; for chips that stand for chosen values. The chip is then not a toggle. */
  onRemove?: React.MouseEventHandler<HTMLButtonElement>
}

/** A filter chip (toggle, with a check when pressed) or a value chip with a remove button. */
function Chip({ className, children, icon, size = "md", onRemove, disabled, ...props }: ChipProps) {
  if (onRemove) {
    return (
      <span data-slot="chip" data-disabled={disabled || undefined} className={cn(chipClass(size), disabledClass, className)}>
        {icon && <span className="inline-flex text-(--color-text-tertiary)">{icon}</span>}
        <span>{children}</span>
        <button
          type="button"
          aria-label={`Remove ${typeof children === "string" ? children : ""}`.trim()}
          disabled={disabled}
          onClick={onRemove}
          className="-mr-1.5 inline-flex size-5 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-(--color-text-tertiary) outline-none hover:bg-(--color-bg-subtle) hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-border-focus) disabled:cursor-not-allowed disabled:text-(--color-text-muted) disabled:hover:bg-transparent"
        >
          <IconX className="size-3.5!" stroke={2} />
        </button>
      </span>
    )
  }
  return (
    <Toggle
      data-slot="chip"
      disabled={disabled}
      className={cn(
        chipClass(size),
        interactive,
        "group/chip data-pressed:border-(--color-border-strong) data-pressed:bg-(--color-bg-hover) data-pressed:text-(--color-text-primary)",
        disabledClass,
        className
      )}
      {...props}
    >
      <span className="hidden text-(--color-text-primary) group-data-pressed/chip:inline-flex group-data-disabled/chip:text-(--color-text-muted)">
        <IconCheck stroke={1.875} />
      </span>
      {icon && <span className="inline-flex text-(--color-text-tertiary) group-data-pressed/chip:hidden">{icon}</span>}
      <span>{children}</span>
    </Toggle>
  )
}

export { Chip }
export type { ChipProps }

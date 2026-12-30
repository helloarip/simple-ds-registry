"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"

import { cn } from "@/lib/utils"

/** A multi-line input, 72px minimum, with no resize grip: its height comes from rows. Inside a Field it gets the label and error wiring. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <FieldPrimitive.Control
      render={<textarea />}
      data-slot="textarea"
      className={cn(
        "block min-h-18 w-full resize-none rounded-(--radius-container) border border-(--color-border-strong) bg-(--color-bg-default) px-4 py-3",
        "font-sans text-base leading-6 text-(--color-text-primary) outline-none placeholder:text-(--color-text-muted)",
        "transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard)",
        "focus:border-(--color-border-focus) focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-border-default)_50%,transparent)]",
        "data-invalid:border-(--color-border-negative-strong)",
        "disabled:cursor-not-allowed disabled:border-(--color-border-subtle) disabled:bg-(--color-bg-subtle) disabled:text-(--color-text-muted)",
        className
      )}
      {...(props as FieldPrimitive.Control.Props)}
    />
  )
}

export { Textarea }

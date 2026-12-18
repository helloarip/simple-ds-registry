"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

const sizes = {
  sm: "h-8 px-3 text-sm leading-5 [&_svg]:size-4",
  md: "h-10 px-3 text-base leading-6 [&_svg]:size-5",
  lg: "h-12 px-3 text-base leading-6 [&_svg]:size-5",
}

/** The bordered box shared by Input, Select's trigger and similar controls. */
const controlClass = cn(
  "flex w-full min-w-0 items-center gap-2 rounded-(--radius-control) border border-(--color-border-strong) bg-(--color-bg-default)",
  "font-sans text-(--color-text-primary) transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard)",
  "focus-within:border-(--color-border-focus) focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-border-default)_50%,transparent)]",
  "has-[[data-invalid]]:border-(--color-border-negative-strong) has-[[data-invalid]]:focus-within:shadow-[0_0_0_3px_var(--color-bg-negative-subtle)]",
  "has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:border-(--color-border-subtle) has-[[data-disabled]]:bg-(--color-bg-subtle) has-[[data-disabled]]:text-(--color-text-muted)"
)

type InputProps = Omit<InputPrimitive.Props, "size"> & {
  size?: keyof typeof sizes
  /** A 16/20px icon before the text, in text-tertiary. */
  icon?: React.ReactNode
  /** Short text or a button after the value, such as a unit. */
  suffix?: React.ReactNode
}

function Input({ className, size = "md", icon, suffix, ...props }: InputProps) {
  return (
    <div data-slot="input" className={cn(controlClass, sizes[size], className)}>
      {icon && <span className="inline-flex shrink-0 text-(--color-text-tertiary)">{icon}</span>}
      <InputPrimitive
        className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-inherit outline-none placeholder:text-(--color-text-muted) disabled:cursor-not-allowed"
        {...props}
      />
      {suffix && <span className="inline-flex shrink-0 text-sm leading-5 text-(--color-text-tertiary)">{suffix}</span>}
    </div>
  )
}

export { Input, controlClass }
export type { InputProps }

"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { IconCheck, IconMinus } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

/** A 16px checkbox. Checked is a blue fill (color-bg-brand) with a 12px white check. No hover effect. */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-(--color-border-strong) bg-(--color-bg-muted)",
        "transition-[background-color,border-color] duration-(--duration-fast) ease-(--ease-standard) outline-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
        "data-checked:border-(--color-bg-brand) data-checked:bg-(--color-bg-brand) data-checked:text-(--color-text-inverse)",
        "data-indeterminate:border-(--color-bg-brand) data-indeterminate:bg-(--color-bg-brand) data-indeterminate:text-(--color-text-inverse)",
        "data-disabled:cursor-not-allowed data-disabled:border-(--color-border-default) data-disabled:bg-(--color-bg-subtle)",
        "data-disabled:data-checked:border-(--color-border-strong) data-disabled:data-checked:bg-(--color-border-strong)",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        keepMounted
        className="flex data-unchecked:hidden data-indeterminate:[&>.check]:hidden data-checked:[&>.dash]:hidden"
      >
        <IconCheck className="check size-3" stroke={2.5} />
        <IconMinus className="dash size-3" stroke={2.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

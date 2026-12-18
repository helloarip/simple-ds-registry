"use client"

import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"

import { cn } from "@/lib/utils"

/** Radios stacked 12px apart (or in a row, 24px apart, with `orientation="horizontal"`). */
function RadioGroup({ className, orientation = "vertical", ...props }: RadioGroupPrimitive.Props & { orientation?: "vertical" | "horizontal" }) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("flex font-sans", orientation === "horizontal" ? "flex-row flex-wrap gap-6" : "flex-col gap-3", className)}
      {...props}
    />
  )
}

/** A round 20px radio. Selected is a blue fill with an 8px white dot that scales in. No hover effect. */
function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-(--color-border-strong) bg-(--color-bg-muted) outline-none",
        "transition-[background-color,border-color] duration-(--duration-fast) ease-(--ease-standard)",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
        "data-checked:border-(--color-bg-brand) data-checked:bg-(--color-bg-brand)",
        "data-disabled:cursor-not-allowed data-disabled:bg-(--color-bg-subtle) data-disabled:opacity-60",
        "data-disabled:data-checked:border-(--color-border-strong) data-disabled:data-checked:bg-(--color-border-strong) data-disabled:data-checked:opacity-100",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        keepMounted
        className="size-2 rounded-full bg-(--color-text-inverse) transition-[scale] duration-(--duration-fast) ease-(--ease-spring) data-unchecked:scale-0 motion-reduce:transition-none"
      />
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }

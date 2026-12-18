"use client"

import { NumberField } from "@base-ui/react/number-field"
import { IconMinus, IconPlus } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type StepperProps = NumberField.Root.Props & {
  /** sm = 32px, md = 40px (default). */
  size?: "sm" | "md"
  /** Shown before the number, such as "$". */
  prefix?: string
  /** Shown after the number, such as "seats". */
  suffix?: string
  /** Fill the container width instead of hugging the number. */
  block?: boolean
  "aria-label"?: string
}

const btn =
  "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--radius-control) border-0 bg-transparent p-0 text-(--color-text-secondary) outline-none " +
  "transition-[background-color,color,scale] duration-(--duration-fast) ease-(--ease-standard) not-data-disabled:hover:bg-(--color-bg-hover) not-data-disabled:hover:text-(--color-text-primary) not-data-disabled:active:scale-[0.96] " +
  "focus-visible:outline-2 focus-visible:outline-(--color-border-focus) data-disabled:cursor-not-allowed data-disabled:text-(--color-text-muted) data-disabled:opacity-50"

/** A number with − and + buttons for small, exact changes. Type a number, press the buttons (hold to repeat) or use the arrow keys. */
function Stepper({ className, size = "md", prefix, suffix, block = false, ...props }: StepperProps) {
  const b = size === "sm" ? "size-6" : "size-8"
  return (
    <NumberField.Root data-slot="stepper" className={cn("font-sans", block ? "w-full" : "w-auto")} {...props}>
      <NumberField.Group
        className={cn(
          "flex items-center gap-1 rounded-(--radius-control) border border-(--color-border-default) bg-(--color-bg-default) px-[3px] text-(--color-text-primary)",
          "transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard) hover:border-(--color-border-strong)",
          "focus-within:border-(--color-border-strong) focus-within:shadow-[0_0_0_3px_var(--color-border-default)]",
          "data-disabled:border-(--color-border-subtle) data-disabled:bg-(--color-bg-subtle) data-disabled:text-(--color-text-muted)",
          size === "sm" ? "h-8 min-w-28 text-sm leading-5" : "h-10 min-w-34 text-base leading-6",
          className
        )}
      >
        <NumberField.Decrement aria-label="Decrease" className={cn(btn, b)}>
          <IconMinus className="size-4" stroke={1.875} />
        </NumberField.Decrement>
        <span className="inline-flex min-w-0 flex-1 items-baseline justify-center gap-1 overflow-hidden">
          {prefix && <span className="text-(--color-text-tertiary) tabular-nums">{prefix}</span>}
          <NumberField.Input
            aria-label={props["aria-label"]}
            className="field-sizing-content min-w-[2ch] border-0 bg-transparent p-0 text-center font-medium text-inherit tabular-nums outline-none"
          />
          {suffix && <span className="text-(--color-text-tertiary) tabular-nums">{suffix}</span>}
        </span>
        <NumberField.Increment aria-label="Increase" className={cn(btn, b)}>
          <IconPlus className="size-4" stroke={1.875} />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}

export { Stepper }
export type { StepperProps }

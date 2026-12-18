"use client"

import { Select as SelectPrimitive } from "@base-ui/react/select"
import { IconCheck, IconChevronDown } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root

const triggerSizes = { sm: "h-8 pl-3 pr-2.5 text-sm leading-5", md: "h-10 pl-3 pr-2.5 text-base leading-6", lg: "h-12 pl-3 pr-2.5 text-base leading-6" }

/** The bordered field that opens the list. Pass a placeholder to SelectValue. */
function SelectTrigger({ className, size = "md", children, ...props }: SelectPrimitive.Trigger.Props & { size?: keyof typeof triggerSizes }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-(--radius-control) border border-(--color-border-default) bg-(--color-bg-default)",
        "font-sans text-(--color-text-primary) outline-none transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard)",
        "hover:border-(--color-border-strong) focus-visible:border-(--color-border-strong) focus-visible:shadow-[0_0_0_3px_var(--color-border-default)]",
        "data-popup-open:border-(--color-border-strong) data-popup-open:shadow-[0_0_0_3px_var(--color-border-default)]",
        "data-invalid:border-(--color-border-negative-strong)",
        "data-disabled:cursor-not-allowed data-disabled:border-(--color-border-subtle) data-disabled:bg-(--color-bg-subtle) data-disabled:text-(--color-text-muted)",
        triggerSizes[size],
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="inline-flex text-(--color-text-secondary) transition-[rotate] duration-(--duration-fast) ease-(--ease-standard) [[data-popup-open]_&]:rotate-180">
        <IconChevronDown className="size-4" stroke={(1.25 * 24) / 16} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("min-w-0 flex-1 truncate text-left data-placeholder:text-(--color-text-muted)", className)}
      {...props}
    />
  )
}

/** The list. Opens below the trigger, at least as wide as it, 280px tall at most. */
function SelectContent({ className, children, sideOffset = 6, align = "start", ...props }: SelectPrimitive.Popup.Props & { sideOffset?: number; align?: SelectPrimitive.Positioner.Props["align"] }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner sideOffset={sideOffset} align={align} alignItemWithTrigger={false} className="z-50 outline-none">
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "max-h-[min(280px,var(--available-height))] min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto p-0.5",
            "rounded-(--radius-container) border border-(--color-border-subtle) bg-(--color-bg-default) font-sans shadow-(--shadow-400) outline-none",
            "transition-[opacity,scale] duration-(--duration-instant) ease-(--ease-standard)",
            "data-starting-style:scale-98 data-starting-style:opacity-0 data-ending-style:scale-99 data-ending-style:opacity-0",
            className
          )}
          {...props}
        >
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex h-10 cursor-pointer items-center gap-3 rounded-(--radius-nested) px-3 text-sm leading-5 font-medium whitespace-nowrap text-(--color-text-secondary) outline-none select-none",
        "data-highlighted:bg-(--color-bg-subtle) data-highlighted:text-(--color-text-primary) data-selected:text-(--color-text-primary)",
        "data-disabled:cursor-not-allowed data-disabled:text-(--color-text-muted)",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex-1">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="inline-flex text-(--color-bg-brand)">
        <IconCheck className="size-4" stroke={(1.25 * 24) / 16} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }

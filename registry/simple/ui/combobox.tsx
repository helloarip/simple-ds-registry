"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { IconCheck, IconChevronDown, IconSearch } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type Option = { value: string; label: string; prefix?: string; suffix?: string }

type ComboboxProps = {
  options: Option[]
  value?: Option | null
  defaultValue?: Option | null
  onValueChange?: (value: Option | null) => void
  placeholder?: string
  /** sm = 32px, md = 40px (default). */
  size?: "sm" | "md"
  /** Replaces the leading search icon; null hides it. */
  icon?: React.ReactNode | null
  /** Text for an empty result. */
  emptyText?: React.ReactNode
  disabled?: boolean
  name?: string
  id?: string
  "aria-label"?: string
  className?: string
}

/** A text field that filters a list as you type and picks one option. Built on Base UI Combobox. */
function Combobox({ options, value, defaultValue, onValueChange, placeholder = "Search", size = "md", icon, emptyText = "No results", disabled, name, id, className, ...rest }: ComboboxProps) {
  const iconPx = size === "sm" ? 16 : 20
  return (
    <ComboboxPrimitive.Root
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v as Option | null)}
      itemToStringLabel={(o: Option) => o.label}
      itemToStringValue={(o: Option) => o.value}
      disabled={disabled}
      name={name}
    >
      <ComboboxPrimitive.InputGroup
        data-slot="combobox"
        className={cn(
          "flex w-full min-w-0 cursor-text items-center gap-2 rounded-(--radius-control) border border-(--color-border-default) bg-(--color-bg-default) pr-2 pl-3 font-sans text-(--color-text-primary)",
          "transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard) hover:border-(--color-border-strong)",
          "focus-within:border-(--color-border-strong) focus-within:shadow-[0_0_0_3px_var(--color-border-default)]",
          "data-disabled:cursor-not-allowed data-disabled:border-(--color-border-subtle) data-disabled:bg-(--color-bg-subtle) data-disabled:text-(--color-text-muted)",
          size === "sm" ? "h-8 text-sm leading-5" : "h-10 text-base leading-6",
          className
        )}
      >
        {icon !== null && <span className="inline-flex shrink-0 text-(--color-text-tertiary)">{icon ?? <IconSearch width={iconPx} height={iconPx} stroke={(1.25 * 24) / iconPx} />}</span>}
        <ComboboxPrimitive.Input
          id={id}
          placeholder={placeholder}
          aria-label={rest["aria-label"]}
          className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-ellipsis text-inherit outline-none placeholder:text-(--color-text-muted)"
        />
        <ComboboxPrimitive.Trigger aria-label="Show options" className="inline-flex shrink-0 cursor-pointer border-0 bg-transparent p-0 text-(--color-text-secondary) transition-[rotate] duration-(--duration-fast) ease-(--ease-standard) data-popup-open:rotate-180">
          <IconChevronDown className="size-4" stroke={1.875} />
        </ComboboxPrimitive.Trigger>
      </ComboboxPrimitive.InputGroup>
      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner sideOffset={6} className="z-50 outline-none">
          <ComboboxPrimitive.Popup
            className={cn(
              "box-border w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-(--radius-container) border border-(--color-border-subtle) bg-(--color-bg-default) p-0.5 font-sans shadow-(--shadow-400) outline-none",
              "transition-[opacity,scale] duration-(--duration-instant) ease-(--ease-standard) data-starting-style:scale-98 data-starting-style:opacity-0 data-ending-style:opacity-0"
            )}
          >
            <ComboboxPrimitive.Empty className="flex h-10 items-center px-3 text-sm leading-5 text-(--color-text-muted) empty:hidden">{emptyText}</ComboboxPrimitive.Empty>
            <ComboboxPrimitive.List className="max-h-[min(280px,var(--available-height))] overflow-y-auto overscroll-contain outline-0 data-empty:p-0">
              {(o: Option) => (
                <ComboboxPrimitive.Item
                  key={o.value}
                  value={o}
                  className="flex h-10 cursor-pointer items-center gap-3 rounded-(--radius-nested) px-3 text-sm leading-5 font-medium text-(--color-text-secondary) outline-none select-none data-highlighted:bg-(--color-bg-subtle) data-highlighted:text-(--color-text-primary) data-selected:text-(--color-text-primary)"
                >
                  {o.prefix && <span className="min-w-8 shrink-0 font-semibold text-(--color-text-primary) tabular-nums">{o.prefix}</span>}
                  <span className="min-w-0 flex-1 truncate">{o.label}</span>
                  {o.suffix && <span className="shrink-0 text-(--color-text-muted) tabular-nums">{o.suffix}</span>}
                  <ComboboxPrimitive.ItemIndicator className="inline-flex text-(--color-bg-brand)">
                    <IconCheck className="size-4" stroke={1.875} />
                  </ComboboxPrimitive.ItemIndicator>
                </ComboboxPrimitive.Item>
              )}
            </ComboboxPrimitive.List>
          </ComboboxPrimitive.Popup>
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    </ComboboxPrimitive.Root>
  )
}

export { Combobox }
export type { ComboboxProps, Option as ComboboxOption }

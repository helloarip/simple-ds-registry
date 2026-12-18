"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { IconSearch, IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import { controlClass } from "@/components/ui/input"

const sizes = { sm: "h-8 pl-3 pr-1.5 text-sm leading-5", md: "h-10 pl-3 pr-2 text-base leading-6", lg: "h-12 pl-3 pr-2 text-base leading-6" }

type SearchBarProps = Omit<InputPrimitive.Props, "size" | "type" | "onChange" | "value" | "defaultValue"> & {
  size?: keyof typeof sizes
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** A keyboard hint shown while empty, such as "⌘K". */
  shortcut?: string
}

/** A text field set up for search: a search icon, a clear button once there is text, and an optional shortcut hint. */
function SearchBar({ className, size = "md", value, defaultValue = "", onValueChange, shortcut, placeholder = "Search", ...props }: SearchBarProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const q = value ?? inner
  const ref = React.useRef<HTMLInputElement>(null)
  const set = (v: string) => {
    if (value === undefined) setInner(v)
    onValueChange?.(v)
  }
  const icon = size === "sm" ? 16 : 20
  return (
    <div data-slot="search-bar" role="search" className={cn(controlClass, sizes[size], className)}>
      <IconSearch aria-hidden className="shrink-0 text-(--color-text-tertiary)" width={icon} height={icon} stroke={(1.25 * 24) / icon} />
      <InputPrimitive
        ref={ref}
        type="search"
        value={q}
        placeholder={placeholder}
        onValueChange={(v) => set(String(v))}
        onKeyDown={(e) => { if (e.key === "Escape" && q) { e.preventDefault(); set("") } }}
        className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-inherit outline-none placeholder:text-(--color-text-muted) [&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
      {q ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => { set(""); ref.current?.focus() }}
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-(--color-text-tertiary) outline-none hover:bg-(--color-bg-hover) hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-(--color-border-focus)"
        >
          <IconX className="size-4" stroke={1.875} />
        </button>
      ) : (
        shortcut && (
          <kbd className="inline-flex h-[22px] min-w-[22px] shrink-0 items-center justify-center rounded-full border border-(--color-border-subtle) px-1.5 font-mono text-xs leading-4 text-(--color-text-muted)">
            {shortcut}
          </kbd>
        )
      )}
    </div>
  )
}

export { SearchBar }
export type { SearchBarProps }

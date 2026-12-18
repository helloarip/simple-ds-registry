"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { cn } from "@/lib/utils"

const Popover = PopoverPrimitive.Root
const PopoverTrigger = PopoverPrimitive.Trigger
const PopoverClose = PopoverPrimitive.Close

type PopoverContentProps = PopoverPrimitive.Popup.Props & {
  side?: PopoverPrimitive.Positioner.Props["side"]
  align?: PopoverPrimitive.Positioner.Props["align"]
  sideOffset?: number
  /** A 14px Medium heading above the content; also names the dialog. */
  title?: React.ReactNode
  /** none drops the 16px padding, for content with its own frame (Color Picker, a list). */
  padding?: "md" | "none"
}

/** A small floating card (200–360px) anchored to its trigger, 8px away. Scales in from the trigger's side. */
function PopoverContent({ className, side = "bottom", align = "start", sideOffset = 8, title, padding = "md", children, ...props }: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="z-40">
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "box-border origin-(--transform-origin) rounded-(--radius-container) border border-(--color-border-subtle) bg-(--color-bg-default) font-sans text-sm leading-5 text-(--color-text-secondary) shadow-(--shadow-400) outline-none",
            "transition-[opacity,scale] duration-(--duration-fast) ease-(--ease-spring) data-starting-style:scale-97 data-starting-style:opacity-0 data-ending-style:scale-99 data-ending-style:opacity-0",
            padding === "md" ? "max-w-[min(360px,calc(100vw-32px))] min-w-[200px] p-4" : "p-0",
            className
          )}
          {...props}
        >
          {title && <PopoverPrimitive.Title className="m-0 mb-2 text-sm leading-5 font-medium text-(--color-text-primary)">{title}</PopoverPrimitive.Title>}
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

export { Popover, PopoverTrigger, PopoverContent, PopoverClose }

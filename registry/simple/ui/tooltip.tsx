"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/** Wrap the app (or a toolbar) once so neighbouring tooltips open instantly after the first. */
function TooltipProvider({ delay = 400, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider delay={delay} {...props} />
}

const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger

/** A dark pill label, 12px Medium, 4px from the trigger. Fades and scales from 0.96 toward the trigger. */
function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  children,
  ...props
}: TooltipPrimitive.Popup.Props & { side?: TooltipPrimitive.Positioner.Props["side"]; sideOffset?: number }) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner side={side} sideOffset={sideOffset} className="z-50">
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "max-w-60 origin-(--transform-origin) rounded-full bg-(--color-text-primary) px-2 py-0.5 font-sans text-xs leading-4 font-medium text-(--color-bg-default) shadow-(--shadow-300)",
            "transition-[opacity,scale] duration-(--duration-instant) ease-(--ease-standard)",
            "data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:opacity-0 data-instant:transition-none",
            className
          )}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }

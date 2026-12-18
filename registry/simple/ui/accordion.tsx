"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

import { cn } from "@/lib/utils"

type Variant = "line" | "card"
const VariantContext = React.createContext<Variant>("line")

/** Questions that open one at a time (or several with `multiple`). line: hairlines between rows; card: white cards 8px apart. */
function Accordion({ className, variant = "line", ...props }: AccordionPrimitive.Root.Props & { variant?: Variant }) {
  return (
    <VariantContext.Provider value={variant}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        className={cn("flex w-full flex-col font-sans text-(--color-text-primary)", variant === "line" ? "border-t border-(--color-border-subtle)" : "gap-2", className)}
        {...props}
      />
    </VariantContext.Provider>
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  const variant = React.useContext(VariantContext)
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "group/acc",
        variant === "line"
          ? "border-b border-(--color-border-subtle)"
          : "rounded-xl border border-(--color-border-subtle) bg-(--color-bg-default) transition-[border-color] duration-(--duration-moderate) ease-(--ease-standard) data-open:border-(--color-border-default)",
        className
      )}
      {...props}
    />
  )
}

/** The question row: 16px Medium with a plus that turns into a minus. */
function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  const variant = React.useContext(VariantContext)
  return (
    <AccordionPrimitive.Header className="m-0 font-[inherit]">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/trig flex w-full cursor-pointer items-center gap-4 border-0 bg-transparent text-left font-sans text-base leading-6 font-medium text-(--color-text-primary) outline-none",
          "focus-visible:outline-2 focus-visible:outline-(--color-border-focus) data-disabled:cursor-not-allowed data-disabled:text-(--color-text-tertiary)",
          variant === "line" ? "rounded-md py-4 focus-visible:outline-offset-2" : "rounded-xl p-4 focus-visible:-outline-offset-2",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{children}</span>
        <span
          aria-hidden
          className="relative size-5 flex-none text-(--color-text-tertiary) transition-[color] duration-(--duration-fast) ease-(--ease-standard) group-hover/trig:text-(--color-text-primary) group-data-panel-open/trig:text-(--color-text-primary)"
        >
          <span className="absolute top-1/2 left-1/2 -mt-[0.75px] -ml-[7px] h-[1.5px] w-3.5 rounded-[1px] bg-current" />
          <span className="absolute top-1/2 left-1/2 -mt-[0.75px] -ml-[7px] h-[1.5px] w-3.5 rotate-90 rounded-[1px] bg-current transition-[rotate,opacity] duration-(--duration-slow) ease-(--ease-spring) group-data-panel-open/trig:rotate-180 group-data-panel-open/trig:opacity-0 motion-reduce:transition-none" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The answer: 14px text-secondary; the height animates open and closed. */
function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  const variant = React.useContext(VariantContext)
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-(--duration-slow) ease-(--ease-spring) data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn("text-sm leading-5 text-(--color-text-secondary) [&>p]:m-0 [&>p+p]:mt-2", variant === "line" ? "pr-10 pb-4" : "pr-13 pb-4 pl-4", className)}>{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

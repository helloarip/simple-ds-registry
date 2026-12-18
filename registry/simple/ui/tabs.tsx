"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

type TabsListProps = TabsPrimitive.List.Props & {
  /** segmented: a grey track with a white sliding pill. line: tabs over a hairline with a 2px underline. */
  variant?: "segmented" | "line"
  size?: "sm" | "md"
  /** Stretch the tabs to fill the width (segmented only). */
  block?: boolean
}

const TabsVariantContext = React.createContext<{ variant: "segmented" | "line"; size: "sm" | "md"; block: boolean }>({ variant: "segmented", size: "sm", block: false })

function TabsList({ className, variant = "segmented", size = "sm", block = false, children, ...props }: TabsListProps) {
  return (
    <TabsVariantContext.Provider value={{ variant, size, block }}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        data-variant={variant}
        className={cn(
          "relative z-0 font-sans",
          variant === "segmented" ? "inline-flex items-center rounded-(--radius-control) bg-(--color-bg-hover) p-1" : "inline-flex items-center gap-6 border-b border-(--color-border-default)",
          block && "flex w-full",
          className
        )}
        {...props}
      >
        {children}
        <TabsPrimitive.Indicator
          className={cn(
            "absolute left-0 -z-10 w-(--active-tab-width) translate-x-(--active-tab-left) transition-[translate,width] duration-(--duration-slow) ease-(--ease-spring) motion-reduce:transition-none",
            variant === "segmented"
              ? "top-1 bottom-1 rounded-(--radius-control-inner) bg-(--color-bg-default) shadow-(--shadow-200)"
              : "-bottom-px h-0.5 rounded-full bg-(--color-text-primary)"
          )}
        />
      </TabsPrimitive.List>
    </TabsVariantContext.Provider>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  const { variant, size, block } = React.useContext(TabsVariantContext)
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-1 whitespace-nowrap font-medium text-(--color-text-tertiary) outline-none",
        "transition-[color] duration-(--duration-fast) ease-(--ease-standard) hover:text-(--color-text-secondary) data-active:text-(--color-text-primary)",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus) [&_svg]:size-4",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        variant === "segmented"
          ? cn("rounded-(--radius-control-inner) text-sm leading-5", size === "sm" ? "h-8 px-3" : "h-10 px-4", block && "flex-1")
          : cn("px-0.5", size === "sm" ? "h-9 text-sm leading-5" : "h-11 text-base leading-6"),
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("outline-none", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }

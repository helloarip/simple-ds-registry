"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/** A pill switch: 36×20 (md) or 28×16 (sm). On is the blue fill with a white thumb. No hover effect. */
function Switch({ className, size = "md", ...props }: SwitchPrimitive.Root.Props & { size?: "sm" | "md" }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-(--color-border-strong) p-0.5 outline-none",
        "transition-[background-color] duration-(--duration-slow) ease-(--ease-spring)",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
        "data-checked:bg-(--color-bg-brand) data-disabled:cursor-not-allowed data-disabled:opacity-50",
        size === "sm" ? "h-4 w-7" : "h-5 w-9",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "block rounded-full bg-(--color-bg-default) shadow-(--shadow-100) data-checked:bg-(--color-text-inverse)",
          "transition-[translate] duration-(--duration-slow) ease-(--ease-spring) motion-reduce:transition-none",
          size === "sm" ? "size-3 data-checked:translate-x-3" : "size-4 data-checked:translate-x-4"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }

"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { IconPlus } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type FabProps = Omit<ButtonPrimitive.Props, "children"> & {
  /** Accessible name; shown as text when extended. */
  label: string
  /** 24px on md, 20px on sm. Default a plus. */
  icon?: React.ReactNode
  /** Shows the label next to the icon; the width morphs over 320ms. */
  extended?: boolean
  variant?: "primary" | "secondary"
  /** md = 56px (default), sm = 40px. */
  size?: "sm" | "md"
  /** fixed to the viewport (default), absolute in a positioned parent, or static in the flow. */
  position?: "fixed" | "absolute" | "static"
  placement?: "bottom-end" | "bottom-start" | "bottom-center"
  /** Distance from the edges in px. Default 24. */
  offset?: number
}

/** The one main action on a screen, floating in a corner. */
function FloatingActionButton({
  className, label, icon, extended = false, variant = "primary", size = "md", position = "fixed", placement = "bottom-end", offset = 24, style, ...props
}: FabProps) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const prevW = React.useRef(0)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const w = el.getBoundingClientRect().width
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (prevW.current && Math.abs(prevW.current - w) > 0.5 && !reduce)
      el.animate([{ width: `${prevW.current}px` }, { width: `${w}px` }], { duration: 320, easing: "cubic-bezier(0.32, 0.72, 0, 1)" })
    prevW.current = w
  }, [extended, label, size])
  const iconPx = size === "md" ? 24 : 20
  const place: React.CSSProperties =
    position === "static"
      ? {}
      : { position, bottom: offset, ...(placement === "bottom-start" ? { left: offset } : placement === "bottom-center" ? { left: "50%", translate: "-50% 0" } : { right: offset }) }
  return (
    <ButtonPrimitive
      ref={ref}
      data-slot="floating-action-button"
      aria-label={extended ? undefined : label}
      className={cn(
        "z-20 inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border font-sans font-medium whitespace-nowrap outline-none",
        "transition-[background-color,box-shadow,scale] duration-(--duration-fast) ease-(--ease-standard) not-data-disabled:active:scale-[0.96]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
        variant === "primary"
          ? "border-(--color-bg-brand) bg-(--color-bg-brand) text-(--color-text-inverse) shadow-[var(--shadow-button-primary),var(--shadow-300)] hover:bg-(--color-bg-brand-edge) hover:shadow-[var(--shadow-button-primary),var(--shadow-400)]"
          : "border-(--color-border-default) bg-(--color-bg-default) text-(--color-text-primary) shadow-[var(--shadow-button-secondary),var(--shadow-300)] hover:shadow-[var(--shadow-button-secondary),var(--shadow-400)]",
        size === "md" ? "h-14 min-w-14 gap-2 text-base leading-6" : "h-10 min-w-10 gap-1 text-sm leading-5",
        extended && (size === "md" ? "pr-6 pl-4" : "pr-4 pl-2.5"),
        "data-disabled:cursor-not-allowed data-disabled:border-(--color-bg-subtle) data-disabled:bg-(--color-bg-subtle) data-disabled:text-(--color-text-muted) data-disabled:shadow-none",
        className
      )}
      style={{ ...place, ...(style as React.CSSProperties) }}
      {...props}
    >
      <span className="inline-flex">{icon ?? <IconPlus width={iconPx} height={iconPx} stroke={(1.25 * 24) / iconPx} />}</span>
      {extended && <span>{label}</span>}
    </ButtonPrimitive>
  )
}

export { FloatingActionButton }
export type { FabProps as FloatingActionButtonProps }

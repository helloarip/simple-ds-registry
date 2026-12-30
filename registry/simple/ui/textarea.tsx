"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { IconGripHorizontal } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type TextareaProps = React.ComponentProps<"textarea"> & {
  /** false hides the resize grip. Default true. */
  resizable?: boolean
}

/** A multi-line input, 72px minimum. A Tabler GripHorizontal in the bottom-right corner resizes it vertically
 *  (the browser's own grip is hidden so it looks the same everywhere). Inside a Field it gets the label and error wiring. */
function Textarea({ className, resizable = true, disabled, ...props }: TextareaProps) {
  const ref = React.useRef<HTMLTextAreaElement | null>(null)

  const startResize = (e: React.PointerEvent<HTMLSpanElement>) => {
    const ta = ref.current
    if (!ta || disabled) return
    e.preventDefault()
    const el = e.currentTarget
    const y0 = e.clientY
    const h0 = ta.getBoundingClientRect().height
    const min = parseFloat(getComputedStyle(ta).minHeight) || 72
    el.setPointerCapture?.(e.pointerId)
    const move = (ev: PointerEvent) => { ta.style.height = `${Math.max(min, h0 + ev.clientY - y0)}px` }
    const up = () => {
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
    }
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("pointercancel", up)
  }

  return (
    <div data-slot="textarea-wrap" className="relative w-full">
      <FieldPrimitive.Control
        render={<textarea ref={ref} />}
        data-slot="textarea"
        disabled={disabled}
        className={cn(
          "block min-h-18 w-full resize-none rounded-(--radius-container) border border-(--color-border-strong) bg-(--color-bg-default) px-4 py-3",
          "font-sans text-base leading-6 text-(--color-text-primary) outline-none placeholder:text-(--color-text-muted)",
          "transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard)",
          "focus:border-(--color-border-focus) focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-border-default)_50%,transparent)]",
          "data-invalid:border-(--color-border-negative-strong)",
          "disabled:cursor-not-allowed disabled:border-(--color-border-subtle) disabled:bg-(--color-bg-subtle) disabled:text-(--color-text-muted)",
          className
        )}
        {...(props as FieldPrimitive.Control.Props)}
      />
      {resizable && !disabled && (
        <span
          aria-hidden
          onPointerDown={startResize}
          className="absolute right-1.5 bottom-1 inline-flex cursor-ns-resize touch-none rounded-(--radius-sm) p-0.5 text-(--color-text-muted) hover:text-(--color-text-tertiary)"
        >
          <IconGripHorizontal size={16} stroke={1.25} />
        </span>
      )}
    </div>
  )
}

export { Textarea }

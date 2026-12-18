import * as React from "react"

import { cn } from "@/lib/utils"

type SkeletonProps = React.ComponentProps<"span"> & {
  /** text = 12px bar (default), circle = 40px, rect = 80px block. */
  variant?: "text" | "circle" | "rect"
  /** For text: number of lines; the last one is shorter. */
  lines?: number
  width?: number | string
  height?: number | string
  radius?: number | string
}

const base =
  "relative block overflow-hidden bg-(--color-bg-hover) after:absolute after:inset-0 after:-translate-x-full " +
  "after:bg-linear-to-r after:from-transparent after:via-[color-mix(in_srgb,var(--color-bg-default)_60%,transparent)] after:to-transparent " +
  "after:animate-[sds-shimmer_var(--duration-pulse)_ease-in-out_infinite] motion-reduce:after:hidden"

/** A grey placeholder with a soft shimmer, shown while content loads. */
function Skeleton({ className, variant = "text", lines = 1, width, height, radius, style, ...props }: SkeletonProps) {
  const shape = {
    text: "my-1 h-3 w-full rounded-sm",
    circle: "size-10 rounded-full",
    rect: "h-20 w-full rounded-(--radius-nested)",
  }[variant]
  const one = (key?: number, w?: number | string) => (
    <span
      key={key}
      aria-hidden
      data-slot="skeleton"
      className={cn(base, shape, className)}
      style={{ width: w ?? width, height, borderRadius: radius, ...style }}
      {...props}
    />
  )
  if (variant === "text" && lines > 1) {
    return (
      <span className="flex w-full flex-col" aria-hidden>
        {Array.from({ length: lines }, (_, i) => one(i, i === lines - 1 ? "60%" : undefined))}
      </span>
    )
  }
  return one()
}

export { Skeleton }
export type { SkeletonProps }

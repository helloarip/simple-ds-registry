import * as React from "react"

import { cn } from "@/lib/utils"

/** A 1.25px ring that turns once every 800ms. Sizes 16, 20 or 24px; colour follows the text. */
function Spinner({
  className,
  size = 16,
  label = "Loading",
  ...props
}: React.ComponentProps<"svg"> & { size?: 16 | 20 | 24; label?: string }) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label={label}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn(
        "shrink-0 animate-[spin_var(--duration-spin)_linear_infinite] motion-reduce:animate-[spin_calc(var(--duration-spin)*3)_linear_infinite]",
        className
      )}
      {...props}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth={(1.25 * 24) / size} />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth={(1.25 * 24) / size} strokeLinecap="round" />
    </svg>
  )
}

export { Spinner }

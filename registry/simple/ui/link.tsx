import * as React from "react"
import { IconArrowUpRight } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type LinkProps = React.ComponentProps<"a"> & {
  /** md = 16/24 (default), sm = 14/20, inherit = the size of the text around it. */
  size?: "sm" | "md" | "inherit"
  /** Opens in a new tab with rel="noopener noreferrer", shows an up-right arrow and tells screen readers. */
  external?: boolean
  /** Muted, not clickable and out of the tab order. */
  disabled?: boolean
}

/** An underlined text link in text-secondary; hover turns it text-primary with a 2px underline. */
function Link({ className, size = "md", external = false, disabled = false, href, children, ...props }: LinkProps) {
  return (
    <a
      data-slot="link"
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "group/link inline-flex items-baseline gap-0.5 font-sans font-medium text-(--color-text-secondary) underline decoration-1 underline-offset-3",
        "transition-[color,text-decoration-thickness] duration-(--duration-fast) ease-(--ease-standard) visited:text-(--color-text-secondary)",
        "hover:text-(--color-text-primary) hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
        size === "md" && "text-base leading-6",
        size === "sm" && "text-sm leading-5",
        size === "inherit" && "inline text-[length:inherit] leading-[inherit]",
        disabled && "pointer-events-none cursor-not-allowed text-(--color-text-muted) decoration-(--color-border-default)",
        className
      )}
      {...props}
    >
      {children}
      {external && (
        <>
          <IconArrowUpRight
            aria-hidden
            className="size-[1em] self-center transition-[translate] duration-(--duration-moderate) ease-(--ease-spring) group-hover/link:translate-x-px group-hover/link:-translate-y-px motion-reduce:transition-none"
            stroke={1.75}
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  )
}

export { Link }
export type { LinkProps }

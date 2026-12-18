import * as React from "react"

import { cn } from "@/lib/utils"

/** A group of sidebar items under a small uppercase heading. */
function SidebarSection({ className, label, children, ...props }: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div data-slot="sidebar-section" className={cn("flex flex-col gap-2 font-sans", className)} {...props}>
      {label && <p className="m-0 px-3 text-sm leading-5 font-medium tracking-[0.02em] text-(--color-text-tertiary) uppercase">{label}</p>}
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  )
}

type SidebarItemProps = Omit<React.ComponentProps<"a">, "onClick"> & {
  /** A 20px Tabler icon. */
  icon?: React.ReactNode
  active?: boolean
  /** Renders a link; otherwise a button. */
  href?: string
  onClick?: React.MouseEventHandler<HTMLElement>
  /** Small neutral count on the right. */
  count?: number
  disabled?: boolean
}

/** One row of a sidebar: icon, label and an optional count. Active rows get a 5% tint. */
function SidebarItem({ className, icon, active = false, href, onClick, count, disabled = false, children, ...props }: SidebarItemProps) {
  const cls = cn(
    "group/si box-border flex w-full cursor-pointer items-center gap-1 rounded-md border-0 bg-transparent px-3 py-2 text-left font-sans text-sm leading-5 font-medium text-(--color-text-secondary) no-underline outline-none",
    "transition-[background-color,color] duration-(--duration-fast) ease-(--ease-standard) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-border-focus)",
    !disabled && "hover:bg-[color-mix(in_srgb,var(--color-text-primary)_3%,transparent)] hover:text-(--color-text-primary)",
    active && "bg-[color-mix(in_srgb,var(--color-text-primary)_5%,transparent)] text-(--color-text-primary)",
    disabled && "cursor-not-allowed text-(--color-text-muted)",
    className
  )
  const inner = (
    <>
      {icon && (
        <span className={cn("inline-flex shrink-0 [&_svg]:size-5", disabled ? "text-(--color-text-muted)" : active ? "text-(--color-text-primary)" : "text-(--color-text-secondary) group-hover/si:text-(--color-text-primary)")}>
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate px-1">{children}</span>
      {count != null && (
        <span className="box-border inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-(--color-bg-neutral-subtle) px-2 text-xs leading-4 font-medium text-(--color-text-neutral) tabular-nums">
          {count}
        </span>
      )}
    </>
  )
  if (href && !disabled)
    return (
      <a data-slot="sidebar-item" href={href} aria-current={active ? "page" : undefined} onClick={onClick} className={cls} {...props}>
        {inner}
      </a>
    )
  return (
    <button data-slot="sidebar-item" type="button" disabled={disabled} aria-current={active ? "page" : undefined} onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}

export { SidebarSection, SidebarItem }
export type { SidebarItemProps }

import * as React from "react"

import { cn } from "@/lib/utils"

/** The app sidebar menu (Figma 643:6722): 240px wide, 12px padding, 4px between rows. Holds Sidebar Sections and Items. */
function Sidebar({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="sidebar" aria-label={ariaLabel} className={cn("box-border flex w-60 max-w-full flex-col gap-1 p-3 font-sans", className)} {...props} />
}

/** A group of sidebar items under a small Body/XS heading in text-tertiary. */
function SidebarSection({ className, label, children, ...props }: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div data-slot="sidebar-section" className={cn("flex flex-col gap-1 font-sans", className)} {...props}>
      {label && <p className="m-0 px-2.5 pt-4 pb-1 text-xs leading-4 font-normal text-(--color-text-tertiary)">{label}</p>}
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  )
}

type SidebarItemProps = Omit<React.ComponentProps<"a">, "onClick"> & {
  /** An 18px Tabler icon. */
  icon?: React.ReactNode
  active?: boolean
  /** Renders a link; otherwise a button. */
  href?: string
  onClick?: React.MouseEventHandler<HTMLElement>
  /** Small count badge right after the label. */
  count?: number
  disabled?: boolean
}

/** One row of a sidebar: a 32px pill with an 18px icon, a Label/M label and an optional count. Active rows use bg-hover. */
function SidebarItem({ className, icon, active = false, href, onClick, count, disabled = false, children, ...props }: SidebarItemProps) {
  const cls = cn(
    "group/si box-border flex min-h-8 w-full cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent px-3 py-1.5 text-left font-sans text-sm leading-5 font-medium text-(--color-text-secondary) no-underline outline-none",
    "transition-[background-color,color] duration-(--duration-fast) ease-(--ease-standard) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-border-focus)",
    !disabled && !active && "hover:bg-[color-mix(in_srgb,var(--color-text-primary)_3%,transparent)] hover:text-(--color-text-primary)",
    active && "bg-(--color-bg-hover) text-(--color-text-primary)",
    disabled && "cursor-not-allowed text-(--color-text-muted)",
    className
  )
  const inner = (
    <>
      {icon && (
        <span className={cn("inline-flex shrink-0 [&_svg]:size-[18px]", disabled ? "text-(--color-text-muted)" : active ? "text-(--color-text-primary)" : "text-(--color-text-secondary) group-hover/si:text-(--color-text-primary)")}>
          {icon}
        </span>
      )}
      <span className="min-w-0 truncate">{children}</span>
      {count != null && (
        <span className={cn("box-border inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-(--color-border-default) bg-(--color-bg-subtle) px-0.5 text-xs leading-4 font-normal tabular-nums", disabled ? "text-(--color-text-muted)" : "text-(--color-text-tertiary)")}>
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

export { Sidebar, SidebarSection, SidebarItem }
export type { SidebarItemProps }

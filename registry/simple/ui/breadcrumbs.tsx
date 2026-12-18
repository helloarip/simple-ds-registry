import * as React from "react"
import { IconChevronRight } from "@tabler/icons-react"


type BreadcrumbItem = { label: React.ReactNode; href?: string; onClick?: React.MouseEventHandler }

type BreadcrumbsProps = React.ComponentProps<"nav"> & {
  /** The last item is the current page. */
  items: BreadcrumbItem[]
  /** Collapse the middle into "…" beyond this many. */
  maxItems?: number
}

const linkClass =
  "cursor-pointer rounded-sm border-0 bg-transparent p-0 font-inherit text-(--color-text-tertiary) no-underline outline-none transition-[color] duration-(--duration-fast) ease-(--ease-standard) hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)"

/** Where the page sits: 14px Medium links with chevrons; the current page in text-primary. */
function Breadcrumbs({ className, items, maxItems, ...props }: BreadcrumbsProps) {
  let shown: ({ item: BreadcrumbItem; index: number } | "gap")[] = items.map((item, index) => ({ item, index }))
  if (maxItems && items.length > maxItems) shown = [shown[0], "gap", ...shown.slice(items.length - (maxItems - 1))]
  return (
    <nav data-slot="breadcrumbs" aria-label="Breadcrumb" className={className} {...props}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {shown.map((s, k) => {
          const sep = k > 0 && (
            <span aria-hidden className="inline-flex text-(--color-text-muted)">
              <IconChevronRight className="size-3.5" stroke={(1.25 * 24) / 14} />
            </span>
          )
          if (s === "gap")
            return (
              <li key="gap" className="inline-flex items-center gap-2 font-sans text-sm leading-5 font-medium">
                {sep}
                <span className="text-(--color-text-muted)">…</span>
              </li>
            )
          const last = s.index === items.length - 1
          return (
            <li key={s.index} className="inline-flex items-center gap-2 font-sans text-sm leading-5 font-medium">
              {sep}
              {last ? (
                <span aria-current="page" className="text-(--color-text-primary)">{s.item.label}</span>
              ) : s.item.href ? (
                <a className={linkClass} href={s.item.href} onClick={s.item.onClick}>{s.item.label}</a>
              ) : (
                <button type="button" className={linkClass} onClick={s.item.onClick}>{s.item.label}</button>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { Breadcrumbs }
export type { BreadcrumbsProps, BreadcrumbItem }

"use client"

import * as React from "react"
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type PaginationProps = Omit<React.ComponentProps<"nav">, "onChange"> & {
  /** Total number of items across all pages. */
  total: number
  /** Items per page. Default 10. */
  pageSize?: number
  /** Current page, when the parent controls it. Pair it with onChange. */
  page?: number
  defaultPage?: number
  onChange?: (page: number) => void
  /** compact = "Showing 1–10 of 32" with arrows (default); pages = numbered buttons. */
  variant?: "compact" | "pages"
}

function pageList(page: number, count: number): (number | string)[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  let lo = Math.max(2, page - 1), hi = Math.min(count - 1, page + 1)
  if (page <= 3) { lo = 2; hi = 4 }
  if (page >= count - 2) { lo = count - 3; hi = count - 1 }
  const out: (number | string)[] = [1]
  if (lo > 2) out.push("gap-l")
  for (let p = lo; p <= hi; p++) out.push(p)
  if (hi < count - 1) out.push("gap-r")
  out.push(count)
  return out
}

const btn =
  "box-border inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent px-2 font-sans text-sm leading-5 font-medium text-(--color-text-secondary) outline-none " +
  "transition-[background-color,color] duration-(--duration-fast) ease-(--ease-standard) not-disabled:hover:bg-(--color-bg-hover) not-disabled:hover:text-(--color-text-primary) " +
  "disabled:cursor-not-allowed disabled:text-(--color-text-muted) disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-border-focus)"

/** Moves through a long list a page at a time. */
function Pagination({ className, total, pageSize = 10, page: pageProp, defaultPage = 1, onChange, variant = "compact", ...props }: PaginationProps) {
  const count = Math.max(1, Math.ceil(total / pageSize))
  const [inner, setInner] = React.useState(defaultPage)
  const page = Math.min(Math.max(1, pageProp ?? inner), count)
  const go = (p: number) => {
    if (p < 1 || p > count || p === page) return
    if (pageProp === undefined) setInner(p)
    onChange?.(p)
  }
  const from = total ? (page - 1) * pageSize + 1 : 0
  const to = Math.min(total, page * pageSize)
  const prev = (
    <button type="button" className={cn(btn, "px-0 text-(--color-text-primary)")} aria-label="Previous page" disabled={page <= 1} onClick={() => go(page - 1)}>
      <IconChevronLeft className="size-4" stroke={1.875} />
    </button>
  )
  const next = (
    <button type="button" className={cn(btn, "px-0 text-(--color-text-primary)")} aria-label="Next page" disabled={page >= count} onClick={() => go(page + 1)}>
      <IconChevronRight className="size-4" stroke={1.875} />
    </button>
  )
  return (
    <nav data-slot="pagination" aria-label="Pagination" className={cn("flex items-center justify-end gap-4 font-sans text-base leading-6", className)} {...props}>
      {variant === "compact" ? (
        <>
          <span aria-live="polite" className="inline-flex items-center gap-1 font-medium whitespace-nowrap text-(--color-text-muted)">
            <span>Showing</span>
            <strong className="font-semibold text-(--color-text-secondary)">{from}–{to}</strong>
            <span>of</span>
            <strong className="font-semibold text-(--color-text-secondary)">{total}</strong>
          </span>
          <span className="inline-flex items-center gap-0.5">{prev}{next}</span>
        </>
      ) : (
        <span className="inline-flex items-center gap-0.5">
          {prev}
          {pageList(page, count).map((p) =>
            typeof p === "string" ? (
              <span key={p} aria-hidden className="inline-flex h-8 min-w-8 items-center justify-center text-sm text-(--color-text-muted)">…</span>
            ) : (
              <button
                key={p}
                type="button"
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
                onClick={() => go(p)}
                className={cn(btn, "rounded-(--radius-control)", p === page && "bg-(--color-bg-hover) font-semibold text-(--color-text-primary)")}
              >
                {p}
              </button>
            )
          )}
          {next}
        </span>
      )}
    </nav>
  )
}

export { Pagination }
export type { PaginationProps }

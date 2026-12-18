"use client"

import * as React from "react"
import { IconAlertOctagon, IconAlertTriangle, IconCircleCheck, IconInfoCircle, IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type Tone = "alert" | "warning" | "success" | "info"
const alias: Record<string, Tone> = { error: "alert", danger: "alert", negative: "alert", positive: "success" }
const marks = { alert: IconAlertOctagon, warning: IconAlertTriangle, success: IconCircleCheck, info: IconInfoCircle }
const words = { alert: "Error", warning: "Warning", success: "Success", info: "Info" }
const markTone = {
  alert: "text-(--color-text-negative) border-(--color-border-negative) bg-radial-[circle_at_50%_30%] from-(--color-bg-default) to-(--color-bg-negative-subtle) to-75%",
  warning: "text-(--color-text-warning) border-(--color-border-warning) bg-radial-[circle_at_50%_30%] from-(--color-bg-default) to-(--color-bg-warning-subtle) to-75%",
  success: "text-(--color-text-positive) border-(--color-border-positive) bg-radial-[circle_at_50%_30%] from-(--color-bg-default) to-(--color-bg-positive-subtle) to-75%",
  info: "text-(--color-text-info) border-(--color-border-info) bg-radial-[circle_at_50%_30%] from-(--color-bg-default) to-(--color-bg-info-subtle) to-75%",
}
const tinted = {
  alert: "bg-(--color-bg-negative-subtle) border-(--color-border-negative)",
  warning: "bg-(--color-bg-warning-subtle) border-(--color-border-warning)",
  success: "bg-(--color-bg-positive-subtle) border-(--color-border-positive)",
  info: "bg-(--color-bg-info-subtle) border-(--color-border-info)",
}
const plainMark = { alert: "text-(--color-text-negative)", warning: "text-(--color-text-warning)", success: "text-(--color-text-positive)", info: "text-(--color-text-info)" }

type BannerProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Default warning. */
  status?: Tone | "error"
  /** subtle = white card with a coloured mark (default); tinted = the whole callout in the tone colours. */
  appearance?: "subtle" | "tinted"
  title?: React.ReactNode
  action?: React.ReactNode
  /** Replaces the mark. */
  icon?: React.ReactNode
  /** Shows a close button; the banner folds away before this runs. */
  onClose?: () => void
}

/** An inline callout for something people should know about the page they are on. */
function Banner({ className, status = "warning", appearance = "subtle", title, action, icon, onClose, children, ...props }: BannerProps) {
  const tone: Tone = alias[status] || (status as Tone)
  const [leaving, setLeaving] = React.useState(false)
  const Mark = marks[tone]
  const close = () => {
    if (leaving) return
    setLeaving(true)
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    window.setTimeout(() => onClose?.(), reduce ? 0 : 220)
  }
  return (
    <div className={cn("grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-(--duration-moderate) ease-(--ease-spring)", leaving && "grid-rows-[0fr] opacity-0")}>
      <div className="min-h-0">
        <div
          data-slot="banner"
          role={tone === "alert" || tone === "warning" ? "alert" : "status"}
          className={cn(
            "relative box-border flex items-start gap-3 rounded-(--radius-container) border p-4 font-sans text-sm leading-5",
            "transition-[scale,filter] duration-(--duration-moderate) ease-(--ease-spring)",
            appearance === "tinted" ? tinted[tone] : "border-(--color-border-default) bg-(--color-bg-default) shadow-(--shadow-100)",
            leaving && "scale-98 blur-[2px]",
            className
          )}
          {...props}
        >
          <span data-slot="banner-mark" aria-hidden className="inline-flex shrink-0">
            {icon ??
              (appearance === "subtle" ? (
                <span className={cn("box-border inline-flex size-10 items-center justify-center rounded-full border shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--color-bg-default)_70%,transparent),0_1px_2px_rgba(10,10,10,0.04)]", markTone[tone])}>
                  <Mark className="size-5" stroke={1.5} />
                </span>
              ) : (
                <Mark className={cn("size-5", plainMark[tone])} stroke={1.5} />
              ))}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="sr-only">{words[tone]}: </span>
            {title && <p className="m-0 font-medium text-(--color-text-primary)">{title}</p>}
            {children && <div className={cn("[&_p]:m-0", appearance === "tinted" ? "text-(--color-text-primary)" : "text-(--color-text-secondary)")}>{children}</div>}
            {action && <div className="mt-2 flex flex-wrap gap-2">{action}</div>}
          </div>
          {onClose && (
            <button
              type="button"
              aria-label="Dismiss"
              onClick={close}
              className="-mt-1 -mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-(--color-text-tertiary) outline-none hover:bg-[color-mix(in_srgb,var(--color-text-primary)_6%,transparent)] hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-border-focus)"
            >
              <IconX className="size-4" stroke={1.875} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export { Banner }
export type { BannerProps }

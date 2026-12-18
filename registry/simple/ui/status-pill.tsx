import * as React from "react"
import { IconAlertCircle, IconCircleCheck, IconCircleDashed, IconCircleX, IconInfoCircle, IconSparkles } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type Status = "success" | "warning" | "alert" | "neutral" | "info" | "highlight" | "completed" | "pending"

const alias: Record<string, string> = { success: "completed", warning: "pending", error: "alert", danger: "alert" }
const labels: Record<string, string> = { completed: "Completed", pending: "Pending", alert: "Failed", neutral: "Draft", info: "Info", highlight: "New" }
const icons: Record<string, typeof IconCircleCheck> = {
  completed: IconCircleCheck, pending: IconAlertCircle, alert: IconCircleX, neutral: IconCircleDashed, info: IconInfoCircle, highlight: IconSparkles,
}
const pill: Record<string, string> = {
  completed: "bg-(--color-bg-positive-subtle) text-(--color-text-positive) shadow-[inset_0_-1px_2px_0_var(--color-border-positive),inset_0_1px_2px_0_var(--color-border-positive)]",
  pending: "bg-(--color-bg-warning-subtle) text-(--color-text-warning) shadow-[inset_0_-1px_2px_0_var(--color-border-warning),inset_0_1px_2px_0_var(--color-border-warning)]",
  alert: "bg-(--color-bg-negative-subtle) text-(--color-text-negative) shadow-[inset_0_-1px_2px_0_var(--color-border-negative),inset_0_1px_2px_0_var(--color-border-negative)]",
  neutral: "bg-(--color-bg-neutral-subtle) text-(--color-text-neutral) shadow-[inset_0_-1px_2px_0_var(--color-border-neutral),inset_0_1px_2px_0_var(--color-border-neutral)]",
  info: "bg-(--color-bg-info-subtle) text-(--color-text-info) shadow-[inset_0_-1px_2px_0_var(--color-border-info),inset_0_1px_2px_0_var(--color-border-info)]",
  highlight: "bg-(--color-bg-highlight-subtle) text-(--color-text-highlight) shadow-[inset_0_-1px_2px_0_var(--color-border-highlight),inset_0_1px_2px_0_var(--color-border-highlight)]",
}
const plainIcon: Record<string, string> = {
  completed: "[&>svg]:text-(--color-text-positive)", pending: "[&>svg]:text-(--color-text-warning)", alert: "[&>svg]:text-(--color-text-negative)",
  neutral: "[&>svg]:text-(--color-text-neutral)", info: "[&>svg]:text-(--color-text-info)", highlight: "[&>svg]:text-(--color-text-highlight)",
}

type StatusPillProps = Omit<React.ComponentProps<"span">, "children"> & {
  status?: Status
  /** Overrides the default label. */
  children?: React.ReactNode
  /** Replaces the 14px status icon; false hides it. */
  icon?: React.ReactNode | false
  /** pill = filled (default); plain = coloured icon and a dark 14px label. */
  appearance?: "pill" | "plain"
}

/** A 24px status label: icon plus word, in the tone's subtle fill with a soft inner edge. */
function StatusPill({ className, status = "success", children, icon, appearance = "pill", ...props }: StatusPillProps) {
  const s = alias[status] || status
  const Icon = icons[s] || IconCircleCheck
  const mark = icon === false ? null : icon || <Icon className="size-3.5 shrink-0" stroke={(1.25 * 24) / 14} aria-hidden />
  return (
    <span
      data-slot="status-pill"
      className={cn(
        "box-border inline-flex items-center gap-1 font-sans font-medium whitespace-nowrap",
        appearance === "pill"
          ? cn("h-6 rounded-(--radius-control) pr-2.5 text-xs leading-4", mark ? "pl-1.5" : "pl-2.5", pill[s])
          : cn("text-sm leading-5 text-(--color-text-primary)", plainIcon[s]),
        className
      )}
      {...props}
    >
      {mark}
      <span>{children ?? labels[s]}</span>
    </span>
  )
}

export { StatusPill }
export type { StatusPillProps }

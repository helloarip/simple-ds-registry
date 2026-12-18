"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { IconUser } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const sizes = { xs: "size-6 text-[10px]", sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-12 text-base" }
const px = { xs: 24, sm: 32, md: 40, lg: 48 }
const dots = {
  online: "bg-(--color-border-positive-strong)",
  away: "bg-(--color-border-warning-strong)",
  busy: "bg-(--color-border-negative-strong)",
  offline: "bg-(--color-border-strong)",
}

function initialsOf(name?: string) {
  if (!name) return ""
  const parts = name.trim().split(/\s+/)
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase()
}

type AvatarProps = Omit<AvatarPrimitive.Root.Props, "children"> & {
  /** Photo URL, cropped to cover. Initials show while it loads or if it fails. */
  src?: string
  /** Used for the initials and the accessible name. */
  name?: string
  size?: keyof typeof sizes
  status?: keyof typeof dots
}

/** A round photo, initials or person icon: 24, 32, 40 or 48px, with an optional status dot. */
function Avatar({ className, src, name, size = "md", status, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      role="img"
      aria-label={name || "Avatar"}
      className={cn(
        "relative box-border inline-flex shrink-0 items-center justify-center rounded-full bg-(--color-bg-neutral-subtle) font-sans leading-none font-medium text-(--color-text-neutral) select-none",
        sizes[size],
        className
      )}
      {...props}
    >
      {src && <AvatarPrimitive.Image src={src} alt="" className="size-full rounded-full object-cover" />}
      <AvatarPrimitive.Fallback className="inline-flex items-center justify-center">
        {name ? initialsOf(name) : <IconUser width={px[size] / 2} height={px[size] / 2} stroke={(1.25 * 24) / (px[size] / 2)} />}
      </AvatarPrimitive.Fallback>
      {status && (
        <span
          aria-hidden
          className={cn("absolute right-0 bottom-0 box-content size-[28%] min-h-[7px] min-w-[7px] translate-x-[15%] translate-y-[15%] rounded-full border-2 border-(--color-bg-default)", dots[status])}
        />
      )}
    </AvatarPrimitive.Root>
  )
}

/** Overlapping avatars with a "+N" chip after `max`. */
function AvatarGroup({ className, max, size, children, ...props }: React.ComponentProps<"span"> & { max?: number; size?: keyof typeof sizes }) {
  const items = React.Children.toArray(children) as React.ReactElement<AvatarProps>[]
  const limit = max ?? items.length
  const extra = items.length - limit
  return (
    <span data-slot="avatar-group" className={cn("inline-flex items-center [&>*+*]:-ml-2 [&>*]:shadow-[0_0_0_2px_var(--color-bg-default)]", className)} {...props}>
      {items.slice(0, limit).map((c) => React.cloneElement(c, { size: size ?? c.props.size }))}
      {extra > 0 && (
        <span
          aria-label={`${extra} more`}
          className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-(--color-bg-subtle) font-sans font-medium text-(--color-text-secondary)", sizes[size ?? "md"])}
        >
          +{extra}
        </span>
      )}
    </span>
  )
}

export { Avatar, AvatarGroup }
export type { AvatarProps }

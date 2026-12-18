"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type IconButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  Omit<VariantProps<typeof buttonVariants>, "variant"> & {
    variant?: "primary" | "secondary" | "ghost"
    /** Required: the accessible name, also used as the tooltip text where you add one. */
    label: string
    icon: React.ReactNode
    loading?: boolean
  }

/** A square, icon-only button. 32px (16px icon) or 40px (20px icon). */
function IconButton({ className, variant = "secondary", size = "md", label, icon, loading = false, ...props }: IconButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="icon-button"
      aria-label={label}
      aria-busy={loading || undefined}
      className={cn(
        buttonVariants({ variant, size }),
        "px-0!",
        size === "sm" ? "w-8" : "w-10",
        variant !== "primary" && "not-data-disabled:text-(--color-text-primary)",
        className
      )}
      {...props}
    >
      {loading ? <Spinner size={size === "sm" ? 16 : 20} label="" aria-hidden /> : icon}
    </ButtonPrimitive>
  )
}

export { IconButton }
export type { IconButtonProps }

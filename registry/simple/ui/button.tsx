"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center whitespace-nowrap font-sans font-medium select-none",
    "rounded-(--radius-control) border outline-none",
    "transition-[background-color,border-color,color,scale] duration-(--duration-fast) ease-(--ease-standard)",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
    "not-data-disabled:active:scale-[0.96] motion-reduce:active:scale-100",
    "data-disabled:cursor-not-allowed data-disabled:shadow-none data-disabled:text-(--color-text-muted)",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "border-(--color-bg-brand) bg-(--color-bg-brand) text-(--color-text-inverse) shadow-(--shadow-button-primary)",
          "hover:bg-(--color-bg-brand-edge) data-disabled:bg-(--color-bg-subtle) data-disabled:border-(--color-bg-subtle)",
        ],
        secondary: [
          "border-(--color-border-default) bg-(--color-bg-default) text-(--color-text-primary) shadow-(--shadow-button-secondary)",
          "hover:border-(--color-border-strong)",
          "data-disabled:bg-(--color-bg-subtle) data-disabled:border-(--color-bg-subtle)",
        ],
        ghost: "border-transparent text-(--color-text-secondary) hover:bg-(--color-bg-muted) hover:text-(--color-text-primary)",
        link: [
          "h-auto! border-0 px-0! rounded-none text-(--color-text-secondary) underline underline-offset-3 decoration-1",
          "hover:text-(--color-text-primary) hover:decoration-2 active:scale-100",
        ],
      },
      size: {
        sm: "h-8 gap-0.5 px-3 text-sm leading-5 [&_svg]:size-4",
        md: "h-10 gap-2 px-4 text-base leading-6 [&_svg]:size-5",
      },
      /** rounded = pill (default); square = 8px corners, the Radius "Square" values on this button only (Figma 24:98). */
      shape: {
        rounded: "",
        square: "[--radius-control:var(--radius-md)] [--radius-control-inner:var(--radius-sm)]",
      },
    },
    defaultVariants: { variant: "primary", size: "md", shape: "rounded" },
  }
)

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Shows a spinner in place of the left icon and sets aria-busy; the button keeps its width. */
    loading?: boolean
    iconLeft?: React.ReactNode
    iconRight?: React.ReactNode
  }

function Button({ className, variant, size, shape, loading = false, iconLeft, iconRight, disabled, children, ...props }: ButtonProps) {
  const lead = loading ? <Spinner size={size === "sm" ? 16 : 20} label="" aria-hidden /> : iconLeft
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, shape }), loading && "cursor-progress", className)}
      disabled={disabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {lead}
      {children != null && <span className="px-0.5">{children}</span>}
      {iconRight}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }

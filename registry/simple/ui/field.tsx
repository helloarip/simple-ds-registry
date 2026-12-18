"use client"

import { Field as FieldPrimitive } from "@base-ui/react/field"

import { cn } from "@/lib/utils"

/** Wraps one control with its label, description and error. Gap 8px. */
function Field({ className, ...props }: FieldPrimitive.Root.Props) {
  return <FieldPrimitive.Root data-slot="field" className={cn("flex min-w-0 flex-col gap-2 font-sans", className)} {...props} />
}

function FieldLabel({ className, children, required, ...props }: FieldPrimitive.Label.Props & { required?: boolean }) {
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={cn("text-sm leading-5 font-medium text-(--color-text-secondary) data-disabled:text-(--color-text-muted)", className)}
      {...props}
    >
      {children}
      {required && <span className="text-(--color-text-negative)" aria-hidden> *</span>}
    </FieldPrimitive.Label>
  )
}

function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return <FieldPrimitive.Description data-slot="field-description" className={cn("m-0 text-sm leading-5 text-(--color-text-tertiary)", className)} {...props} />
}

/** Shown when the control is invalid. Pass `match={true}` to show it from your own state. */
function FieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return <FieldPrimitive.Error data-slot="field-error" className={cn("m-0 text-sm leading-5 text-(--color-text-negative)", className)} {...props} />
}

export { Field, FieldLabel, FieldDescription, FieldError }

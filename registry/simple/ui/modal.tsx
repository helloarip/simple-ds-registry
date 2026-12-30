"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const Modal = DialogPrimitive.Root
const ModalTrigger = DialogPrimitive.Trigger
const ModalClose = DialogPrimitive.Close

const widths = { sm: "max-w-[400px]", md: "max-w-[520px]", lg: "max-w-[720px]" }

type ModalContentProps = Omit<DialogPrimitive.Popup.Props, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Buttons, right-aligned: secondary first, primary last. */
  footer?: React.ReactNode
  /** sm = 400, md = 520 (default), lg = 720 px wide. */
  size?: keyof typeof widths
  /** Hide the close button in the corner. */
  hideClose?: boolean
}

const closeClass =
  "-mt-1 -mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-(--color-text-tertiary) outline-none hover:bg-[color-mix(in_srgb,var(--color-text-primary)_6%,transparent)] hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-border-focus)"

const backdropClass =
  "fixed inset-0 z-[70] bg-[color-mix(in_srgb,var(--black)_32%,transparent)] transition-opacity duration-(--duration-fast) ease-(--ease-standard) data-starting-style:opacity-0 data-ending-style:opacity-0"

/** A centred dialog: 32px padding, 20px title, footer buttons on the right. Esc, the close button and the backdrop close it. */
function ModalContent({ className, title, description, footer, size = "md", hideClose = false, children, ...props }: ModalContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={backdropClass} />
      <DialogPrimitive.Viewport className="fixed inset-0 z-[70] flex items-center justify-center p-6">
        <DialogPrimitive.Popup
          data-slot="modal-content"
          className={cn(
            "box-border flex max-h-full w-full flex-col overflow-auto rounded-(--radius-container) bg-(--color-bg-default) font-sans shadow-(--shadow-600) outline-none",
            "transition-[opacity,translate,scale] duration-(--duration-moderate) ease-(--ease-spring)",
            "data-starting-style:translate-y-2 data-starting-style:scale-98 data-starting-style:opacity-0 data-ending-style:scale-99 data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast)",
            widths[size],
            className
          )}
          {...props}
        >
          <ModalBody title={title} description={description} footer={footer} hideClose={hideClose}>{children}</ModalBody>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  )
}

/** Shared head, body and foot for Modal and Drawer. */
function ModalBody({ title, description, footer, hideClose, drawer = false, children }: { title?: React.ReactNode; description?: React.ReactNode; footer?: React.ReactNode; hideClose?: boolean; drawer?: boolean; children?: React.ReactNode }) {
  return (
    <>
      {(title || description || !hideClose) && (
        <div className="flex items-start gap-4 px-8 pt-8">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {title && <DialogPrimitive.Title className="m-0 text-xl leading-7 font-medium text-(--color-text-primary)">{title}</DialogPrimitive.Title>}
            {description && <DialogPrimitive.Description className="m-0 text-sm leading-5 text-(--color-text-tertiary)">{description}</DialogPrimitive.Description>}
          </div>
          {!hideClose && (
            <DialogPrimitive.Close aria-label="Close" className={closeClass}>
              <IconX className="size-4" stroke={1.875} />
            </DialogPrimitive.Close>
          )}
        </div>
      )}
      {children !== undefined && (
        <div className={cn("px-8 pt-6 text-base leading-6 text-(--color-text-secondary)", drawer && "flex-1 overflow-y-auto", !footer && "pb-8")}>{children}</div>
      )}
      {footer && (
        <div className={cn("flex justify-end gap-2 p-8", drawer && "mt-6 border-t border-(--color-border-subtle) py-4")}>{footer}</div>
      )}
    </>
  )
}

export { Modal, ModalTrigger, ModalContent, ModalClose, ModalBody, backdropClass }

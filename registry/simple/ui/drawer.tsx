"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { cn } from "@/lib/utils"
import { ModalBody, backdropClass } from "@/components/ui/modal"

const Drawer = DialogPrimitive.Root
const DrawerTrigger = DialogPrimitive.Trigger
const DrawerClose = DialogPrimitive.Close

const sizes = { sm: "w-[320px]", md: "w-[400px]", lg: "w-[560px]" }
const sides = {
  right: "inset-y-0 right-0 h-full rounded-l-(--radius-container) data-starting-style:translate-x-full data-ending-style:translate-x-full",
  left: "inset-y-0 left-0 h-full rounded-r-(--radius-container) data-starting-style:-translate-x-full data-ending-style:-translate-x-full",
  bottom: "inset-x-0 bottom-0 max-h-[85vh] w-full! rounded-t-(--radius-container) data-starting-style:translate-y-full data-ending-style:translate-y-full",
}

type DrawerContentProps = Omit<DialogPrimitive.Popup.Props, "title"> & {
  side?: keyof typeof sides
  /** sm 320, md 400 (default), lg 560. Bottom drawers are full width. */
  size?: keyof typeof sizes
  title?: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
  hideClose?: boolean
}

/** A panel that slides in from an edge, for details or a longer form beside the page. */
function DrawerContent({ className, side = "right", size = "md", title, description, footer, hideClose = false, children, style, ...props }: DrawerContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={backdropClass} />
      <DialogPrimitive.Popup
        data-slot="drawer-content"
        className={cn(
          "fixed z-[70] box-border flex max-w-screen flex-col bg-(--color-bg-default) font-sans shadow-(--shadow-600) outline-none",
          "transition-[translate] duration-(--duration-slow) ease-(--ease-spring) motion-reduce:transition-none",
          sizes[size],
          sides[side],
          className
        )}
        style={style}
        {...props}
      >
        <ModalBody title={title} description={description} footer={footer} hideClose={hideClose} drawer>{children}</ModalBody>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}

export { Drawer, DrawerTrigger, DrawerContent, DrawerClose }

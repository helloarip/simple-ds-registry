"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"

import { cn } from "@/lib/utils"

const Menu = MenuPrimitive.Root
const MenuTrigger = MenuPrimitive.Trigger
const MenuGroup = MenuPrimitive.Group

/** The list: at least 200px wide, 360px tall at most, 8px from the trigger. Opens instantly and fades out (menus are used all day). */
function MenuContent({
  className, side = "bottom", align = "start", sideOffset = 8, ...props
}: MenuPrimitive.Popup.Props & { side?: MenuPrimitive.Positioner.Props["side"]; align?: MenuPrimitive.Positioner.Props["align"]; sideOffset?: number }) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="z-40 outline-none">
        <MenuPrimitive.Popup
          data-slot="menu-content"
          className={cn(
            "box-border max-h-[min(360px,var(--available-height))] min-w-[200px] origin-(--transform-origin) overflow-y-auto rounded-(--radius-container) border border-(--color-border-subtle) bg-(--color-bg-default) p-1 font-sans shadow-(--shadow-400) outline-none",
            "transition-[opacity,scale] duration-(--duration-instant) ease-(--ease-standard) data-ending-style:scale-99 data-ending-style:opacity-0",
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

type MenuItemProps = MenuPrimitive.Item.Props & {
  /** A 16px icon before the label. */
  icon?: React.ReactNode
  /** Keyboard hint on the right, such as "⌘D". */
  shortcut?: string
  /** danger turns the row red, for Delete and similar. */
  tone?: "default" | "danger"
}

function MenuItem({ className, icon, shortcut, tone = "default", children, ...props }: MenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      className={cn(
        "group/item flex h-10 cursor-pointer items-center gap-3 rounded-(--radius-nested) px-3 text-sm leading-5 font-medium whitespace-nowrap text-(--color-text-secondary) outline-none select-none",
        "data-highlighted:bg-(--color-bg-subtle) data-highlighted:text-(--color-text-primary)",
        tone === "danger" && "text-(--color-text-negative) data-highlighted:bg-(--color-bg-negative-subtle) data-highlighted:text-(--color-text-negative)",
        "data-disabled:cursor-not-allowed data-disabled:text-(--color-text-muted)",
        className
      )}
      {...props}
    >
      {icon && (
        <span
          className={cn(
            "inline-flex [&_svg]:size-4",
            tone === "danger" ? "text-(--color-text-negative)" : "text-(--color-text-tertiary) group-data-highlighted/item:text-(--color-text-primary)",
            "group-data-disabled/item:text-(--color-text-muted)"
          )}
        >
          {icon}
        </span>
      )}
      <span className="flex-1">{children}</span>
      {shortcut && <kbd className="font-sans text-xs leading-4 font-normal text-(--color-text-muted)">{shortcut}</kbd>}
    </MenuPrimitive.Item>
  )
}

function MenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return <MenuPrimitive.Separator data-slot="menu-separator" className={cn("-mx-1 my-1 h-px bg-(--color-border-subtle)", className)} {...props} />
}

function MenuLabel({ className, ...props }: MenuPrimitive.GroupLabel.Props) {
  return <MenuPrimitive.GroupLabel data-slot="menu-label" className={cn("px-3 pt-2 pb-1 text-xs leading-4 text-(--color-text-tertiary)", className)} {...props} />
}

export { Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator, MenuLabel, MenuGroup }

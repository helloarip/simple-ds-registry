"use client"

import * as React from "react"
import { IconCheck, IconPencil, IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const sizes = { sm: "min-h-7 text-sm leading-5", md: "min-h-8 text-base leading-6", lg: "min-h-10 text-xl leading-7 font-medium" }

type EditableTextProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  /** Runs with the new text when it is saved (Enter, the check button, or leaving the field). */
  onValueChange?: (value: string) => void
  /** Accessible name, such as "Run name". */
  label?: string
  placeholder?: string
  /** sm = 14/20, md = 16/24, lg = 20/28 Medium (titles). */
  size?: keyof typeof sizes
  /** Refuse to save an empty value. */
  required?: boolean
  maxLength?: number
  /** Leaving the field saves; false makes it cancel. Default true. */
  saveOnBlur?: boolean
  block?: boolean
  disabled?: boolean
}

/** Text that turns into a field in place: click (or Enter) to edit, Enter to save, Esc to cancel. */
function EditableText({
  className, value, defaultValue = "", onValueChange, label = "Text", placeholder = "Add text", size = "md", required = false, maxLength, saveOnBlur = true, block = false, disabled = false, ...props
}: EditableTextProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(text)
  const input = React.useRef<HTMLInputElement>(null)
  const view = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => { if (editing) input.current?.select() }, [editing])
  const start = () => { if (!disabled) { setDraft(text); setEditing(true) } }
  const cancel = () => { setEditing(false); requestAnimationFrame(() => view.current?.focus()) }
  const save = () => {
    const next = draft.trim()
    if (required && !next) return cancel()
    if (next !== text) { if (value === undefined) setInner(next); onValueChange?.(next) }
    setEditing(false)
    requestAnimationFrame(() => view.current?.focus())
  }
  const act =
    "inline-flex size-6 cursor-pointer items-center justify-center rounded-(--radius-control) border-0 bg-transparent p-0 text-(--color-text-tertiary) outline-none hover:bg-(--color-bg-hover) hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-(--color-border-focus)"
  const base = cn(
    "relative box-border inline-flex max-w-full items-center gap-2 rounded-xl border border-transparent px-[7px] py-[3px] font-sans text-(--color-text-primary)",
    sizes[size],
    block && "flex w-full",
    className
  )
  if (editing) {
    return (
      <div data-slot="editable-text" className={cn(base, "border-(--color-border-strong) bg-(--color-bg-default) py-1 pr-1 pl-2 shadow-[0_0_0_3px_var(--color-border-default)]")} {...props}>
        <input
          ref={input}
          aria-label={label}
          value={draft}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); save() } if (e.key === "Escape") { e.preventDefault(); cancel() } }}
          onBlur={(e) => { if (e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) return; saveOnBlur ? save() : cancel() }}
          className="m-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none placeholder:text-(--color-text-muted)"
        />
        <span className="inline-flex shrink-0 gap-0.5">
          <button type="button" aria-label="Cancel" className={act} onMouseDown={(e) => e.preventDefault()} onClick={cancel}><IconX className="size-4" stroke={1.875} /></button>
          <button type="button" aria-label="Save" className={act} onMouseDown={(e) => e.preventDefault()} onClick={save}><IconCheck className="size-4" stroke={1.875} /></button>
        </span>
      </div>
    )
  }
  return (
    <div
      ref={view}
      data-slot="editable-text"
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={`${label}: ${text || placeholder}. Edit`}
      aria-disabled={disabled || undefined}
      onClick={start}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " " || e.key === "F2") { e.preventDefault(); start() } }}
      className={cn(
        base,
        "group/edit outline-none",
        disabled ? "cursor-default text-(--color-text-muted)" : "cursor-text hover:bg-(--color-bg-hover) focus-visible:shadow-[0_0_0_2px_var(--color-border-focus)]"
      )}
      {...props}
    >
      <span className={cn("min-w-0 truncate", block ? "shrink" : "shrink-0", !text && "text-(--color-text-muted)")}>{text || placeholder}</span>
      {!disabled && (
        <IconPencil
          aria-hidden
          className="size-4 shrink-0 -translate-x-0.5 text-(--color-text-tertiary) opacity-0 transition-[opacity,translate] duration-(--duration-fast) ease-(--ease-standard) group-hover/edit:translate-x-0 group-hover/edit:opacity-100 group-focus-visible/edit:translate-x-0 group-focus-visible/edit:opacity-100"
          stroke={1.875}
        />
      )}
    </div>
  )
}

export { EditableText }
export type { EditableTextProps }

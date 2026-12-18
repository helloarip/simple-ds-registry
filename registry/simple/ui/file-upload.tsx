"use client"

import * as React from "react"
import { IconCloudUpload, IconFile, IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

type UploadFile = {
  id?: string
  name: string
  /** Size in bytes. */
  size?: number
  /** done (default), uploading (shows a progress bar) or error. */
  status?: "done" | "uploading" | "error"
  /** 0–100 while uploading. */
  progress?: number
  error?: string
  file?: File
}

type FileUploadProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  label?: string
  /** Second line in the zone, such as "PDF or CSV, up to 10 MB". */
  hint?: string
  /** Allowed types, as on the input: ".pdf,.csv" or "image/*". Others are listed as errors. */
  accept?: string
  multiple?: boolean
  /** Largest allowed file in bytes; bigger files are listed as errors. */
  maxSize?: number
  files?: UploadFile[]
  defaultFiles?: UploadFile[]
  /** Runs with the accepted browser Files after a pick or drop (start uploading here). */
  onFiles?: (files: File[], rows: UploadFile[]) => void
  onFilesChange?: (files: UploadFile[]) => void
  onRemove?: (file: UploadFile) => void
  disabled?: boolean
  name?: string
}

const fmtSize = (b?: number) => (b == null ? "" : b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1048576).toFixed(1)} MB`)
const accepts = (f: File, accept?: string) => {
  if (!accept) return true
  return accept.split(",").map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? f.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? f.type.startsWith(a.slice(0, -1)) : f.type === a
  )
}
let seq = 0

/** A dashed drop zone (click or drag files) with a row per file: name, size, progress and a remove button. */
function FileUpload({ className, label, hint, accept, multiple = false, maxSize, files, defaultFiles = [], onFiles, onFilesChange, onRemove, disabled = false, name, ...props }: FileUploadProps) {
  const [inner, setInner] = React.useState<UploadFile[]>(defaultFiles)
  const list = files ?? inner
  const [over, setOver] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const commit = (next: UploadFile[]) => { if (files === undefined) setInner(next); onFilesChange?.(next) }
  const add = (picked: FileList | null) => {
    if (!picked || disabled) return
    const arr = Array.from(picked).slice(0, multiple ? undefined : 1)
    const rows: UploadFile[] = arr.map((f) => {
      const bad = !accepts(f, accept) ? "This file type isn't allowed" : maxSize && f.size > maxSize ? `Larger than ${fmtSize(maxSize)}` : undefined
      return { id: `f${++seq}`, name: f.name, size: f.size, file: f, status: bad ? "error" : "done", error: bad }
    })
    const ok = arr.filter((_, i) => rows[i].status !== "error")
    onFiles?.(ok, rows)
    commit(multiple ? [...list, ...rows] : rows)
  }
  return (
    <div data-slot="file-upload" className={cn("flex w-full flex-col gap-1.5 font-sans", className)} {...props}>
      {label && <label htmlFor={id} className="mb-0.5 text-sm leading-5 font-medium text-(--color-text-secondary)">{label}</label>}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onClick={() => !disabled && input.current?.click()}
        onKeyDown={(e) => { if (!disabled && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); input.current?.click() } }}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }}
        className={cn(
          "group/zone box-border flex cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-(--color-border-strong) bg-(--color-bg-default) p-6 text-center outline-none",
          list.length ? "rounded-xl" : "rounded-[20px]",
          "transition-[border-color,background-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard) hover:border-(--color-border-focus) focus-visible:border-(--color-border-focus) focus-visible:shadow-[0_0_0_3px_var(--color-border-default)]",
          over && "border-(--color-border-info) bg-(--color-bg-info-subtle)",
          disabled && "cursor-not-allowed border-(--color-border-default) bg-(--color-bg-muted) hover:border-(--color-border-default)"
        )}
      >
        <span className={cn("mb-1 inline-flex size-8 items-center justify-center text-(--color-text-muted) transition-[translate] duration-(--duration-moderate) ease-(--ease-spring)", over && "-translate-y-1")}>
          <IconCloudUpload className="size-8" stroke={1.25 * 24 / 32} />
        </span>
        <span className={cn("text-sm leading-5 font-medium", disabled ? "text-(--color-text-muted)" : "text-(--color-text-primary)")}>
          Drop {multiple ? "files" : "a file"} here or <span className={cn(!disabled && "underline underline-offset-3")}>browse</span>
        </span>
        {hint && <span id={`${id}-hint`} className="text-xs leading-4 text-(--color-text-tertiary)">{hint}</span>}
        <input ref={input} id={id} type="file" name={name} accept={accept} multiple={multiple} disabled={disabled} className="sr-only" tabIndex={-1} onChange={(e) => { add(e.target.files); e.target.value = "" }} />
      </div>
      {list.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
          {list.map((f, i) => (
            <li key={f.id ?? i} className={cn("flex flex-col gap-2 rounded-xl border bg-(--color-bg-default) p-2", f.status === "error" ? "border-(--color-border-negative-strong)" : "border-(--color-border-default)")}>
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-(--color-bg-subtle) text-(--color-text-tertiary)">
                  <IconFile className="size-5" stroke={1.5} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-sm leading-5 font-medium text-(--color-text-primary)">{f.name}</span>
                  <span className={cn("text-xs leading-4 tabular-nums", f.status === "error" ? "text-(--color-text-negative)" : "text-(--color-text-muted)")}>
                    {f.status === "error" ? f.error || "Upload failed" : f.status === "uploading" ? `${Math.round(f.progress ?? 0)}% · ${fmtSize(f.size)}` : fmtSize(f.size)}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label={f.status === "uploading" ? `Cancel ${f.name}` : `Remove ${f.name}`}
                  onClick={() => { onRemove?.(f); commit(list.filter((x) => x !== f)) }}
                  className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-(--color-text-tertiary) outline-none hover:bg-(--color-bg-hover) hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-border-focus)"
                >
                  <IconX className="size-4" stroke={1.875} />
                </button>
              </div>
              {f.status === "uploading" && (
                <span className="block h-1 overflow-hidden rounded-full bg-(--color-bg-hover)" role="progressbar" aria-valuenow={Math.round(f.progress ?? 0)} aria-valuemin={0} aria-valuemax={100} aria-label={`Uploading ${f.name}`}>
                  <span className="block h-full rounded-[inherit] bg-(--color-bg-brand) transition-[width] duration-(--duration-slow) ease-(--ease-spring)" style={{ width: `${f.progress ?? 0}%` }} />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload }
export type { FileUploadProps, UploadFile }

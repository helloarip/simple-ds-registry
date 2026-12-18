"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { IconAlertCircle, IconCircleCheck, IconCircleDashed, IconCircleX, IconInfoCircle } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

/** One manager for the app, so `toast()` works from anywhere (event handlers, data hooks). */
const manager = ToastPrimitive.createToastManager()

type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading"
type ToastOptions = { description?: React.ReactNode; action?: { label: string; onClick: () => void }; timeout?: number; id?: string }

const lifetime = (o: ToastOptions = {}) => o.timeout ?? (o.action ? 6000 : o.description ? 4000 : 2400)
function show(type: ToastType, title: React.ReactNode, o: ToastOptions = {}) {
  return manager.add({
    id: o.id,
    title,
    type,
    description: o.description,
    timeout: type === "loading" ? 0 : lifetime(o),
    priority: type === "error" ? "high" : "low",
    actionProps: o.action ? { children: o.action.label, onClick: o.action.onClick } : undefined,
  })
}

/** toast("Saved"), toast.success(…), .error, .warning, .info, .loading, .promise, .dismiss */
const toast = Object.assign((title: React.ReactNode, o?: ToastOptions) => show("default", title, o), {
  success: (t: React.ReactNode, o?: ToastOptions) => show("success", t, o),
  error: (t: React.ReactNode, o?: ToastOptions) => show("error", t, o),
  warning: (t: React.ReactNode, o?: ToastOptions) => show("warning", t, o),
  info: (t: React.ReactNode, o?: ToastOptions) => show("info", t, o),
  loading: (t: React.ReactNode, o?: ToastOptions) => show("loading", t, o),
  promise: <T,>(p: Promise<T>, m: { loading: string; success: string | ((v: T) => string); error: string | ((e: unknown) => string) }) =>
    manager.promise(p, {
      loading: { title: m.loading, type: "loading" },
      success: (v: T) => ({ title: typeof m.success === "function" ? m.success(v) : m.success, type: "success", timeout: 2400 }),
      error: (e: unknown) => ({ title: typeof m.error === "function" ? m.error(e) : m.error, type: "error", timeout: 4000 }),
    }),
  dismiss: (id?: string) => manager.close(id),
})

const icons: Partial<Record<ToastType, React.ReactNode>> = {
  success: <IconCircleCheck className="size-5 text-(--color-text-positive)" stroke={1.5} />,
  error: <IconCircleX className="size-5 text-(--color-text-negative)" stroke={1.5} />,
  warning: <IconAlertCircle className="size-5 text-(--color-text-warning)" stroke={1.5} />,
  info: <IconInfoCircle className="size-5 text-(--color-text-info)" stroke={1.5} />,
  loading: <IconCircleDashed className="size-5 animate-[spin_4s_linear_infinite] text-(--color-text-info) motion-reduce:animate-none" stroke={1.5} />,
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return toasts.map((t) => {
    const icon = icons[(t.type as ToastType) ?? "default"]
    return (
      <ToastPrimitive.Root
        key={t.id}
        toast={t}
        className={cn(
          "[--gap:8px] [--peek:8px] [--scale:calc(max(0,1-(var(--toast-index)*0.05)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))]",
          "[--offset-y:calc(var(--toast-offset-y)+calc(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))]",
          "absolute top-0 right-0 left-0 z-[calc(1000-var(--toast-index))] mx-auto flex w-max max-w-full origin-top justify-center select-none",
          "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))]",
          "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
          "data-starting-style:[transform:translateY(-8px)_scale(0.98)] data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:[transform:scale(0.96)] data-limited:opacity-0",
          "[transition:transform_var(--duration-slow)_var(--ease-spring),opacity_var(--duration-slow)_var(--ease-spring)] motion-reduce:[transition:opacity_var(--duration-instant)_linear]",
          "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']"
        )}
      >
        <ToastPrimitive.Content
          className={cn(
            "box-border grid min-h-9 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-1.5 rounded-full border border-(--color-border-default) bg-(--color-bg-default) py-[7px] pr-3 pl-2 font-sans text-sm leading-5 text-(--color-text-primary) shadow-(--shadow-400)",
            "transition-opacity duration-(--duration-fast) data-behind:opacity-0 data-expanded:opacity-100",
            t.description && "rounded-[20px] py-2",
            t.actionProps && "py-[3px] pr-[3px]"
          )}
        >
          {icon && <span aria-hidden className="col-start-1 row-start-1 inline-flex">{icon}</span>}
          <ToastPrimitive.Title className={cn("m-0 row-start-1 min-w-0 font-medium [overflow-wrap:anywhere]", icon ? "col-start-2" : "col-span-2 col-start-1 pl-1")} />
          {t.actionProps && (
            <ToastPrimitive.Action className="col-start-3 row-start-1 ml-2 h-7 cursor-pointer rounded-full border-0 bg-(--color-bg-subtle) px-3 font-sans text-sm leading-5 font-medium text-(--color-text-primary) outline-none hover:bg-(--color-bg-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)" />
          )}
          {t.description && <ToastPrimitive.Description className={cn("mt-0.5 row-start-2 text-(--color-text-tertiary)", icon ? "col-span-2 col-start-2" : "col-span-3 col-start-1 pl-1")} />}
        </ToastPrimitive.Content>
      </ToastPrimitive.Root>
    )
  })
}

/** Mount once near the root. Toasts stack at the top centre and expand on hover; swipe up to dismiss. */
function Toaster({ limit = 3 }: { limit?: number }) {
  return (
    <ToastPrimitive.Provider toastManager={manager} limit={limit}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport data-slot="toaster" className="fixed top-4 left-1/2 z-80 w-[min(512px,calc(100vw-32px))] -translate-x-1/2">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  )
}

export { Toaster, toast }
export type { ToastOptions }

"use client"

import { useEffect, useRef, useState } from "react"
import { Accessibility, X } from "lucide-react"
import * as Dialog from "@radix-ui/react-dialog"
import { useLocale } from "next-intl"
import { createPortal } from "react-dom"
import { Link } from "@/src/i18n/navigation"

import { displayPreferencesStorageKey as storageKey } from "@/hooks/use-motion-preference"
const defaults = {
  size: "100", contrast: "default", spacing: false, readable: false,
  links: false, motion: false, grayscale: false, pointer: false, guide: false,
}
type Preferences = typeof defaults
type Toggle = "spacing" | "readable" | "links" | "motion" | "grayscale" | "pointer" | "guide"
const toggles: Toggle[] = ["spacing", "readable", "links", "motion", "grayscale", "pointer", "guide"]

function readPreferences(): Preferences {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || "{}")
    const result = { ...defaults }
    if (["100", "112.5", "125", "150"].includes(value?.size)) result.size = value.size
    if (["default", "light", "dark"].includes(value?.contrast)) result.contrast = value.contrast
    for (const toggle of toggles) if (typeof value?.[toggle] === "boolean") result[toggle] = value[toggle]
    return result
  } catch {
    return { ...defaults }
  }
}

const labels = {
  en: {
    title: "Accessibility settings",
    description: "Adjust this website's display to suit your preferences. These settings are saved in this browser when storage is available.",
    size: "Text size", contrast: "Contrast", default: "Original", light: "High contrast (light)", dark: "High contrast (dark)",
    spacing: "Increase text spacing", readable: "Use a simple font", links: "Underline links", motion: "Reduce motion",
    grayscale: "Grayscale images and videos", pointer: "Large arrow cursor (mouse)", guide: "Reading guide (mouse)",
    reset: "Reset settings", close: "Close settings", statement: "Accessibility statement",
  },
  he: {
    title: "הגדרות נגישות",
    description: "ניתן להתאים את תצוגת האתר להעדפות שלכם. ההגדרות נשמרות בדפדפן זה כאשר ניתן לשמור אותן.",
    size: "גודל טקסט", contrast: "ניגודיות", default: "מקורית", light: "ניגודיות גבוהה (בהירה)", dark: "ניגודיות גבוהה (כהה)",
    spacing: "הגדלת ריווח הטקסט", readable: "גופן פשוט וקריא", links: "הדגשת קישורים בקו תחתון", motion: "הפחתת תנועה",
    grayscale: "תמונות וסרטונים בגוני אפור", pointer: "סמן חץ מוגדל (עכבר)", guide: "סרגל קריאה (עכבר)",
    reset: "איפוס הגדרות", close: "סגירת ההגדרות", statement: "הצהרת נגישות",
  },
}

const controlClass = "min-h-11 rounded-md border border-foreground/40 bg-background text-foreground px-3 py-2 w-full"
const buttonClass = "min-h-11 rounded-md border border-foreground/40 bg-background px-3 py-2 text-foreground font-medium hover:bg-muted"

export function AccessibilityPreferences() {
  const t = labels[useLocale() === "he" ? "he" : "en"]
  const [prefs, setPrefs] = useState<Preferences>(defaults)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const guide = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPrefs(readPreferences())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    const root = document.documentElement
    root.dataset.ccSize = prefs.size
    root.dataset.ccContrast = prefs.contrast
    for (const toggle of toggles) root.dataset["cc" + toggle[0].toUpperCase() + toggle.slice(1)] = String(prefs[toggle])
    try { localStorage.setItem(storageKey, JSON.stringify(prefs)) } catch { /* settings still apply in this session */ }
  }, [prefs, ready])

  useEffect(() => {
    const line = guide.current
    if (!prefs.guide || open || !line) return
    function move(event: PointerEvent) {
      if (!line || event.pointerType !== "mouse") return
      line.style.top = Math.min(window.innerHeight - 5, event.clientY + 12) + "px"
      line.style.visibility = "visible"
    }
    function hide() { if (line) line.style.visibility = "hidden" }
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("keydown", hide)
    window.addEventListener("blur", hide)
    document.addEventListener("pointerleave", hide)
    return () => {
      hide()
      window.removeEventListener("pointermove", move)
      window.removeEventListener("keydown", hide)
      window.removeEventListener("blur", hide)
      document.removeEventListener("pointerleave", hide)
    }
  }, [prefs.guide, open])

  return (
    <div className="shrink-0">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <button type="button" aria-label={t.title} title={t.title}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-foreground/40 bg-background text-foreground hover:bg-muted">
            <Accessibility aria-hidden="true" className="size-6" />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/50" />
          <Dialog.Content className="fixed z-[101] inset-x-3 top-3 bottom-auto mx-auto w-auto max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-background text-foreground p-4 sm:p-6 shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <Dialog.Title className="font-serif text-xl font-bold leading-tight">{t.title}</Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label={t.close} className="size-11 shrink-0 rounded-md border border-foreground/40 flex items-center justify-center">
                  <X aria-hidden="true" className="size-5" />
                </button>
              </Dialog.Close>
            </div>
            <Dialog.Description className="text-sm text-foreground mt-2 mb-5">{t.description}</Dialog.Description>
            <div className="grid gap-4">
              <label className="grid gap-1 font-medium">
                {t.size}
                <select className={controlClass} value={prefs.size} onChange={e => setPrefs(v => ({ ...v, size: e.target.value }))}>
                  {["100", "112.5", "125", "150"].map(size => <option key={size} value={size}>{size}%</option>)}
                </select>
              </label>
              <label className="grid gap-1 font-medium">
                {t.contrast}
                <select className={controlClass} value={prefs.contrast} onChange={e => setPrefs(v => ({ ...v, contrast: e.target.value }))}>
                  <option value="default">{t.default}</option>
                  <option value="light">{t.light}</option>
                  <option value="dark">{t.dark}</option>
                </select>
              </label>
              <div className="grid gap-1">
                {toggles.map(toggle => (
                  <label key={toggle} className="flex min-h-11 items-center gap-3 rounded-md border border-border px-3 py-2 cursor-pointer">
                    <input type="checkbox" className="size-5 shrink-0 accent-current" checked={prefs[toggle]} onChange={e => setPrefs(v => ({ ...v, [toggle]: e.target.checked }))} />
                    <span>{t[toggle]}</span>
                  </label>
                ))}
              </div>
              <button type="button" className={buttonClass} onClick={() => setPrefs({ ...defaults })}>{t.reset}</button>
              <Dialog.Close asChild>
                <button type="button" className={buttonClass}>{t.close}</button>
              </Dialog.Close>
              <Link href="/accessibility" onClick={() => setOpen(false)} className="underline underline-offset-4 text-center min-h-11 py-2">{t.statement}</Link>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {ready && prefs.guide && createPortal(<div ref={guide} aria-hidden="true" className="cc-reading-guide" />, document.body)}
    </div>
  )
}

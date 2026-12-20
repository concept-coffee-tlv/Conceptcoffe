"use client"

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Link } from "@/src/i18n/navigation"
import { privacyPreferenceKey } from "@/lib/privacy"

type Choice = "unset" | "allow" | "deny"
const PrivacyContext = createContext({ analyticsAllowed: false, openPreferences: () => {} })
export const usePrivacyPreferences = () => useContext(PrivacyContext)

const labels = {
  en: {
    title: "Privacy choices", text: "We use essential browser storage to remember your choices. Optional website analytics and performance measurements help us improve the site. They are off unless you allow them. You can use the site and book without allowing them.",
    allow: "Allow analytics", deny: "Continue without analytics", policy: "Privacy policy", settings: "Privacy settings",
    saved: "Your privacy choice has been saved.",
  },
  he: {
    title: "העדפות פרטיות", text: "אנו משתמשים באחסון חיוני בדפדפן לשמירת הבחירות שלכם. מדידת שימוש וביצועי האתר היא אופציונלית ועוזרת לנו לשפר אותו. המדידה כבויה עד שתאשרו אותה. ניתן להשתמש באתר ולהזמין סדנה גם ללא אישור.",
    allow: "אישור מדידה", deny: "המשך ללא מדידה", policy: "מדיניות פרטיות", settings: "הגדרות פרטיות",
    saved: "העדפת הפרטיות שלכם נשמרה.",
  },
}
const choiceClass = "min-h-11 rounded-md border border-foreground/50 bg-background px-4 py-2 font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"

export function PrivacyProvider({ locale, children }: { locale: string; children: ReactNode }) {
  const t = labels[locale === "he" ? "he" : "en"]
  const [choice, setChoice] = useState<Choice>("unset")
  const [ready, setReady] = useState(false)
  const [opened, setOpened] = useState(false)
  const [saved, setSaved] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      const value = localStorage.getItem(privacyPreferenceKey)
      if (value === "allow" || value === "deny") setChoice(value)
    } catch { /* fail closed: optional analytics stay off */ }
    setReady(true)
    function syncChoice(event: StorageEvent) {
      if (event.key !== privacyPreferenceKey && event.key !== null) return
      // A different tab may have withdrawn approval. Restart without running the old scripts.
      if (event.newValue !== "allow") window.location.reload()
    }
    window.addEventListener("storage", syncChoice)
    return () => window.removeEventListener("storage", syncChoice)
  }, [])

  useEffect(() => {
    if (opened) heading.current?.focus()
  }, [opened])

  function save(next: Choice) {
    const wasAllowed = choice === "allow"
    try { localStorage.setItem(privacyPreferenceKey, next) } catch { /* choice applies for this session only */ }
    setChoice(next)
    setOpened(false)
    setSaved(true)
    returnFocus.current?.focus()
    returnFocus.current = null
    // Unmounting does not guarantee the already loaded analytics script stops.
    // Reload after refusal to restart the page without analytics.
    if (wasAllowed && next === "deny") window.location.reload()
  }

  const analyticsAllowed = ready && choice === "allow"
  return (
    <PrivacyContext.Provider value={{ analyticsAllowed, openPreferences: () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      setOpened(true)
      setSaved(false)
    } }}>
      {children}
      {analyticsAllowed && <><Analytics /><SpeedInsights /></>}
      {ready && (choice === "unset" || opened) && (
        <aside aria-labelledby="privacy-choices-title" className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-xl border border-foreground/30 bg-background p-4 text-foreground shadow-lg max-h-[50dvh] overflow-y-auto">
          <h2 ref={heading} tabIndex={-1} id="privacy-choices-title" className="font-semibold text-lg">{t.title}</h2>
          <p className="mt-1 text-sm leading-relaxed">{t.text}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className={choiceClass} onClick={() => save("deny")}>{t.deny}</button>
            <button type="button" className={choiceClass} onClick={() => save("allow")}>{t.allow}</button>
            <Link href="/privacy" className="underline underline-offset-4 text-sm py-2">{t.policy}</Link>
          </div>
        </aside>
      )}
      <span role="status" className="sr-only">{saved ? t.saved : ""}</span>
    </PrivacyContext.Provider>
  )
}

export function PrivacySettingsButton({ locale, className }: { locale: string; className?: string }) {
  const { openPreferences } = usePrivacyPreferences()
  return <button type="button" className={className} onClick={openPreferences}>{labels[locale === "he" ? "he" : "en"].settings}</button>
}

"use client"

import { useEffect, useState } from "react"

export const displayPreferencesStorageKey = "concept-coffee-display-preferences-v1"

// null until hydrated, so motion never begins before the visitor's choice is known.
export function useMotionPreference(): boolean | null {
  const [reduced, setReduced] = useState<boolean | null>(null)

  useEffect(() => {
    const root = document.documentElement
    const systemPreference = window.matchMedia("(prefers-reduced-motion: reduce)")

    function sync() {
      let siteReduced = root.dataset.ccMotion === "true"
      if (root.dataset.ccMotion === undefined) {
        try {
          siteReduced = JSON.parse(localStorage.getItem(displayPreferencesStorageKey) || "{}")?.motion === true
        } catch { /* use the default when browser storage is unavailable */ }
      }
      setReduced(systemPreference.matches || siteReduced)
    }

    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["data-cc-motion"] })
    systemPreference.addEventListener("change", sync)
    return () => {
      observer.disconnect()
      systemPreference.removeEventListener("change", sync)
    }
  }, [])

  return reduced
}

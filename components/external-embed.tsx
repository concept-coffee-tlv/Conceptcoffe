"use client"

import { useState } from "react"
import { Link } from "@/src/i18n/navigation"

export function ExternalEmbed({ locale, type, src, externalUrl, title }: { locale: string; type: "map" | "video"; src: string; externalUrl: string; title: string }) {
  const [loaded, setLoaded] = useState(false)
  const he = locale === "he"
  const provider = type === "map" ? "Google Maps" : "YouTube"
  return loaded ? (
    <iframe src={src} title={title} width="100%" height="100%" className="h-full w-full border-0" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" allow={type === "video" ? "encrypted-media; picture-in-picture" : undefined} />
  ) : (
    <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 bg-muted/50 p-5 text-center text-foreground">
      <p className="font-semibold">{provider}</p>
      <p className="text-sm max-w-md">{he ? `טעינת התוכן תיצור חיבור ל־${provider} ועשויה להעביר נתוני חיבור ולהשתמש בעוגיות או באמצעי אחסון של השירות. ` : `Loading this content connects to ${provider}, which may receive connection data and use its own cookies or storage. `}<Link href="/privacy" className="underline underline-offset-4">{he ? "מדיניות פרטיות" : "Privacy policy"}</Link></p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => setLoaded(true)} className="rounded-md bg-primary text-primary-foreground px-4 py-2 min-h-11 font-medium">{he ? "טעינת התוכן" : "Load " + (type === "map" ? "map" : "video")}</button>
        <a href={externalUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 py-2">{he ? "פתיחה באתר החיצוני" : "Open on provider site"}</a>
      </div>
    </div>
  )
}

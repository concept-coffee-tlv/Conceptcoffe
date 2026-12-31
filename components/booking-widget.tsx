"use client"

import Script from "next/script"
import { useEffect, useRef, useState } from "react"
import { TrackedAnchor } from "@/components/tracked-anchor"
import { useTranslations } from "next-intl"
import { Link } from "@/src/i18n/navigation"
import { privacyController } from "@/lib/privacy"

const widgetScript = "https://widget.monkeybook.io/widget.js?account=695c2746b187ec242a817de4"

export function BookingWidget({ url, title, locale, workshop, fallbackLabel, minHeight = 500 }: {
  url: string
  title: string
  locale: string
  workshop: string
  fallbackLabel: string
  minHeight?: number
}) {
  const t = useTranslations("accessibility")
  const container = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const he = locale === "he"

  useEffect(() => {
    const element = container.current
    if (!element) return

    function labelFrame() {
      const iframe = element?.querySelector("iframe")
      if (iframe) iframe.title = title
    }

    labelFrame()
    const observer = new MutationObserver(labelFrame)
    observer.observe(element, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [title])

  const fallback = (
    <TrackedAnchor
      href={url}
      referrerPolicy="no-referrer"
      event="booking_link_clicked"
      properties={{ locale, workshop, destination: "monkeybook" }}
      className="font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {fallbackLabel}
    </TrackedAnchor>
  )

  return (
    <>
      <p className="mb-4 max-w-3xl mx-auto text-sm text-muted-foreground leading-relaxed text-center">
        {he ? `ההזמנות מנוהלות באמצעות Monkeybook עבור ${privacyController.he}; תשלום מקוון באמצעות Grow. הטופס נטען אוטומטית ועשוי להשתמש בעוגיות ולהעביר נתוני חיבור לספק. ` : `Bookings are managed through Monkeybook for ${privacyController.en}; online payments are processed by Grow. The form loads automatically and may use cookies or share connection data with the provider. `}
        <Link href="/privacy" className="font-medium text-foreground underline underline-offset-4">{he ? "מדיניות פרטיות" : "Privacy policy"}</Link>
      </p>
      <div className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-center text-foreground">
        {fallback}
        <Link href="/accessibility#accessibility-contact" className="font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{t("bookingAssistance")}</Link>
      </div>
      <div
        ref={container}
        className="monkeybook-widget-container"
        data-iframe-src={url}
        style={{ minHeight }}
        hidden={failed}
      />
      <Script src={widgetScript} strategy="afterInteractive" onError={() => setFailed(true)} />
      <noscript>
        <style>{".monkeybook-widget-container { display: none; }"}</style>
      </noscript>
    </>
  )
}

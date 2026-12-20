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
  const [loaded, setLoaded] = useState(false)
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
  }, [title, loaded])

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
        {he ? `ההזמנה מתבצעת באמצעות Monkeybook עבור ${privacyController.he}, ותשלום מקוון נסלק באמצעות Grow. בחירה בפתיחת ההזמנה או בטעינת הטופס תחבר אתכם לשירות חיצוני שעשוי לקבל נתוני חיבור ומזהי ביקור. מסירת פרטי ההזמנה והתשלום היא מרצונכם; הפרטים הנחוצים נדרשים לצורך ביצוע ההזמנה, התשלום, האישור והשירות. לתיאום תשלום חלופי, לסיוע בהזמנה או לבקשת עיון במידע או תיקונו ניתן לפנות אלינו בכתובת evan@concept-coffee.com. ` : `Bookings are handled through Monkeybook for ${privacyController.en}; online payments are processed by Grow. Opening the booking service or loading its form connects you to an external provider that may receive connection data and visitor identifiers. Providing booking and payment information is voluntary; necessary details are required to process the booking, payment, confirmation and service. For alternative payment arrangements, booking assistance or requests for access or correction, contact evan@concept-coffee.com. `}
        <Link href="/privacy" className="font-medium text-foreground underline underline-offset-4">{he ? "מדיניות פרטיות" : "Privacy policy"}</Link>
      </p>
      <div className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-center text-foreground">
        {fallback}
        <Link href="/accessibility#accessibility-contact" className="font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{t("bookingAssistance")}</Link>
      </div>
      {!loaded && <div className="rounded-lg border border-border p-6 text-center">
        <button type="button" className="min-h-11 px-5 py-3 rounded-md bg-primary text-primary-foreground font-semibold" onClick={() => setLoaded(true)}>{he ? "טעינת טופס ההזמנה" : "Load booking form"}</button>
      </div>}
      {loaded && <>
      <div
        ref={container}
        className="monkeybook-widget-container"
        data-iframe-src={url}
        style={{ minHeight }}
        hidden={failed}
      />
      <Script src={widgetScript} strategy="afterInteractive" onError={() => setFailed(true)} />
      </>}
      <noscript>
        <style>{".monkeybook-widget-container { display: none; }"}</style>
      </noscript>
    </>
  )
}

"use client"

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react"
import { track } from "@vercel/analytics"
import { usePrivacyPreferences } from "@/components/privacy-preferences"
import { Link } from "@/src/i18n/navigation"
import { privacyController } from "@/lib/privacy"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { sendGroupInquiry } from "@/components/audience/group-inquiry-action"
import type { GroupFormCopy } from "@/lib/audience-content"
import { contactKind, inquiryLimits, marketingConsentCopy, type InquiryStatus } from "@/lib/group-inquiry"
import type { Locale } from "@/src/i18n/routing"

const initialFields = { name: "", contact: "", participants: "", date: "", occasion: "", language: "", interest: "" }

export function GroupInquiry({ copy, locale }: { copy: GroupFormCopy; locale: Locale }) {
  const { analyticsAllowed } = usePrivacyPreferences()
  const isHebrew = locale === "he"
  const [status, submit, pending] = useActionState(sendGroupInquiry.bind(null, locale), "idle" as InquiryStatus)
  const [fields, setFields] = useState(initialFields)
  const recordedSent = useRef(false)
  const [marketingChannels, setMarketingChannels] = useState({ email: false, whatsapp: false, sms: false })
  const marketingCopy = marketingConsentCopy[isHebrew ? "he" : "en"]
  const kind = contactKind(fields.contact)
  const availableMarketingChannels = kind === "email" ? (["email"] as const) : kind === "phone" ? (["whatsapp", "sms"] as const) : []
  const selections = [
    { name: "occasion", label: copy.occasion, options: copy.occasions },
    { name: "language", label: copy.language, options: copy.languageOptions },
  ] as const

  function setField(name: keyof typeof initialFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }))
    // Moving to a different address or number must not carry a previous consent choice.
    if (name === "contact") setMarketingChannels({ email: false, whatsapp: false, sms: false })
  }

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => submit(data))
  }

  useEffect(() => {
    if (status !== "sent" || recordedSent.current) return
    recordedSent.current = true
    if (analyticsAllowed) track("group_inquiry_sent", { locale })
  }, [analyticsAllowed, locale, status])

  return (
    <>
      {status !== "sent" && (
        <form action={submit} onSubmit={submitInquiry} className="mt-5 grid gap-4" aria-describedby="inquiry-privacy-notice">
          <p id="inquiry-privacy-notice" className="text-sm text-muted-foreground leading-relaxed">
            {isHebrew ? `מסירת הפרטים ל${privacyController.he} היא מרצונכם. שם, אמצעי קשר ותיאור הפנייה נחוצים כדי שנוכל להשיב ולתאם סדנה; פרטי התכנון אינם חובה. הפרטים מועברים באמצעות Formspree לשירותי הדוא״ל שלנו לצורך טיפול בפנייה, וייתכן שיישמרו או יעובדו בהמשך בשירותי ניהול העסק המפורטים במדיניות הפרטיות (Google Workspace, Supabase ו־ChatGPT). הפנייה אינה הרשמה אוטומטית לדיוור שיווקי. אין לשלוח מספרי כרטיס, מידע רפואי או פרטים רגישים בטופס. ניתן לבקש לעיין במידע ולתקנו באמצעות evan@concept-coffee.com. ` : `Providing information to ${privacyController.en} is voluntary. Your name, contact information and inquiry are needed so we can reply and arrange a workshop; planning details are optional. We use Formspree and our email services to handle your request. Information may subsequently be stored or processed in the business administration services described in the privacy policy (Google Workspace, Supabase and ChatGPT). Sending an inquiry does not automatically subscribe you to marketing. Do not include card numbers, medical information or other sensitive details. You may request access or correction at evan@concept-coffee.com. `}
            <Link href="/privacy" className="font-medium text-foreground underline underline-offset-4">{isHebrew ? "מדיניות פרטיות" : "Privacy policy"}</Link>
          </p>
          <label className="grid gap-2 text-sm font-medium">
            {copy.name}
            <Input name="name" autoComplete="name" required maxLength={inquiryLimits.name} value={fields.name} onChange={(event) => setField("name", event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            {copy.contact}
            <Input
              name="contact"
              dir="auto"
              required
              maxLength={inquiryLimits.contact}
              aria-invalid={status === "invalidContact"}
              aria-describedby={status === "invalidContact" ? "group-inquiry-status" : undefined}
              value={fields.contact}
              onChange={(event) => setField("contact", event.target.value)}
            />
          </label>
          <fieldset className="min-w-0 rounded-md border border-border p-4" aria-describedby={status === "invalidPlanning" ? "group-inquiry-status" : undefined}>
            <legend className="px-1 text-sm font-semibold">{copy.planning}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-2 text-sm font-medium">
                {copy.participants}
                <Input name="participants" type="number" min={1} step={1} value={fields.participants} onChange={(event) => setField("participants", event.target.value)} />
              </label>
              <label className="grid min-w-0 gap-2 text-sm font-medium">
                {copy.date}
                <Input name="date" type="date" value={fields.date} onChange={(event) => setField("date", event.target.value)} />
              </label>
              {selections.map(({ name, label, options }) => (
                <label key={name} className="grid min-w-0 gap-2 text-sm font-medium">
                  {label}
                  <select
                    name={name}
                    value={fields[name]}
                    onChange={(event) => setField(name, event.target.value)}
                    className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm"
                  >
                    <option value="">{copy.choose}</option>
                    {Object.entries(options).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-medium">
            {copy.interest}
            <Textarea
              name="interest"
              required
              maxLength={inquiryLimits.interest}
              rows={3}
              placeholder={copy.interestHint}
              value={fields.interest}
              onChange={(event) => setField("interest", event.target.value)}
            />
          </label>
          {availableMarketingChannels.length > 0 && (
            <fieldset className="min-w-0 grid gap-3 rounded-md border border-border p-4" aria-describedby="marketing-consent-note">
              <legend className="px-1 text-sm font-semibold">{marketingCopy.title}</legend>
              {availableMarketingChannels.map((channel) => (
                <label key={channel} className="flex items-start gap-3 text-sm leading-relaxed">
                  <input
                    name={`marketing_${channel}`}
                    type="checkbox"
                    value="yes"
                    checked={marketingChannels[channel]}
                    onChange={(event) => setMarketingChannels((previous) => ({ ...previous, [channel]: event.target.checked }))}
                    className="mt-1 h-4 w-4 flex-shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  />
                  <span>{marketingCopy[channel]}</span>
                </label>
              ))}
              <p id="marketing-consent-note" className="text-xs text-muted-foreground">{marketingCopy.note}</p>
            </fieldset>
          )}
          <label hidden>
            Website
            <input name="website" autoComplete="off" tabIndex={-1} />
          </label>
          <Button type="submit" disabled={pending} className="justify-self-start">
            {pending ? copy.sending : copy.submit}
          </Button>
        </form>
      )}
      <p id="group-inquiry-status" role="status" className="mt-3 text-sm font-medium empty:mt-0">
        {status !== "idle" && !pending ? copy[status] : ""}
      </p>
    </>
  )
}

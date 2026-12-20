export const inquiryLimits = { name: 100, contact: 160, interest: 1200 } as const

export type InquiryStatus = "idle" | "sent" | "invalidContact" | "invalidFields" | "invalidPlanning" | "unavailable" | "rateLimited" | "error"

// Shared wording is stored alongside each affirmative consent record by the server.
export const marketingConsentVersion = "group-inquiry-2026-12-20-v1"
export const marketingConsentCopy = {
  en: {
    title: "Optional updates",
    email: "I agree to receive occasional promotional emails from Concept:Coffee about workshops, events and offers at the email address I have provided.",
    whatsapp: "I agree to receive occasional promotional WhatsApp messages from Concept:Coffee about workshops, events and offers at the phone number I have provided.",
    sms: "I agree to receive occasional promotional SMS messages from Concept:Coffee about workshops, events and offers at the phone number I have provided.",
    note: "Optional — not required to send your inquiry or book. You may unsubscribe at any time, free of charge.",
  },
  he: {
    title: "עדכונים לבחירתכם",
    email: "אני מסכים/ה לקבל מ־Concept:Coffee הודעות פרסומת מזדמנות בדוא״ל על סדנאות, אירועים והצעות, לכתובת הדוא״ל שמסרתי.",
    whatsapp: "אני מסכים/ה לקבל מ־Concept:Coffee הודעות פרסומת מזדמנות ב־WhatsApp על סדנאות, אירועים והצעות, למספר הטלפון שמסרתי.",
    sms: "אני מסכים/ה לקבל מ־Concept:Coffee הודעות פרסומת מזדמנות ב־SMS על סדנאות, אירועים והצעות, למספר הטלפון שמסרתי.",
    note: "אין חובה להסכים לצורך שליחת הפנייה או ביצוע הזמנה. ניתן להסיר את עצמכם מהדיוור בכל עת וללא תשלום.",
  },
} as const

export function contactKind(contact: string): "email" | "phone" | null {
  const value = contact.trim()
  if (/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value)) return "email"
  if (/^\+?[\d ().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7) return "phone"
  return null
}

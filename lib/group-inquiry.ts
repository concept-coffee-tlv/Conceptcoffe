export const inquiryLimits = { name: 100, contact: 160, interest: 1200 } as const

export type InquiryStatus = "idle" | "sent" | "invalidContact" | "invalidFields" | "invalidPlanning" | "unavailable" | "rateLimited" | "error"

export function contactKind(contact: string): "email" | "phone" | null {
  const value = contact.trim()
  if (/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value)) return "email"
  if (/^\+?[\d ().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7) return "phone"
  return null
}

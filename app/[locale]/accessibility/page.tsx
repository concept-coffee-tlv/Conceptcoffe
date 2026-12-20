import { setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageStructuredData } from "@/components/structured-data"
import { pageMetadata, type LocalePageProps } from "@/lib/seo"
import { site, studioAddress } from "@/lib/site"

export const generateMetadata = pageMetadata("/accessibility")

const copy = {
  en: {
    title: "Accessibility Statement",
    introduction: "At Concept:Coffee, we believe coffee is better when shared. We want our website, workshops and coffee experiences to be welcoming and accessible to people with disabilities.",
    websiteTitle: "Website accessibility",
    websiteIntro: "We aim to improve the accessibility of our website in line with Israeli Standard 5568 and the Web Content Accessibility Guidelines (WCAG), level AA. The website already includes accessibility features such as:",
    websiteFeatures: [
      "A skip-to-content link for keyboard and assistive technology users.",
      "Structured page headings and text alternatives for many images.",
      "Hebrew and English pages with the appropriate text direction.",
      "Controls for playing and pausing the homepage background video.",
    ],
    websiteStatus: "A full accessibility audit has not yet been completed, and we do not claim that all pages and features conform to the standard. We welcome feedback about any barriers.",
    bookingTitle: "Accessible booking and assistance",
    bookingText: "Our online booking process uses Monkeybook, a third-party service. If you encounter difficulty with booking, payment, or accessing any information, please contact us directly by phone, WhatsApp or email. We will assist you with an alternative way to access the service.",
    studioTitle: "Studio and workshop accessibility",
    studioLocation: "Studio address",
    studioStatus: "We are currently confirming the physical accessibility arrangements, including the route from public transport or parking, the entrance, circulation inside the studio and restroom facilities. Please contact us before your visit if you need details about access.",
    workshopText: "Our workshops can be tailored to participants' needs. Please let us know if you need adjustments to seating, participation, the pace of demonstrations, or the way information is presented. We will discuss suitable arrangements and alternatives with you.",
    offsiteText: "For workshops at other venues, please contact us to discuss the accessibility arrangements for the specific location.",
    contactTitle: "Contact us about accessibility",
    contactName: "Evan Goel — founder and accessibility contact",
    contactText: "To report an accessibility issue, request an accommodation or ask about access to a workshop, please contact us. If possible, include the relevant page or service and describe what would help you. We will review your request and work with you to find a solution.",
    phone: "Phone",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappLink: "Message us on WhatsApp",
    updated: "Statement updated: 20 December 2026",
  },
  he: {
    title: "הצהרת נגישות",
    introduction: "ב־Concept:Coffee אנחנו מאמינים שקפה טוב יותר כשחולקים אותו. אנו שואפים להציע אתר אינטרנט, סדנאות וחוויות קפה נגישים ומזמינים גם לאנשים עם מוגבלות.",
    websiteTitle: "נגישות אתר האינטרנט",
    websiteIntro: "אנו שואפים לשפר את נגישות האתר בהתאם לתקן הישראלי ת״י 5568 ולהנחיות הנגישות לתכנים באינטרנט (WCAG), ברמה AA. באתר כבר קיימות התאמות נגישות, ובהן:",
    websiteFeatures: [
      "קישור לדילוג לתוכן הראשי עבור משתמשי מקלדת וטכנולוגיות מסייעות.",
      "כותרות מובנות ותיאורים חלופיים לחלק גדול מהתמונות.",
      "דפים בעברית ובאנגלית עם כיוון טקסט מתאים.",
      "אפשרות להפעלה ולהשהיה של סרטון הרקע בדף הבית.",
    ],
    websiteStatus: "טרם הושלמה בדיקת נגישות מלאה לאתר, ולכן איננו מצהירים שכל הדפים והפונקציות באתר עומדים בתקן. נשמח לקבל משוב על קשיי נגישות.",
    bookingTitle: "הזמנה נגישה וקבלת סיוע",
    bookingText: "מערכת ההזמנות המקוונת באתר מבוססת על שירות חיצוני של Monkeybook. אם נתקלתם בקושי בהזמנה, בתשלום או בקבלת מידע, ניתן לפנות אלינו ישירות בטלפון, בוואטסאפ או בדוא״ל. נסייע לכם לקבל את השירות בדרך חלופית.",
    studioTitle: "נגישות הסטודיו והסדנאות",
    studioLocation: "כתובת הסטודיו",
    studioStatus: "אנו בודקים כעת את הסדרי הנגישות הפיזיים, לרבות הדרך מתחנת התחבורה הציבורית או מהחניה, הכניסה, המעברים בסטודיו ומתקני השירותים. אם נדרש לכם מידע על תנאי הגישה, אנא פנו אלינו לפני ההגעה.",
    workshopText: "ניתן להתאים את הסדנאות לצורכי המשתתפים. נשמח לשוחח אתכם על התאמות בישיבה, באופן ההשתתפות, בקצב ההדגמות ובאופן הצגת המידע, ולבחון התאמות וחלופות מתאימות.",
    offsiteText: "לסדנאות המתקיימות במקומות אחרים, ניתן לפנות אלינו לבירור הסדרי הנגישות של המקום הספציפי.",
    contactTitle: "יצירת קשר בנושא נגישות",
    contactName: "אוון גואל — מייסד ואיש הקשר לנושא נגישות",
    contactText: "לדיווח על בעיית נגישות, לבקשת התאמה או לבירור נגישות לסדנה, ניתן לפנות אלינו. ככל שניתן, ציינו את העמוד או השירות הרלוונטי ואת ההתאמה הנדרשת. נבחן את הפנייה ונפעל למציאת פתרון מתאים.",
    phone: "טלפון",
    email: "דוא״ל",
    whatsapp: "וואטסאפ",
    whatsappLink: "שלחו לנו הודעה בוואטסאפ",
    updated: "עדכון ההצהרה: 20 בדצמבר 2026",
  },
} as const

const linkClass = "font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm break-words"

export default async function AccessibilityPage({ params }: LocalePageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = copy[locale === "he" ? "he" : "en"]

  return (
    <>
      <Header />
      <PageStructuredData locale={locale} path="/accessibility" />
      <main id="main-content" tabIndex={-1}>
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-secondary">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {t.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-foreground">{t.introduction}</p>
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24 space-y-12 text-foreground leading-relaxed">
          <section aria-labelledby="website-accessibility" className="space-y-4">
            <h2 id="website-accessibility" className="font-serif text-2xl md:text-3xl font-bold">{t.websiteTitle}</h2>
            <p>{t.websiteIntro}</p>
            <ul className="list-disc ps-6 space-y-2">
              {t.websiteFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <p>{t.websiteStatus}</p>
          </section>
          <section aria-labelledby="accessible-booking" className="space-y-4">
            <h2 id="accessible-booking" className="font-serif text-2xl md:text-3xl font-bold">{t.bookingTitle}</h2>
            <p>{t.bookingText}</p>
          </section>
          <section aria-labelledby="studio-accessibility" className="space-y-4">
            <h2 id="studio-accessibility" className="font-serif text-2xl md:text-3xl font-bold">{t.studioTitle}</h2>
            <p><strong>{t.studioLocation}:</strong> {studioAddress(locale)}</p>
            <p>{t.studioStatus}</p>
            <p>{t.workshopText}</p>
            <p>{t.offsiteText}</p>
          </section>
          <section aria-labelledby="accessibility-contact" className="rounded-lg bg-secondary border border-border p-6 sm:p-8 space-y-4">
            <h2 id="accessibility-contact" className="font-serif text-2xl md:text-3xl font-bold">{t.contactTitle}</h2>
            <p className="font-semibold">{t.contactName}</p>
            <p>{t.contactText}</p>
            <dl className="space-y-3">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">{t.phone}:</dt>
                <dd><a href={`tel:${site.phone}`} className={linkClass} dir="ltr">{site.phoneDisplay}</a></dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">{t.email}:</dt>
                <dd className="min-w-0"><a href={`mailto:${site.email}`} className={linkClass} dir="ltr">{site.email}</a></dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">{t.whatsapp}:</dt>
                <dd><a href={site.whatsapp} className={linkClass}>{t.whatsappLink}</a></dd>
              </div>
            </dl>
          </section>
          <p className="text-sm text-muted-foreground">{t.updated}</p>
        </div>
      </main>
      <Footer />
    </>
  )
}

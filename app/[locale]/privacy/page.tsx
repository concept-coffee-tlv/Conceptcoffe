import { setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PrivacySettingsButton } from "@/components/privacy-preferences"
import { PageStructuredData } from "@/components/structured-data"
import { pageMetadata, type LocalePageProps } from "@/lib/seo"
import { privacyController } from "@/lib/privacy"
import { site, studioAddress } from "@/lib/site"

export const generateMetadata = pageMetadata("/privacy")

const copy = {
  en: {
    title: "Privacy Policy",
    intro: "How Concept:Coffee collects, uses and protects your personal information when you visit our website, contact us, book a workshop or join our community.",
    updated: "Last reviewed: 20 December 2026",
    controller: "Who is responsible for your information",
    controllerText: "The controller of Concept:Coffee’s personal information is",
    contact: "Contact",
    rightsTitle: "Your rights and privacy requests",
    rights: [
      "Under sections 13 and 14 of Israel’s Privacy Protection Law, you may request access to information about you, and correction or deletion of information that is inaccurate, incomplete, unclear or out of date, subject to the law. You may also withdraw optional consent, stop marketing, ask to be removed from direct-marketing lists and request deletion where applicable.",
      "Contact us by email or phone to exercise these rights. We may verify your identity proportionately and retain information where needed for lawful purposes, including accounting or legal obligations. We will respond in accordance with applicable law. You may also contact the Israeli Privacy Protection Authority.",
    ],
    sections: [
      { title: "1. Information we collect and why", paragraphs: [
        "We collect the name, contact details, correspondence, booking and optional workshop planning details you provide. We use them to respond to inquiries, prepare quotes, manage workshops and community activities, provide customer service and administer the business. We retain booking confirmations, payment status, transaction references, invoicing details and refunds for business and accounting purposes.",
        "Our website providers may process IP addresses, device and browser details, request times and security logs to operate and protect the site. With your permission, optional analytics measure usage, performance and interactions. Marketing preferences and consent or withdrawal records help us respect your choices.",
        "You are not legally required to provide information simply to browse or make an inquiry. If you do not supply necessary contact, reservation or billing details, we may be unable to respond, provide the service or issue an invoice. Marketing, optional analytics, additional planning details and photography are voluntary. We process information with informed consent where required or other lawful authorization. Please do not send card numbers, passwords, medical details or other unnecessary sensitive information.",
      ]},
      { title: "2. Service providers and data sharing", paragraphs: [
        "We may share relevant information with providers to deliver our services: Monkeybook manages bookings; Grow (formerly Meshulam) processes online payments; Formspree delivers group inquiries; Google Workspace (including Gmail, Calendar and Sheets) supports communications, scheduling and CRM records; Supabase stores CRM data; Morning supports invoicing and accounting; and Vercel and Contentful support website hosting, optional measurement and content. Authorized accountants and professional advisers may receive information as needed. Other payment methods may be arranged by contacting us. We do not keep full card numbers in our own customer records.",
        "We use ChatGPT (OpenAI) for administrative tasks such as organizing inquiries, drafting replies and summarizing records. Relevant information may be processed for these purposes. Internal CRM access is restricted to the business owner. When you use WhatsApp, Instagram, maps, videos or external booking and payment pages, those providers may process data under their own policies; community participants may see profile details, numbers or messages depending on settings.",
        "We do not sell personal information as a business activity. We may disclose information when required by law or to protect rights and security. Some providers process information outside Israel; our primary Supabase database is hosted in the EU. We review relevant transfer arrangements and seek to comply with applicable Israeli privacy and international-transfer requirements.",
      ]},
      { title: "3. Cookies and website analytics", paragraphs: [
        "Essential browser storage remembers language, accessibility and privacy preferences. Vercel Web Analytics and Speed Insights are optional and off unless you enable them. You can change your choice using Privacy settings below or in the footer; declining does not prevent browsing or booking.",
        "Google Maps, embedded YouTube videos and Monkeybook booking forms load automatically on the pages where they appear and may send connection information to their providers. External providers may use cookies or their own analytics or advertising tracking; your website analytics choice does not control their services. Review their privacy options before using them.",
      ]},
      { title: "4. Marketing and community updates", paragraphs: [
        "We may send occasional offers and workshop or event updates by email, WhatsApp or SMS only where permitted by applicable law, such as with valid prior consent or where all requirements of a statutory exception are met. We treat marketing consent as separate from booking and record affirmative choices by channel. A booking or inquiry alone is not marketing consent.",
        "You can stop promotional messages at any time, free of charge, using an unsubscribe option, replying where applicable or contacting us. You can also leave an optional community group. Necessary booking, payment and service communications are separate.",
      ]},
      { title: "5. Workshop photography and children", paragraphs: [
        "We ask your permission before photographing or filming you for agreed purposes, including use on our website or social media. Permission may be verbal and participation is optional. You may withdraw permission or request removal. We may display publicly posted reviews and will consider requests to correct or remove them under applicable law. We do not operate CCTV or publish photos or videos of minors.",
        "Bookings and inquiries are intended for adults or a parent or guardian acting for a minor. We do not routinely request information directly from children. Please contact us if you believe a child’s information was collected without appropriate permission.",
      ]},
      { title: "6. Retention and security", paragraphs: [
        "We keep information while needed for business operations, customer service, accounting, tax, security, legal rights or other lawful purposes. We periodically review information that is no longer necessary; minimal opt-out records may be kept to respect your preferences. We use restricted access and appropriate technical and organizational safeguards, but no system is completely secure.",
      ]},
      { title: "7. Changes to this policy", paragraphs: [
        "We will update this policy when our practices change and provide notice or request a new choice where required by law. The current version is available on this website.",
      ]},
    ],
    settings: "Manage optional website measurement",
    settingsButton: "Privacy settings",
    authority: "Israeli Privacy Protection Authority",
  },
  he: {
    title: "מדיניות פרטיות",
    intro: "כיצד Concept:Coffee אוספת מידע אישי, משתמשת בו ומגינה עליו בעת ביקור באתר, יצירת קשר, הזמנת סדנה או הצטרפות לקהילה.",
    updated: "עדכון אחרון: 20 בדצמבר 2026",
    controller: "בעל השליטה במידע ופרטי קשר",
    controllerText: "בעל השליטה במידע האישי של Concept:Coffee הוא",
    contact: "יצירת קשר",
    rightsTitle: "זכויותיכם ופניות בנושא פרטיות",
    rights: [
      "לפי סעיפים 13 ו־14 לחוק הגנת הפרטיות, ניתן לבקש לעיין במידע אישי על אודותיכם ולתקן או למחוק מידע שאינו נכון, שלם, ברור או מעודכן, בכפוף לדין. ניתן גם לחזור מהסכמה לשימושים אופציונליים, להפסיק דיוור שיווקי, לבקש הסרה ממאגרי דיוור ישיר ולבקש מחיקה במקרים המתאימים.",
      "למימוש זכויות אלו ניתן לפנות אלינו בדוא״ל או בטלפון. ייתכן שנאמת את זהות הפונה באופן מידתי ונשמור מידע הנחוץ למטרות חוקיות, לרבות הנהלת חשבונות או חובות לפי דין. נשיב בהתאם לדין. ניתן גם לפנות לרשות להגנת הפרטיות.",
    ],
    sections: [
      { title: "1. איזה מידע נאסף ולשם מה", paragraphs: [
        "אנו אוספים את השם, פרטי הקשר, ההתכתבויות, פרטי ההזמנה ופרטי תכנון הסדנה שתבחרו למסור. המידע משמש למענה לפניות, הכנת הצעות מחיר, ניהול סדנאות ופעילות הקהילה, שירות לקוחות וניהול העסק. אנו שומרים אישורי הזמנות, סטטוס תשלום, אסמכתאות לעסקאות, פרטי חשבוניות והחזרים לצורכי העסק והנהלת חשבונות.",
        "ספקי האתר עשויים לעבד כתובות IP, פרטי מכשיר ודפדפן, מועדי בקשות ויומני אבטחה לצורך תפעול האתר והגנה עליו. בהסכמתכם, מדידה אופציונלית משמשת להבנת השימוש, ביצועי האתר ופעולות בו. העדפות שיווק ותיעוד הסכמות או ביטולן מסייעים לנו לכבד את בחירותיכם.",
        "אין חובה חוקית למסור מידע לצורך גלישה או שליחת פנייה מרצון. ללא פרטי קשר, הזמנה או חיוב נחוצים, ייתכן שלא נוכל להשיב, לספק את השירות או להוציא חשבונית. דיוור שיווקי, מדידה אופציונלית, פרטי תכנון נוספים וצילום הם לבחירתכם. עיבוד מידע נעשה בהסכמה מדעת כאשר היא נדרשת או מכוח הסמכה אחרת בדין. אין לשלוח מספרי כרטיסים, סיסמאות, מידע רפואי או מידע רגיש אחר שאינו נחוץ.",
      ]},
      { title: "2. ספקי שירות ומסירת מידע", paragraphs: [
        "מידע רלוונטי עשוי להימסר לספקים לצורך מתן השירות: Monkeybook לניהול הזמנות; Grow (לשעבר משולם) לסליקת תשלומים מקוונים; Formspree להעברת פניות קבוצתיות; Google Workspace (לרבות Gmail, יומן ו־Sheets) לתקשורת, תיאום וניהול קשרי לקוחות; Supabase לאחסון רשומות לקוחות; Morning לחשבוניות והנהלת חשבונות; ו־Vercel ו־Contentful לאחסון האתר, מדידה אופציונלית ותוכן. מידע עשוי להימסר גם לרואי חשבון וליועצים מקצועיים מורשים לפי הצורך. ניתן לפנות אלינו לתיאום אמצעי תשלום אחר. איננו שומרים מספרי כרטיסי אשראי מלאים ברשומות הלקוחות שלנו.",
        "אנו נעזרים ב־ChatGPT (OpenAI) לניהול עסקי, כגון ארגון פניות, ניסוח תשובות וסיכום רשומות. מידע רלוונטי עשוי להיות מעובד לצורך מטרות אלו. הגישה לרשומות הפנימיות של ניהול קשרי הלקוחות מוגבלת לבעל העסק. בעת שימוש ב־WhatsApp, Instagram, מפות, סרטונים ואתרי הזמנות ותשלום חיצוניים, ספקיהם עשויים לעבד מידע לפי המדיניות שלהם. חברי קהילה עשויים לראות פרטי פרופיל, מספרי טלפון או הודעות בהתאם להגדרות.",
        "איננו מוכרים מידע אישי כפעילות עסקית. ייתכן שנמסור מידע מכוח הדין או להגן על זכויות ואבטחה. חלק מהספקים מעבדים מידע מחוץ לישראל; מאגר Supabase הראשי שלנו מתארח באיחוד האירופי. אנו בוחנים את ההסדרים הרלוונטיים להעברת מידע ושואפים לעמוד בדיני הפרטיות והעברת המידע החלים בישראל.",
      ]},
      { title: "3. עוגיות ומדידת שימוש באתר", paragraphs: [
        "אחסון חיוני בדפדפן משמש לשמירת העדפות שפה, נגישות ופרטיות. Vercel Web Analytics ו־Speed Insights הם כלי מדידה אופציונליים, הכבויים עד שתאשרו את הפעלתם. ניתן לשנות את הבחירה בהגדרות הפרטיות שלהלן או בתחתית האתר; סירוב אינו מונע גלישה או הזמנה.",
        "מפות Google, סרטוני YouTube מוטמעים וטופסי ההזמנה של Monkeybook נטענים אוטומטית בעמודים שבהם הם מופיעים ועשויים להעביר נתוני חיבור לספקים. ספקים חיצוניים עשויים להשתמש בעוגיות או בכלי מדידה ומעקב פרסומי משלהם. בחירת המדידה באתר אינה שולטת בשירותיהם. מומלץ לבדוק את אפשרויות הפרטיות שלהם לפני השימוש.",
      ]},
      { title: "4. דיוור שיווקי ועדכוני קהילה", paragraphs: [
        "ייתכן שנשלח הצעות ועדכונים מזדמנים על סדנאות ואירועים בדוא״ל, ב־WhatsApp או ב־SMS, רק ככל שמותר לפי דין, למשל בהסכמה תקפה מראש או בהתקיים מלוא התנאים של חריג הקבוע בדין. ההסכמה לשיווק נפרדת מההזמנה, ואנו מתעדים הסכמות חיוביות לפי אמצעי הקשר. הזמנה או פנייה כשלעצמה אינה הסכמה לשיווק.",
        "ניתן להפסיק קבלת פרסומות בכל עת ללא תשלום, באמצעות אפשרות ההסרה, מענה להודעה במקרים המתאימים או פנייה אלינו. ניתן גם לעזוב קבוצת קהילה שאינה חובה. הודעות שירות נחוצות על הזמנה ותשלום נפרדות מדיוור שיווקי.",
      ]},
      { title: "5. צילום בסדנאות וקטינים", paragraphs: [
        "אנו מבקשים את הסכמתכם לפני צילום למטרות מוסכמות, לרבות שימוש באתר או ברשתות החברתיות. ההסכמה יכולה להינתן בעל פה וההשתתפות בצילום נתונה לבחירתכם. ניתן לחזור מההסכמה או לבקש הסרה. ייתכן שנציג ביקורות שפורסמו בפומבי ונבחן בקשות לתיקונן או להסרתן בהתאם לדין. אין בסטודיו מצלמות אבטחה ואיננו מפרסמים תמונות או סרטונים של קטינים.",
        "שירותי ההזמנה והפנייה מיועדים לבגירים או להורה או אפוטרופוס הפועל עבור קטין. איננו מבקשים מידע ישירות מילדים באופן שגרתי. אנא פנו אלינו אם לדעתכם נאסף מידע על ילד ללא הרשאה מתאימה.",
      ]},
      { title: "6. שמירת המידע ואבטחתו", paragraphs: [
        "אנו שומרים מידע כל עוד הוא נחוץ לניהול העסק, שירות לקוחות, חשבונאות, מס, אבטחה, הגנה על זכויות משפטיות או מטרות חוקיות אחרות. אנו בוחנים מעת לעת מידע שאינו נחוץ עוד; ניתן לשמור תיעוד סירוב מינימלי כדי לכבד את בחירותיכם. אנו מגבילים גישה ונוקטים אמצעים טכניים וארגוניים מתאימים, אך אין מערכת המאובטחת לחלוטין.",
      ]},
      { title: "7. עדכונים למדיניות", paragraphs: [
        "נעדכן מדיניות זו כאשר דרכי הטיפול במידע משתנות, ונמסור הודעה או נבקש בחירה מחודשת לפי דרישות הדין. הנוסח העדכני זמין באתר.",
      ]},
    ],
    settings: "ניהול בחירת המדידה באתר",
    settingsButton: "הגדרות פרטיות",
    authority: "הרשות להגנת הפרטיות",
  },
}
const linkClass = "font-medium underline underline-offset-4 text-foreground break-words"

export default async function PrivacyPage({ params }: LocalePageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const lang = locale === "he" ? "he" : "en"
  const t = copy[lang]
  return (
    <>
      <Header />
      <PageStructuredData locale={locale} path="/privacy" />
      <main id="main-content" tabIndex={-1}>
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-secondary">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground">{t.title}</h1>
            <p className="mt-6 text-lg leading-relaxed">{t.intro}</p>
            <p className="mt-4 text-sm text-muted-foreground">{t.updated}</p>
          </div>
        </section>
        <div className="mx-auto max-w-3xl px-6 py-12 lg:py-20 space-y-10 text-foreground leading-relaxed">
          <section className="space-y-3" aria-labelledby="privacy-controller">
            <h2 id="privacy-controller" className="font-serif text-2xl font-bold">{t.controller}</h2>
            <p>{t.controllerText}: <strong>{privacyController[lang]}</strong>.</p>
            <p>{studioAddress(locale)}, {lang === "he" ? "ישראל" : "Israel"}</p>
            <p>{t.contact}: <a href={`mailto:${site.email}`} className={linkClass} dir="ltr">{site.email}</a> · <a href={`tel:${site.phone}`} className={linkClass} dir="ltr">{site.phoneDisplay}</a></p>
          </section>
          {t.sections.map((section, i) => (
            <section key={section.title} aria-labelledby={`privacy-section-${i}`} className="space-y-3">
              <h2 id={`privacy-section-${i}`} className="font-serif text-2xl font-bold">{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <p className="text-sm">
            {lang === "he" ? "למידע נוסף על אופן עיבוד פרטי התשלום בידי Grow, ראו את " : "For more information about how Grow processes payment information, see its "}
            <a href="https://grow.business/privacy-policy/" className={linkClass}>{lang === "he" ? "מדיניות הפרטיות של Grow" : "privacy policy"}</a>.
          </p>
          <section aria-labelledby="privacy-settings" className="space-y-3 rounded-lg border border-border bg-secondary p-5">
            <h2 id="privacy-settings" className="font-serif text-2xl font-bold">{t.settings}</h2>
            <PrivacySettingsButton locale={locale} className="rounded-md bg-primary px-4 py-2 min-h-11 font-medium text-primary-foreground" />
          </section>
          <section aria-labelledby="privacy-rights" className="space-y-3">
            <h2 id="privacy-rights" className="font-serif text-2xl font-bold">{t.rightsTitle}</h2>
            {t.rights.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <p><a href={`mailto:${site.email}`} className={linkClass} dir="ltr">{site.email}</a> · <a href="https://www.gov.il/he/departments/the_privacy_protection_authority/govil-landing-page" rel="noopener noreferrer" className={linkClass}>{t.authority}</a></p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

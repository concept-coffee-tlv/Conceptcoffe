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
    introduction: "At Concept:Coffee, we believe coffee is better when shared. Concept:Coffee operates this website. We aim to make our digital services and coffee workshops welcoming and accessible to people with disabilities.",
    websiteTitle: "Website accessibility",
    websiteIntro: "We work to make our website accessible in accordance with the Equal Rights for Persons with Disabilities Law, 1998, the Accessibility Adjustments for Services Regulations, 2013, and Israeli Standard 5568, level AA. The following accessibility measures are implemented on the site:",
    websiteFeatures: [
      "A skip-to-content link for keyboard and assistive technology users.",
      "Structured page headings and text alternatives for many images.",
      "Hebrew and English pages with the appropriate text direction.",
      "Responsive layouts for phones, tablets and computers, with visible keyboard focus indicators.",
      "Playback controls for the homepage, corporate, community and YouTube videos. Videos play muted and repeat automatically when permitted by the browser, unless reduced motion is enabled.",
      "An alternative link to the booking service and contact options for assisted booking.",
    ],
    websiteStatus: "Our target is level AA. Full conformity has not yet been established: selected pages were checked in Chrome in November 2026 using automated WCAG 2.1 A/AA checks and keyboard testing. Other browsers and dedicated screen readers have not been comprehensively verified. We are continuing to review and improve accessibility.",
    useTitle: "Using the website",
    useText: "Chrome was used for our documented browser checks. You can move between links and controls using Tab and Shift+Tab, activate them with Enter or Space where applicable, and use Escape to close navigation menus. You can also use your browser’s built-in zoom controls. Please contact us if you encounter a difficulty with your browser or assistive technology.",
    settingsTitle: "Personalise your display",
    settingsText: "Open Accessibility settings using the accessibility icon in the website header. Adjust your display using the following options, individually or together. Use Reset settings to restore the original appearance; settings are stored in your browser when storage is available.",
    settingsFeatures: [
      "Text size up to 150%, with larger sizes also available via browser zoom.",
      "Light and dark high-contrast display, and grayscale images and videos.",
      "Increased letter, word and line spacing, a simple font and underlined links.",
      "Reduced animation and automatic video playback, including the embedded YouTube video.",
      "A larger arrow cursor and a mouse-controlled reading guide on devices with a mouse.",
    ],
    settingsLimit: "These optional tools work on our own site content and do not change third-party services or replace native keyboard and assistive-technology support. Full browser and screen-reader verification is still in progress.",
    limitationsTitle: "Known limitations and third-party services",
    limitationsText: "The booking and payment system, embedded Google Maps and other external content are provided by third parties. Their full accessibility has not been independently verified. If you have difficulty obtaining information from these services, contact us directly for the information or an alternative way to receive the service. We will update this statement when we identify significant barriers or temporary accessibility disruptions.",
    bookingTitle: "Accessible booking and assistance",
    bookingText: "Our online booking process uses Monkeybook, a third-party service. If you encounter difficulty with booking, payment, or accessing any information, please contact us directly by phone, WhatsApp or email. We will assist you with an alternative way to access the service.",
    studioTitle: "Studio and workshop accessibility",
    studioLocation: "Studio address",
    studioArrangements: [
      "The studio is on the ground floor, with step-free access from the street to the teaching area. No elevator is needed.",
      "There is room for wheelchair circulation in the teaching area. The entrance has a standard-sized doorway. The general accessibility benchmark is an 80 cm clear opening; the actual clear width of our entrance has not yet been measured.",
      "There is a restroom in the studio, but it is not wheelchair-accessible. We have not yet confirmed an alternative accessible restroom nearby.",
      "There is no dedicated parking at the studio; visitors rely on public street parking and nearby car parks. The location of accessible parking bays and the accessible route from parking or public transport have not yet been verified.",
      "Guide dogs and other service animals are welcome.",
      "Seated participation and adjusted teaching formats are available.",
      "The studio does not have dedicated hearing-assistance arrangements or equipment, such as an induction loop. Please contact us to discuss communication adjustments.",
    ],
    workshopText: "Our workshops are held by advance booking and can be tailored to participants' needs. Please let us know if you need adjustments to seating, participation, the pace of demonstrations, or the way information is presented. We will discuss suitable arrangements and alternatives with you.",
    offsiteText: "For workshops at other venues, please contact us to discuss the accessibility arrangements for the specific location.",
    contactTitle: "Contact us about accessibility",
    contactName: "Evan Goel — founder and accessibility contact",
    contactText: "To report an accessibility issue, request an accommodation or ask about access to a workshop, please contact us. If possible, include a description of the difficulty, the page link, what you tried to do, your browser and version, operating system, and any assistive technology used. These details are optional; you do not need to provide a medical diagnosis. We will review your request promptly, provide an alternative way to receive the service as soon as possible, and address reported accessibility barriers within the time required by law.",
    phone: "Phone",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappLink: "Message us on WhatsApp",
    updated: "Statement updated: 20 December 2026",
  },
  he: {
    title: "הצהרת נגישות",
    introduction: "ב־Concept:Coffee אנחנו מאמינים שקפה טוב יותר כשחולקים אותו. Concept:Coffee מפעילה את אתר האינטרנט. אנו שואפים להציע שירותים דיגיטליים, סדנאות וחוויות קפה נגישים ומזמינים גם לאנשים עם מוגבלות.",
    websiteTitle: "נגישות אתר האינטרנט",
    websiteIntro: "אנו פועלים להנגשת האתר בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח–1998, תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג–2013, ותקן ישראלי ת״י 5568, ברמה AA. באתר בוצעו בין היתר התאמות הנגישות הבאות:",
    websiteFeatures: [
      "קישור לדילוג לתוכן הראשי עבור משתמשי מקלדת וטכנולוגיות מסייעות.",
      "כותרות מובנות ותיאורים חלופיים לחלק גדול מהתמונות.",
      "דפים בעברית ובאנגלית עם כיוון טקסט מתאים.",
      "תצוגה מותאמת לטלפונים, לטאבלטים ולמחשבים, עם סימון מיקוד ברור בניווט במקלדת.",
      "פקדי הפעלה והשהיה לסרטונים בדף הבית, בדפי החברות והקהילה וב־YouTube. הסרטונים מופעלים אוטומטית ללא קול ובחזרה כאשר הדפדפן מאפשר זאת, אלא אם הופעלה הפחתת תנועה.",
      "קישור חלופי לשירות ההזמנות ואפשרות ליצירת קשר לקבלת סיוע בהזמנה.",
    ],
    websiteStatus: "רמת היעד היא AA. עמידה מלאה בתקן טרם אומתה: בנובמבר 2026 נבדקו דפים נבחרים בדפדפן Chrome באמצעות בדיקות אוטומטיות לפי WCAG 2.1 ברמות A ו־AA ובדיקות ניווט במקלדת. דפדפנים אחרים וקוראי מסך ייעודיים טרם נבדקו באופן מקיף. אנו ממשיכים לבדוק ולשפר את הנגישות.",
    useTitle: "שימוש באתר",
    useText: "בדיקות הדפדפן המתועדות נערכו ב־Chrome. ניתן לעבור בין קישורים ופקדים באמצעות Tab ו־Shift+Tab, להפעיל אותם באמצעות Enter או מקש הרווח לפי הצורך, ולסגור תפריטי ניווט באמצעות Escape. ניתן להשתמש בכלי הגדלת התצוגה של הדפדפן. אם נתקלתם בקושי בשימוש בדפדפן או בטכנולוגיה מסייעת, אנא פנו אלינו.",
    settingsTitle: "התאמה אישית של התצוגה",
    settingsText: "ניתן לפתוח את הגדרות הנגישות באמצעות סמל הנגישות בכותרת האתר. אפשר לשלב בין ההתאמות הבאות או להשתמש בכל אחת בנפרד. לחיצה על איפוס הגדרות תחזיר את התצוגה המקורית; ההגדרות נשמרות בדפדפן כאשר ניתן לשמור אותן.",
    settingsFeatures: [
      "הגדלת הטקסט עד 150%, ואפשרות להגדלה נוספת בכלי התצוגה של הדפדפן.",
      "תצוגה בניגודיות גבוהה בהירה או כהה, ותמונות וסרטונים בגוני אפור.",
      "הגדלת רווחים בין אותיות, מילים ושורות, שימוש בגופן פשוט והדגשת קישורים בקו תחתון.",
      "הפחתת אנימציות והפעלה אוטומטית של סרטונים, לרבות סרטון YouTube המוטמע.",
      "סמן חץ מוגדל וסרגל קריאה הנשלט בעכבר, במכשירים עם עכבר.",
    ],
    settingsLimit: "כלים אלה הם לבחירת המשתמש, פועלים בתוכן האתר שלנו ואינם משנים שירותים חיצוניים או מחליפים תמיכה מובנית במקלדת ובטכנולוגיות מסייעות. בדיקה מלאה בדפדפנים ובקוראי מסך טרם הושלמה.",
    limitationsTitle: "מגבלות ידועות ושירותים של צדדים שלישיים",
    limitationsText: "מערכת ההזמנות והתשלומים, מפות Google המוטמעות באתר ותכנים חיצוניים נוספים מסופקים על ידי צדדים שלישיים. נגישותם המלאה טרם אומתה בבדיקה עצמאית. אם נתקלתם בקושי בקבלת מידע או שירות באמצעותם, ניתן לפנות אלינו ישירות לקבלת המידע או לקבלת השירות בדרך חלופית. נעדכן הצהרה זו כאשר יתגלו חסמי נגישות משמעותיים או תקלות נגישות זמניות.",
    bookingTitle: "הזמנה נגישה וקבלת סיוע",
    bookingText: "מערכת ההזמנות המקוונת באתר מבוססת על שירות חיצוני של Monkeybook. אם נתקלתם בקושי בהזמנה, בתשלום או בקבלת מידע, ניתן לפנות אלינו ישירות בטלפון, בוואטסאפ או בדוא״ל. נסייע לכם לקבל את השירות בדרך חלופית.",
    studioTitle: "נגישות הסטודיו והסדנאות",
    studioLocation: "כתובת הסטודיו",
    studioArrangements: [
      "הסטודיו נמצא בקומת הקרקע, עם גישה ללא מדרגות מהרחוב ועד אזור ההדרכה. אין צורך במעלית.",
      "באזור ההדרכה יש מרחב תנועה לכיסאות גלגלים. דלת הכניסה היא בגודל רגיל. אמת המידה הכללית לנגישות היא רוחב מעבר פנוי של 80 ס״מ; רוחב המעבר הפנוי בפועל בכניסה טרם נמדד.",
      "בסטודיו יש בית שימוש שאינו נגיש לכיסאות גלגלים. טרם אומתה חלופה נגישה בקרבת המקום.",
      "אין לסטודיו חניה ייעודית; ההגעה ברכב מבוססת על חניה ציבורית ברחוב ובחניונים סמוכים. מיקום חניות נגישות והדרך הנגישה מהחניה או מתחבורה ציבורית טרם אומתו.",
      "ניתן להגיע עם כלב נחייה או חיית שירות אחרת.",
      "ניתן להשתתף בישיבה ולהתאים את אופן ההדרכה לצורכי המשתתפים.",
      "בסטודיו אין הסדרי נגישות ייעודיים לשמיעה או ציוד עזר לשמיעה, כגון לולאת השראה. ניתן לפנות אלינו לבירור התאמות תקשורת.",
    ],
    workshopText: "הסדנאות מתקיימות בתיאום מראש וניתן להתאימן לצורכי המשתתפים. אם דרוש לכם סיוע בהגעה, בישיבה, בקצב ההדגמות או באופן הצגת המידע, ניתן לפנות אלינו כדי לבחון התאמות וחלופות מתאימות.",
    offsiteText: "לסדנאות המתקיימות במקומות אחרים, ניתן לפנות אלינו לבירור הסדרי הנגישות של המקום הספציפי.",
    contactTitle: "יצירת קשר בנושא נגישות",
    contactName: "אוון גואל — מייסד ואיש הקשר לנושא נגישות",
    contactText: "לדיווח על בעיית נגישות, לבקשת התאמה או לבירור נגישות לסדנה, ניתן לפנות אלינו. אם אפשר, ציינו תיאור של הקושי, קישור לעמוד, הפעולה שניסיתם לבצע, סוג הדפדפן וגרסתו, מערכת ההפעלה והטכנולוגיה המסייעת שבשימושכם, אם ישנה. מסירת פרטים אלה היא רשות, ואין צורך למסור אבחנה רפואית. נבחן את הפנייה בהקדם, נספק דרך חלופית לקבלת השירות בהקדם האפשרי, ונפעל לטיפול בליקויי נגישות במסגרת המועדים הקבועים בדין.",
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
          <section aria-labelledby="using-the-website" className="space-y-4">
            <h2 id="using-the-website" className="font-serif text-2xl md:text-3xl font-bold">{t.useTitle}</h2>
            <p>{t.useText}</p>
          </section>
          <section aria-labelledby="display-settings" className="space-y-4">
            <h2 id="display-settings" className="font-serif text-2xl md:text-3xl font-bold">{t.settingsTitle}</h2>
            <p>{t.settingsText}</p>
            <ul className="list-disc ps-6 space-y-2">
              {t.settingsFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <p>{t.settingsLimit}</p>
          </section>
          <section aria-labelledby="known-limitations" className="space-y-4">
            <h2 id="known-limitations" className="font-serif text-2xl md:text-3xl font-bold">{t.limitationsTitle}</h2>
            <p>{t.limitationsText}</p>
          </section>
          <section aria-labelledby="accessible-booking" className="space-y-4">
            <h2 id="accessible-booking" className="font-serif text-2xl md:text-3xl font-bold">{t.bookingTitle}</h2>
            <p>{t.bookingText}</p>
          </section>
          <section aria-labelledby="studio-accessibility" className="space-y-4">
            <h2 id="studio-accessibility" className="font-serif text-2xl md:text-3xl font-bold">{t.studioTitle}</h2>
            <p><strong>{t.studioLocation}:</strong> {studioAddress(locale)}</p>
            <ul className="list-disc ps-6 space-y-2">
              {t.studioArrangements.map((arrangement) => <li key={arrangement}>{arrangement}</li>)}
            </ul>
            <p>{t.workshopText}</p>
            <p>{t.offsiteText}</p>
          </section>
          <section aria-labelledby="accessibility-contact" className="scroll-mt-28 rounded-lg bg-secondary border border-border p-6 sm:p-8 space-y-4">
            <h2 id="accessibility-contact" className="scroll-mt-28 font-serif text-2xl md:text-3xl font-bold">{t.contactTitle}</h2>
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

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
    intro: "This policy explains how Concept:Coffee handles personal information when you visit our website, make an inquiry or booking, attend a workshop, join our community or communicate with us. We aim to collect only the information needed for the stated purposes.",
    updated: "Last reviewed: 20 December 2026",
    controller: "Who is responsible for your information",
    controllerText: "The controller of Concept:Coffee’s personal information is",
    contact: "Contact",
    rightsTitle: "Your rights and privacy requests",
    rights: [
      "Under sections 13 and 14 of the Israeli Privacy Protection Law, you may request access to personal information about you and request correction or deletion of information that is inaccurate, incomplete, unclear or out of date, subject to the law.",
      "You may ask to remove information where applicable, withdraw consent for optional uses, stop promotional communications and request removal from direct-marketing lists. We may need to retain information for separate lawful purposes such as accounting, legal obligations or disputes.",
      "Contact us by email or phone to make a request or raise a concern. We may verify your identity with proportionate information to protect your privacy and will respond in accordance with applicable law. You may also contact the Israeli Privacy Protection Authority.",
    ],
    sections: [
      { title: "What we collect and why", paragraphs: [
        "Booking and inquiries: your name, email address or telephone number, workshop or group details, your preferred date, group size, occasion, language, messages and other information you choose to provide. We use these to respond, prepare quotes, schedule and administer workshops, and communicate about your service.",
        "Transactions: workshop reservations are managed through Monkeybook and online payments are processed by Grow (formerly Meshulam). You may contact Concept:Coffee to arrange another payment method. We process booking confirmations, payment status, transaction references, invoicing details, payer information when needed and refunds. We do not keep full payment card numbers in our own customer records. Please do not send card numbers, passwords, medical details or unnecessary sensitive information in messages or inquiry forms.",
        "Website and technology: hosting services may process connection information such as IP address, browser and device details, request time and security logs to deliver the site and prevent abuse. If you choose optional analytics, we measure website usage, performance and interactions such as booking-link clicks. These events are not intended to include your name, contact details or inquiry text.",
        "Community and communications: information you provide when contacting us, joining a community or signing up for updates, including your contact details, preferences and marketing consent or refusal records. We use these to administer the community, reply, and communicate as permitted.",
        "Workshops and media: we ask for your permission, which may be given verbally, to photograph or film you for agreed purposes and to use the agreed images or videos on our website or social channels. Participation in photography is optional. We do not publish photographs or videos of minors. We may also display publicly posted reviews. Contact us if you wish to withdraw photo permission or request that a review or image be removed or corrected; we will consider your request in accordance with applicable law. We do not operate CCTV at our studio.",
      ]},
      { title: "Providing information is your choice", paragraphs: [
        "You are not required by law to provide us with information just to browse the website or send a voluntary inquiry. Some contact and booking details are necessary to answer your request, make a reservation, process a payment or issue a legally required invoice. If you do not provide the necessary information, we may be unable to complete that service. Other planning information, marketing choices, optional analytics and photography participation are voluntary and not a condition of attending a workshop.",
        "We process personal information for the purposes explained here on the basis of your informed agreement where required, or another authorization under applicable law. We do not treat a request for a quote or booking as automatic agreement to unrelated marketing.",
      ]},
      { title: "Who receives information", paragraphs: [
        "We may share relevant information with providers that help us operate our business, for applicable service and lawful purposes. This includes Vercel (website hosting, infrastructure, optional Web Analytics and Speed Insights), Monkeybook (workshop bookings and confirmations), Grow (online payment processing, transaction and refund information), Formspree (group inquiry delivery), Google Workspace, including Gmail, Calendar and Google Sheets (communications, scheduling and business records), Supabase (customer relationship management and storage), Morning (invoices and accounting), and authorized accounting or professional advisers.",
        "We also use ChatGPT (OpenAI) to assist with administrative work, such as organizing inquiries and business records, preparing replies and summarizing relevant information. Relevant customer information may be processed through this service for these purposes. Access to our internal customer relationship records is limited to the business owner; providers may process information as needed for the services described here.",
        "Contentful supplies blog content and images. When you choose to load a map or video, visit an external booking or payment page, or use WhatsApp or Instagram, the relevant provider may receive connection information and process the information you provide under its own policies. Community group participants may be able to see your profile, number or messages, depending on the group's and your settings.",
        "We may disclose information to comply with applicable law, a valid legal request, or to protect rights and security. We do not sell customer personal information as a business activity. An external provider may have its own purposes and technologies; review its privacy choices before using it.",
      ]},
      { title: "Cookies, browser storage and optional measurements", paragraphs: [
        "Essential browser technologies may be used to remember your language, accessibility and privacy preferences or keep the website and booking services functioning. Accessibility and privacy preferences are stored locally in your browser when available.",
        "Our optional measurement tools are Vercel Web Analytics and Speed Insights. Vercel describes Web Analytics as cookie-free, with a daily request-derived identifier, and Speed Insights as measuring page performance without reconstructing individual browsing sessions. We offer a choice to enable these measurements or continue without them; the website and booking links work either way.",
        "Maps, embedded videos and the Monkeybook booking form are loaded when you choose to open them. External providers may use their own cookies, device identifiers or analytics and have separate settings. Your website measurement choice does not control external providers after you choose to connect to them. We do not currently configure an advertising pixel on the Concept:Coffee website or in our Monkeybook account. External booking and payment providers may operate their own tracking technologies, including for advertising, under their respective policies.",
        "Use Privacy settings below or in the website footer to change your optional measurement choice. You can also manage cookies and local storage in your browser. Refusing optional measurement does not prevent you from visiting the site or booking.",
      ]},
      { title: "Promotional messages and community updates", paragraphs: [
        "We may use contact details for occasional workshop offers, events or updates, including invitations to past customers, only where permitted by applicable law (for example, with valid prior consent or where all requirements of a statutory exception are met). An optional marketing choice on our group inquiry form is separate from submission of the inquiry. We record the wording, date, source and contact method of an affirmative choice. Service messages about a booking, inquiry, payment or cancellation are separate from promotion.",
        "You can refuse or stop promotional messages at any time at no charge, using the unsubscribe option, replying to the message where applicable, contacting us directly or leaving an optional group. Opting out of marketing does not affect necessary service communication. You may also request removal from direct-marketing lists under applicable law.",
      ]},
      { title: "International processing", paragraphs: [
        "Some website, communications, booking and administrative providers may process or store information outside Israel. Such transfers must comply with applicable Israeli privacy and international-transfer rules; we review the relevant arrangements with providers and seek to limit information to what the service requires. Foreign laws may differ from Israeli law.",
      ]},
      { title: "How long information is kept", paragraphs: [
        "Retention depends on the type of information, the purposes for which it is processed and applicable legal obligations. Booking and inquiry history, correspondence and transaction records may be retained as needed for business administration, customer service, accounting and tax recordkeeping, legal rights or disputes, security and lawful communications. We periodically review whether information still needs to be retained in accordance with applicable law. Minimal opt-out records may be retained to avoid sending unwanted marketing.",
      ]},
      { title: "Security", paragraphs: [
        "We aim to protect personal information through appropriate technical and organizational safeguards and restricted access, in accordance with applicable requirements. No system is completely secure. Please do not send sensitive information through ordinary email or messaging unless we have agreed an appropriate way to receive it.",
      ]},
      { title: "Children and workshop participants", paragraphs: [
        "Our website booking and inquiry services are intended for adults or a parent or guardian acting for a minor. We do not routinely request information directly from children. If a parent or guardian believes we have collected a child's information without appropriate permission, please contact us. We do not publish photographs or videos of minors.",
      ]},
      { title: "Updates to this policy", paragraphs: [
        "We will update this page when our services, providers or practices change and give notice or request a new choice where required. The most recent version is available on this website.",
      ]},
    ],
    settings: "Manage optional website measurement",
    settingsButton: "Privacy settings",
    authority: "Israeli Privacy Protection Authority",
  },
  he: {
    title: "מדיניות פרטיות",
    intro: "מדיניות זו מסבירה כיצד Concept:Coffee מטפלת במידע אישי בעת ביקור באתר, שליחת פנייה, ביצוע הזמנה, השתתפות בסדנה, הצטרפות לקהילה או יצירת קשר איתנו. אנו שואפים לאסוף רק את המידע הנחוץ למטרות המפורטות.",
    updated: "עדכון אחרון: 20 בדצמבר 2026",
    controller: "בעל השליטה במידע ופרטי קשר",
    controllerText: "בעל השליטה במידע האישי של Concept:Coffee הוא",
    contact: "יצירת קשר",
    rightsTitle: "זכויותיכם ופניות בנושא פרטיות",
    rights: [
      "לפי סעיפים 13 ו־14 לחוק הגנת הפרטיות, ניתן לבקש לעיין במידע אישי על אודותיכם ולבקש לתקן או למחוק מידע שאינו נכון, שלם, ברור או מעודכן, בכפוף להוראות הדין.",
      "ניתן לבקש מחיקה במקרים שבהם הדין מאפשר זאת, לחזור מהסכמה לשימושים שאינם חובה, להפסיק קבלת פרסומות ולבקש הסרה ממאגרי דיוור ישיר. ייתכן שעלינו לשמור מידע למטרות חוקיות אחרות, למשל ניהול חשבונות, חובות לפי דין או בירור מחלוקות.",
      "להגשת בקשה או להעלאת חשש בנושא פרטיות ניתן לפנות בדוא״ל או בטלפון. ייתכן שנידרש לאמת את זהות הפונה באופן מידתי כדי להגן על המידע. נשיב בהתאם להוראות הדין. ניתן גם לפנות לרשות להגנת הפרטיות.",
    ],
    sections: [
      { title: "איזה מידע נאסף ולשם מה", paragraphs: [
        "פניות והזמנות: שם, כתובת דוא״ל או מספר טלפון, פרטי הסדנה או הקבוצה, תאריך מועדף, מספר משתתפים, סוג האירוע, שפה, תוכן הפנייה ומידע נוסף שתבחרו למסור. המידע משמש למענה, הצעות מחיר, תיאום וניהול הסדנאות ותקשורת הנוגעת לשירות.",
        "עסקאות: הזמנות לסדנאות מנוהלות באמצעות Monkeybook, ותשלומים מקוונים נסלקים באמצעות Grow (לשעבר משולם). ניתן לפנות אל Concept:Coffee לתיאום אמצעי תשלום חלופי. אנו מעבדים אישורי הזמנה, סטטוס תשלום, אסמכתאות לעסקה, פרטי חשבוניות, פרטי משלם לפי הצורך והחזרים. איננו שומרים מספרי כרטיסי אשראי מלאים ברשומות הלקוחות שלנו. אין לשלוח מספרי כרטיסים, סיסמאות, מידע רפואי או מידע רגיש שאינו נחוץ בהודעות או בטופסי פנייה.",
        "אתר וטכנולוגיה: שירותי האחסון עשויים לעבד נתוני חיבור, כגון כתובת IP, סוג מכשיר ודפדפן, מועד הבקשה ויומני אבטחה לצורך הפעלת האתר ומניעת שימוש לרעה. אם תבחרו לאפשר מדידה אופציונלית, נמדוד שימוש באתר, ביצועים ופעולות כגון לחיצה על קישור להזמנה; מדידות אלה אינן מיועדות לכלול שם, פרטי קשר או תוכן פנייה.",
        "קהילה ותקשורת: פרטים שתמסרו בעת יצירת קשר, הצטרפות לקהילה או הרשמה לעדכונים, לרבות פרטי קשר, העדפות ותיעוד הסכמות או סירוב לקבלת דיוור. המידע משמש לניהול הקהילה, למענה ולתקשורת המותרת לפי דין.",
        "סדנאות ותיעוד: אנו מבקשים את הסכמתכם, שניתן לתת בעל פה, לצלם אתכם למטרות המוסכמות ולהשתמש בתמונות או בסרטונים המוסכמים באתר או ברשתות החברתיות. השתתפות בצילום היא לבחירתכם. איננו מפרסמים תמונות או סרטונים של קטינים. ייתכן שנציג ביקורות שפורסמו בפומבי. ניתן לפנות אלינו כדי לחזור מהסכמה לצילום או לבקש הסרה או תיקון של תמונה או ביקורת; נבחן את הבקשה בהתאם לדין. בסטודיו שלנו אין מצלמות אבטחה.",
      ]},
      { title: "מסירת מידע נתונה לבחירתכם", paragraphs: [
        "אין חובה חוקית למסור לנו מידע לצורך גלישה או פנייה מרצון. פרטי קשר והזמנה מסוימים נחוצים כדי לענות לפנייה, לבצע הזמנה או תשלום ולהוציא חשבונית הנדרשת לפי דין. ללא הפרטים הנחוצים ייתכן שלא נוכל לספק את השירות המבוקש. פרטי תכנון נוספים, דיוור שיווקי, מדידה אופציונלית והשתתפות בצילום הם לבחירתכם ואינם תנאי להשתתפות בסדנה.",
        "עיבוד המידע נעשה למטרות המפורטות כאן, על בסיס הסכמה מדעת כאשר היא נדרשת או מכוח הסמכה אחרת בדין החל. שליחת פנייה או הזמנה אינה כשלעצמה הסכמה לשיווק שאינו קשור לשירות.",
      ]},
      { title: "למי המידע עשוי להימסר", paragraphs: [
        "ניתן למסור מידע רלוונטי לספקים המסייעים בהפעלת העסק, לצורך השירות והמטרות המותרות לפי דין. בכלל זה Vercel (אחסון האתר, תשתית, מדידת שימוש וביצועים אופציונלית), Monkeybook (הזמנת סדנאות ואישורים), Grow (סליקת תשלומים מקוונים, פרטי עסקאות והחזרים), Formspree (העברת פניות קבוצתיות), Google Workspace לרבות Gmail, יומן Google ו־Google Sheets (תקשורת, תיאום וניהול רשומות עסקיות), Supabase (ניהול קשרי לקוחות ואחסון מידע), Morning (חשבוניות והנהלת חשבונות) ויועצים מקצועיים או חשבונאיים מורשים.",
        "אנו נעזרים גם ב־ChatGPT (OpenAI) לצורך ניהול עסקי, למשל ארגון פניות ורשומות עסקיות, הכנת תשובות וסיכום מידע רלוונטי. מידע רלוונטי של לקוחות עשוי להיות מעובד באמצעות שירות זה למטרות אלו. הגישה לרשומות הפנימיות לניהול קשרי לקוחות מוגבלת לבעל העסק; ספקים עשויים לעבד מידע ככל שנדרש לצורך השירותים המתוארים כאן.",
        "Contentful מספקת תכני בלוג ותמונות. אם תבחרו לטעון מפה או סרטון, לפתוח אתר הזמנות או תשלום חיצוני או להשתמש ב־WhatsApp או Instagram, הספק הרלוונטי עשוי לקבל נתוני חיבור ולעבד את המידע שתמסרו בהתאם למדיניות שלו. חברי קבוצות קהילה עשויים לראות את הפרופיל, מספר הטלפון או ההודעות שלכם, לפי הגדרות הקבוצה והגדרותיכם.",
        "ייתכן שנמסור מידע כאשר הדבר נדרש לפי דין, בעקבות דרישה חוקית תקפה או לצורך הגנה על זכויות ואבטחה. איננו מוכרים מידע אישי של לקוחות כפעילות עסקית. לספק חיצוני עשויות להיות מטרות וטכנולוגיות משלו; מומלץ לעיין בהגדרות הפרטיות שלו לפני השימוש בו.",
      ]},
      { title: "עוגיות, אחסון בדפדפן ומדידה אופציונלית", paragraphs: [
        "ניתן להשתמש באמצעים חיוניים בדפדפן לשמירת שפה, העדפות נגישות ופרטיות, ולהפעלת האתר ושירותי ההזמנות. העדפות נגישות ופרטיות נשמרות מקומית בדפדפן כאשר הדבר מתאפשר.",
        "כלי המדידה האופציונליים שלנו הם Vercel Web Analytics ו־Speed Insights. לפי Vercel, כלי מדידת השימוש פועל ללא עוגיות באמצעות מזהה יומי הנגזר מהבקשה, וכלי מדידת הביצועים אינו משחזר רצף גלישה של אדם מסוים. תוכלו לאפשר מדידה או להמשיך בלעדיה; האתר וקישורי ההזמנה זמינים בכל מקרה.",
        "מפות, סרטונים מוטמעים וטופס Monkeybook נטענים לפי בחירתכם. ספקים חיצוניים עשויים להשתמש בעוגיות, מזהי מכשירים או כלי מדידה משלהם ובהגדרות נפרדות. בחירת המדידה באתר אינה שולטת בספקים חיצוניים לאחר שתבחרו להתחבר אליהם. איננו מגדירים כעת פיקסל פרסומי באתר Concept:Coffee או בחשבון Monkeybook שלנו. ספקי ההזמנות והתשלומים החיצוניים עשויים להפעיל טכנולוגיות מעקב משלהם, לרבות לצורכי פרסום, לפי המדיניות שלהם.",
        "באפשרותכם לשנות את בחירת המדידה באמצעות הגדרות הפרטיות שלהלן או בתחתית האתר. ניתן לנהל עוגיות ואחסון גם בהגדרות הדפדפן. סירוב למדידה אופציונלית אינו מונע גלישה או הזמנה.",
      ]},
      { title: "דיוור שיווקי ועדכוני קהילה", paragraphs: [
        "ייתכן שנשתמש בפרטי קשר לצורך הצעות סדנאות, אירועים ועדכונים מזדמנים, לרבות פניות ללקוחות עבר, רק ככל שמותר לפי הדין החל (לדוגמה, לאחר הסכמה תקפה מראש או בהתקיים מלוא התנאים של חריג הקבוע בדין). הבחירה האופציונלית לקבלת דיוור שיווקי בטופס הפנייה הקבוצתית נפרדת משליחת הפנייה. אנו מתעדים את נוסח ההסכמה, מועד מסירתה, המקור ואמצעי הקשר בעת בחירה חיובית. הודעות שירות בנוגע להזמנה, לפנייה, לתשלום או לביטול נפרדות מדיוור שיווקי.",
        "ניתן לסרב לקבל דיוור שיווקי או להפסיקו בכל עת ללא תשלום, באמצעות אפשרות הסרה, מענה להודעה במקרים המתאימים, פנייה ישירה אלינו או עזיבת קבוצה שאינה חובה. הסרה מדיוור אינה פוגעת בקבלת הודעות נחוצות לשירות. ניתן גם לבקש הסרה ממאגרי דיוור ישיר בהתאם לדין.",
      ]},
      { title: "עיבוד מידע מחוץ לישראל", paragraphs: [
        "חלק מספקי האתר, התקשורת, ההזמנות והניהול עשויים לעבד או לשמור מידע מחוץ לישראל. על העברות אלו לעמוד בדיני הפרטיות ובהוראות העברת המידע החלים בישראל; אנו בוחנים את ההסדרים עם הספקים ושואפים להגביל את המידע לדרוש לשירות. דיני המדינות הזרות עשויים להיות שונים מהדין הישראלי.",
      ]},
      { title: "שמירת המידע", paragraphs: [
        "משך שמירת המידע תלוי בסוג המידע, במטרות העיבוד ובחובות החלות לפי דין. היסטוריית הזמנות ופניות, התכתבויות ורשומות עסקאות עשויות להישמר לפי הצורך לצורכי ניהול עסקי, שירות לקוחות, ניהול חשבונות ומס, הגנה על זכויות משפטיות או טיפול במחלוקות, אבטחה ותקשורת המותרת לפי דין. אנו בוחנים מעת לעת אם עדיין נדרש לשמור את המידע, בהתאם לדין החל. ייתכן שנשמור תיעוד סירוב מינימלי כדי להימנע ממשלוח דיוור שאינו רצוי.",
      ]},
      { title: "אבטחת מידע", paragraphs: [
        "אנו שואפים להגן על המידע האישי באמצעות אמצעים טכניים וארגוניים מתאימים והגבלת גישה, בהתאם לדרישות החלות. אין מערכת המאובטחת לחלוטין. אין לשלוח מידע רגיש בדוא״ל רגיל או בהודעות, אלא לאחר שתואמה דרך מתאימה למסירתו.",
      ]},
      { title: "קטינים ומשתתפים בסדנאות", paragraphs: [
        "שירותי ההזמנה והפנייה באתר מיועדים לבגירים או להורה או אפוטרופוס הפועל עבור קטין. איננו מבקשים באופן שגרתי מידע ישירות מילדים. הורה או אפוטרופוס הסבור שנאסף מידע על ילדו ללא הרשאה מתאימה מוזמן לפנות אלינו. איננו מפרסמים תמונות או סרטונים של קטינים.",
      ]},
      { title: "עדכונים למדיניות זו", paragraphs: [
        "נעדכן עמוד זה בעקבות שינויים בשירותים, בספקים או בדרכי הטיפול במידע, ונמסור הודעה או נבקש הסכמה מחודשת לפי הצורך ובהתאם לדין. הנוסח העדכני זמין באתר.",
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

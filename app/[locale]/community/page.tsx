import { PageStructuredData } from "@/components/structured-data"
import { pageMetadata, type LocalePageProps } from "@/lib/seo"
import { BookingWidget } from "@/components/booking-widget"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/src/i18n/navigation"

export const generateMetadata = pageMetadata("/community")

export default async function CommunityPage({ params }: LocalePageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("communityPage")
  const tBooking = await getTranslations("accessibility")
  const monkeybookUrl = `https://app.monkeybook.io/order/695c2746b187ec242a817de4/695c2746b187ec242a817de3/6a4148a809b1c4079682c65b?language=${locale}`

  return (
    <>
      <Header />
      <PageStructuredData locale={locale} path="/community" />
      <main id="main-content" tabIndex={-1}>
        <section className="pt-28 pb-8 lg:pt-32 lg:pb-12 bg-background">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left side - Text content */}
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-accent mb-4">
                  {t("eyebrow")}
                </p>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  {t("title")}
                </h1>
                <div className="mt-8 space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>{t("paragraph1")}</p>
                  <p>{t("paragraph2")}</p>
                  <p className="text-foreground font-medium">{t("paragraph3")}</p>
                </div>
                <div className="mt-10 text-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                  >
                    <a href="https://chat.whatsapp.com/FyXHxTZL0DN5bhYPdcQ8Qh" target="_blank" rel="noopener noreferrer">
                      {t("cta")}
                    </a>
                  </Button>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{locale === "he" ? "הצטרפות לקבוצת WhatsApp היא לבחירתכם. בהתאם להגדרות הקבוצה, משתתפים אחרים עשויים לראות את מספר הטלפון, פרופיל או הודעות שלכם. ניתן לעזוב את הקבוצה בכל עת. " : "Joining the WhatsApp group is optional. Other participants may be able to see your phone number, profile or messages depending on group settings. You can leave at any time. "}<Link href="/privacy" className="text-foreground underline underline-offset-4">{locale === "he" ? "מדיניות פרטיות" : "Privacy policy"}</Link></p>
                </div>
              </div>

              {/* Right side - Video */}
              <div className="rounded-xl overflow-hidden max-w-[320px] mx-auto">
                <video
                  controls
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-auto"
                >
                  <source src="/videos/community.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-12">
            <div className="text-center mb-10">
              <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">
                {t("eventsEyebrow")}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                {t("eventsTitle")}
              </h2>
            </div>

            <BookingWidget
              url={monkeybookUrl}
              title={t("eventsTitle")}
              locale={locale}
              workshop="community"
              fallbackLabel={tBooking("openBooking")}
              minHeight={560}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

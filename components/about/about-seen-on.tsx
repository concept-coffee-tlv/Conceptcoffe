import { useLocale, useTranslations } from "next-intl"
import { ExternalEmbed } from "@/components/external-embed"

export function AboutSeenOn() {
  const t = useTranslations("aboutPage")
  const locale = useLocale()

  return (
    <section className="pt-8 pb-16 lg:pt-12 lg:pb-20 bg-secondary">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="text-center mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-4">{t("asSeenOn")}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            {t("featuredIn")}
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="aspect-video rounded-xl overflow-hidden">
            <ExternalEmbed locale={locale} type="video" src="https://www.youtube-nocookie.com/embed/_KsJNgBFJPw" externalUrl="https://www.youtube.com/watch?v=_KsJNgBFJPw" title={locale === "he" ? "Concept:Coffee בתקשורת" : "Concept:Coffee featured video"} />
          </div>
        </div>
      </div>
    </section>
  )
}

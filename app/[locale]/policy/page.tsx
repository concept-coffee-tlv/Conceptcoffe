import { pageMetadata, type LocalePageProps } from "@/lib/seo"
import { setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Link } from "@/src/i18n/navigation"

export const generateMetadata = pageMetadata("/policy")

export default async function PolicyPage({ params }: LocalePageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} lang="en" dir="ltr">
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-secondary">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Policies
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <div className="max-w-3xl mx-auto space-y-16">

              {/* Section 1: Booking & Cancellation Policy */}
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Booking & Cancellation Policy
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Booking:</h3>
                    <p>All workshops must be booked in advance through the Concept:Coffee website. Payment is required at the time of booking to secure your spot.</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Cancellations & Reschedules:</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Cancel up to 48 hours in advance for a full refund.</li>
                      <li>Cancel up to 24 hours in advance to reschedule your booking for another date.</li>
                      <li>Less than 24 hours? No refunds will be issued.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">No-Shows:</h3>
                    <p>If you miss your workshop without notice, your payment will be forfeited.</p>
                    <p>Want to rebook? You can do so for a 50₪ rebooking fee.</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Transfers:</h3>
                    <p>Can&#39;t make it? You&#39;re welcome to transfer your booking to a friend—just let us know in advance.</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Minimum Attendance:</h3>
                    <p>Each workshop requires a minimum of 2 participants to run. In the rare case that a session doesn&#39;t meet the minimum, we&#39;ll contact you at least 24 hours in advance to reschedule or offer a full refund. Cancelling of transactions will be done in accordance to חוק הגנת הצרכן, תשמ&quot;א-1981</p>
                  </div>

                  <p>In accordance to Israeli credit card laws you must be 18 years of age or older to purchase (not to attend) the workshops.</p>

                  <p>Concept:Coffee is un-responsible for direct damages due to use of our services/products purchased through the site.</p>

                  <p>Online workshop bookings are provided through Monkeybook and online payments are processed by Grow. Please contact us to discuss other payment arrangements. See our <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link> for information about personal information and service providers.</p>
                </div>
              </div>

              {/* Section 2: Supply & Delivery Policy */}
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Supply & Delivery Policy — Concept:Coffee
                </h2>
                <p className="text-sm text-muted-foreground mb-6">Last updated: Dec. 2, 2025</p>

                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Service Delivery (Workshops & Events)</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>All workshops take place on the date, time, and location listed on the website at the time of booking.</li>
                      <li>After booking, you will receive a confirmation email with full workshop details, including address and start time.</li>
                      <li>It is the participant&#39;s responsibility to arrive on time for the scheduled workshop.</li>
                      <li>If Concept:Coffee needs to reschedule a session, participants will be notified in advance and may choose between a new date or a full refund.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Delivery of Physical Products (if purchased through the site)</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Orders are shipped via a third-party courier service or available for pickup at the studio with prior coordination.</li>
                      <li>Standard delivery times are 3–7 business days, depending on location and product availability.</li>
                      <li>Delays caused by courier services, weather, holidays, or other factors outside of Concept:Coffee&#39;s control may occur.</li>
                      <li>In the event of a significant delay, we will do our best to keep you updated.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Shipping Costs</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Shipping fees (if applicable) will be shown at checkout and added to the total payment.</li>
                      <li>Free shipping or pickup options may be offered when available.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Non-Delivery & Damaged Items</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>If your order does not arrive within a reasonable timeframe, please contact us so we can investigate and assist.</li>
                      <li>If a product arrives damaged or incorrect, please send a photo and details. We will offer a replacement or refund according to our refund policy and Israeli consumer-protection law.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Privacy notice is now on the dedicated bilingual page. */}
              <div id="privacy-policy" className="space-y-3">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Privacy Policy</h2>
                <p className="text-muted-foreground">Read our dedicated <Link href="/privacy" className="text-foreground font-medium underline underline-offset-4">Privacy Policy</Link> for information about what we collect, who receives it, your choices and your rights. Available in Hebrew and English.</p>
                {locale === "he" && <p lang="he" dir="rtl"><Link href="/privacy" className="text-foreground font-medium underline underline-offset-4">למדיניות הפרטיות בעברית</Link></p>}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

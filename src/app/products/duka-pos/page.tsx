import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { DUKA_TIERS, DUKA_DEMO_EVENT, DUKA_YOUTUBE, SITE } from "@/lib/site";
import { CalButton } from "@/components/cal-button";
import { Frame } from "@/components/frame";
import {
  Badge,
  Button,
  Check,
  Eyebrow,
  Section,
} from "@/components/ui/primitives";
import { PageHero } from "@/components/page-hero";
import { HowItWorks, type HowStep } from "@/components/how-it-works";
import { YouTubeVideo } from "@/components/youtube-video";

export const metadata: Metadata = pageMeta(
  "/products/duka-pos",
  "POS System for Shops in Kenya — Duka POS",
  "Duka POS is a point of sale system for Kenyan shops: works offline, takes M-PESA and chases debts automatically. From KES 2,999/month. Book a free demo.",
);

const HOW: HowStep[] = [
  {
    title: "Ring up a sale in a few taps",
    body: "Tap items into the cart, hit charge and pick how the customer paid: cash, M-PESA, Airtel Money or card. Add their phone number if you want the sale on their record.",
    src: "/brand/how/duka-sale.jpg",
    alt: "Duka POS payment screen with a cart total of KES 2,090 and Cash, M-PESA, Airtel and Card options",
    width: 1030,
    height: 792,
  },
  {
    title: "See the day's numbers as they happen",
    body: "Sales, orders, profit and what customers owe, for today, this week or any range. Best sellers and the payment split sit underneath.",
    src: "/brand/how/duka-dashboard.jpg",
    alt: "Duka POS dashboard showing today's sales, orders, profit, money owed, an hourly sales chart and best sellers",
    width: 1030,
    height: 792,
  },
  {
    title: "Know who owes you, and remind them",
    body: "Every unpaid sale lands on the debts list with how long it has been owing. Send a reminder in one tap, or let Duka POS remind them on WhatsApp automatically.",
    src: "/brand/how/duka-debts.jpg",
    alt: "Duka POS debts and reminders page listing a customer tab of KES 9,500 with Remind and Record pay buttons",
    width: 1030,
    height: 520,
  },
];

const V = DUKA_YOUTUBE.setupVideo;

export default function DukaPosPage() {
  return (
    <>
      <PageHero
        eyebrow={<Badge tone="live">Live now</Badge>}
        title="The shop keeps selling when the network doesn&apos;t"
        intro={
          <p>
            Duka POS is retail point of sale built for how shops here actually run.
            Offline when the connection drops, M-PESA when it doesn&apos;t, and debt
            reminders that chase customers so you don&apos;t have to.
          </p>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <CalButton event={DUKA_DEMO_EVENT} variant="accent">
            Book a demo
          </CalButton>
          <Button href="#pricing" variant="ghost">
            See pricing
          </Button>
        </div>
        <p className="mt-4 text-[13.5px] text-ink-3">
          From KES 2,999 a month. The demo is free, with no commitment.
        </p>
        <p className="mt-6 text-[15px] text-ink-2">
          Running a shop in Nairobi?{" "}
          <Link href="/pos-system-nairobi" className="font-semibold text-accent-ink underline underline-offset-4">
            See how Duka POS works for Nairobi shops
          </Link>
        </p>
      </PageHero>

      <Section tone="white" className="pt-6">
        <Frame
          src="/brand/products-duka.jpg"
          alt="A shop assistant taking payment at the counter with a point of sale screen"
          priority
          className="w-full rounded-[28px] sm:aspect-[21/9]"
        />
      </Section>

      <Section tone="white" className="pt-0">
        <HowItWorks
          title="See Duka POS at work"
          intro="Real screens from the live app, taken from a demo bar and restaurant. The sales and customers in them are sample data."
          host="dukapos.shop"
          steps={HOW}
        />
      </Section>

      <Section tone="white" className="pt-0">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div className="max-w-[46ch]">
            <Eyebrow>Watch</Eyebrow>
            <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
              Set up Duka POS in two minutes
            </h2>
            <p className="mt-4 text-[17px] text-ink-2">
              A short walkthrough from the Duka POS team. More guides and tips
              for running your shop are on our YouTube channel.
            </p>
            <div className="mt-6">
              <Button href={DUKA_YOUTUBE.channel} variant="ghost">
                Duka POS on YouTube
              </Button>
            </div>
          </div>
          <YouTubeVideo id={V.id} title={V.title} />
        </div>
      </Section>

      <Section tone="white" className="pt-0">
        <div id="pricing" className="max-w-[62ch] scroll-mt-28">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
            Four tiers, priced in shillings
          </h2>
          <p className="mt-4 text-[17px] text-ink-2">
            Per month. Book a demo and we&apos;ll help you pick the tier that
            matches your shop today. Moving up later takes a click.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DUKA_TIERS.map((t) => (
            <div
              key={t.name}
              className={`lg flex flex-col gap-4 rounded-[28px] p-6 ${
                t.featured ? "ring-2 ring-duka/60" : ""
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[21px] font-semibold">{t.name}</h3>
                  {t.featured && (
                    <span className="label rounded-full bg-duka-tint px-2 py-0.5 text-duka-deep">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[13px] italic text-ink-3">
                  {t.swahili}
                </p>
              </div>

              <p className="tnum font-display text-[27px] leading-none text-ink">
                {t.priceLabel}
                {t.price !== null && (
                  <span className="font-body text-[13.5px] font-normal text-ink-3">
                    /mo
                  </span>
                )}
              </p>

              <p className="text-[14.5px] leading-snug text-ink-2">{t.blurb}</p>

              <ul className="flex flex-col gap-2">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[14px] text-ink-2">
                    <Check />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4">
                {t.cta.kind === "demo" ? (
                  <CalButton
                    event={DUKA_DEMO_EVENT}
                    variant={t.featured ? "accent" : "ghost"}
                    className="w-full"
                  >
                    {t.cta.label}
                  </CalButton>
                ) : (
                  <Button
                    href="/contact?interest=duka-pos"
                    variant="primary"
                    className="w-full"
                  >
                    {t.cta.label}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[13.5px] text-ink-3">
          Prices in Kenyan shillings, per month. Enterprise is quoted per
          business — shops, warehouses and integrations all change the number.
        </p>
      </Section>

      <Section tone="mist" className="pt-0">
        <div className="lg mx-auto flex max-w-[760px] flex-col items-center gap-6 rounded-[32px] px-6 py-12 text-center sm:px-12">
          <h2 className="text-[clamp(26px,3.2vw,38px)] leading-[1.1]">
            Not sure which tier fits?
          </h2>
          <p className="text-[16.5px] text-ink-2">
            Tell us how many shops and staff you have and we&apos;ll tell you
            straight, including if Starter is all you need for now.
          </p>
          <Button href="/contact?interest=duka-pos" variant="accent">
            Ask us
          </Button>
        </div>
      </Section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Duka POS",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web, Android, iOS, Windows, macOS",
              url: `${SITE.url}/products/duka-pos`,
              publisher: { "@id": `${SITE.url}/#organization` },
              sameAs: ["https://dukapos.shop", DUKA_YOUTUBE.channel],
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "KES",
                lowPrice: 2999,
                highPrice: 12999,
                offerCount: 3,
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              name: V.title,
              description: V.description,
              thumbnailUrl: [`https://i.ytimg.com/vi/${V.id}/maxresdefault.jpg`],
              uploadDate: V.uploadDate,
              duration: V.duration,
              contentUrl: `https://www.youtube.com/watch?v=${V.id}`,
              embedUrl: `https://www.youtube.com/embed/${V.id}`,
              publisher: { "@id": `${SITE.url}/#organization` },
            },
          ]),
        }}
      />
    </>
  );
}

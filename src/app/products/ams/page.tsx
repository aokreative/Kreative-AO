import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { AMS_INCLUDED, AMS_LAUNCH_LABEL, AMS_TIERS, AMS_DEMO_EVENT } from "@/lib/site";
import { CalButton } from "@/components/cal-button";
import { Badge, Button, Check, Eyebrow, Section } from "@/components/ui/primitives";
import { Frame } from "@/components/frame";
import { PageHero } from "@/components/page-hero";
import { HowItWorks, type HowStep } from "@/components/how-it-works";

export const metadata: Metadata = pageMeta(
  "/products/ams",
  "Insurance Agency Management System",
  "Policies, renewals, receipts and commission tracking for insurance agencies and brokerages. From KES 3,500 a month. Book a demo.",
);

const PROBLEMS = [
  "Policy records living in three spreadsheets and one person's memory",
  "Renewals missed because nothing chased them",
  "Commission reconciliation done by hand, monthly, badly",
  "No single view of which clients are actually profitable",
];

const STEPS = [
  {
    step: "01",
    title: "Book a demo",
    body: "Pick a time that suits you. It's a video call, and you can bring whoever runs policies and renewals.",
  },
  {
    step: "02",
    title: "See it with your workflow",
    body: "We walk through the system using the way your agency actually works, and answer the awkward questions.",
  },
  {
    step: "03",
    title: "Pick a plan and start",
    body: "Choose the plan that fits the size of your agency and we get your team set up on it.",
  },
];

const HOW: HowStep[] = [
  {
    title: "Open the day on one dashboard",
    body: "Premium in force, commission collected this month, renewals coming up and overdue commissions, the moment you sign in. Top clients by premium sit underneath.",
    src: "/brand/how/ams-dashboard.jpg",
    alt: "AMS dashboard showing commission collected this month, premium in force, active policies and top clients",
    width: 1268,
    height: 792,
  },
  {
    title: "Record every policy once",
    body: "Client, insurer, product line, premium and commission rate go in once. AMS works out the expected commission and the renewal date for you.",
    src: "/brand/how/ams-policies.jpg",
    alt: "AMS policies list with policy numbers, clients, insurers, premiums and expected commission",
    width: 1268,
    height: 792,
  },
  {
    title: "Work the renewals pipeline",
    body: "Every expiring policy lands in the pipeline with the client's number and the agent who owns it. Move it from to contact, to quoted, to renewed or lost.",
    src: "/brand/how/ams-renewals.jpg",
    alt: "AMS renewals pipeline listing policies expiring in the next weeks, with agent and days left",
    width: 1268,
    height: 792,
  },
  {
    title: "Match commission to what insurers paid",
    body: "Record what each insurer paid and AMS marks the commission received. What's still owed shows up as overdue, sorted by age.",
    src: "/brand/how/ams-commissions.jpg",
    alt: "AMS commissions page with total expected, total received, overdue amount and collection rate",
    width: 1268,
    height: 792,
  },
];

export default function AmsPage() {
  return (
    <>
      <PageHero
        eyebrow={<Badge tone="live">Live now</Badge>}
        title="One system for the agency, instead of five spreadsheets"
        intro={
          <p>
            An Agency Management System for insurance agencies and brokerages:
            clients, policies, renewals, receipts and commissions in one place.
            Live since {AMS_LAUNCH_LABEL}.
          </p>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <CalButton event={AMS_DEMO_EVENT} variant="accent">
            Book a demo
          </CalButton>
          <Button href="#pricing" variant="ghost">
            See pricing
          </Button>
        </div>
        <p className="mt-4 text-[13.5px] text-ink-3">
          Plans from KES 3,500 a month. The demo is free, with no commitment.
        </p>
      </PageHero>

      <Section tone="white" className="pt-6">
        <Frame
          src="/brand/products-ams.jpg"
          alt="An agency manager working through policies and renewals on a laptop"
          priority
          className="w-full rounded-[28px] sm:aspect-[21/9]"
        />
      </Section>

      <Section tone="white" className="pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="lg rounded-[28px] p-8">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="mt-3 text-[28px] leading-tight">
              What we keep hearing from agencies
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex gap-3 text-[15.5px] text-ink-2">
                  <Check />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg rounded-[28px] p-8">
            <Eyebrow>What it does</Eyebrow>
            <h2 className="mt-3 text-[28px] leading-tight">
              Included in every plan
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {AMS_INCLUDED.map((p) => (
                <li key={p} className="flex gap-3 text-[15.5px] text-ink-2">
                  <Check />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" className="pt-0">
        <HowItWorks
          title="See what a day in AMS looks like"
          intro="Four screens your team will use every week, taken from the live app. The clients, policies and payments in them are sample data."
          host="amshub.app"
          steps={HOW}
        />
      </Section>

      <Section tone="white" className="pt-0">
        <div id="pricing" className="max-w-[62ch] scroll-mt-28">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
            Four plans, priced in shillings
          </h2>
          <p className="mt-4 text-[17px] text-ink-2">
            Per month. Every plan has every feature; they differ only in how
            many people and policies they cover.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AMS_TIERS.map((t) => (
            <div key={t.name} className="lg flex flex-col gap-4 rounded-[28px] p-6">
              <h3 className="text-[21px] font-semibold">{t.name}</h3>
              <p className="tnum font-display text-[27px] leading-none text-ink">
                {t.priceLabel}
                <span className="font-body text-[13.5px] font-normal text-ink-3">/mo</span>
              </p>
              <p className="text-[14.5px] leading-snug text-ink-2">{t.bestFor}</p>
              <ul className="flex flex-col gap-2">
                {t.limits.map((l) => (
                  <li key={l} className="flex gap-2.5 text-[14px] text-ink-2">
                    <Check />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <CalButton event={AMS_DEMO_EVENT} variant="ghost" className="w-full">
                  Book a demo
                </CalButton>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[13.5px] text-ink-3">
          Billed monthly in Kenyan shillings through Paystack (M-Pesa or card).
          Card payments in other currencies are converted by your bank.
        </p>
      </Section>

      <Section tone="white" className="pt-0">
        <div className="max-w-[62ch]">
          <Eyebrow>Getting started</Eyebrow>
          <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
            From first call to running on it
          </h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.step} className="lg flex flex-col gap-3 rounded-[28px] p-7">
              <span className="label tnum text-ink-3">{s.step}</span>
              <h3 className="text-[21px] font-semibold">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <CalButton event={AMS_DEMO_EVENT} variant="accent">
            Book a demo
          </CalButton>
          <Button href="/contact?interest=ams" variant="ghost">
            Ask us a question
          </Button>
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { AMS_LAUNCH_LABEL, amsDemoLink } from "@/lib/site";
import { Badge, Button, Check, Eyebrow, Section } from "@/components/ui/primitives";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = pageMeta(
  "/products/ams",
  "Insurance Agency Management System",
  "Policy administration, renewals, claims and commission tracking for insurance agencies and brokerages. Live now: book a demo.",
);

const PROBLEMS = [
  "Policy records living in three spreadsheets and one person's memory",
  "Renewals missed because nothing chased them",
  "Commission reconciliation done by hand, monthly, badly",
  "No single view of which clients are actually profitable",
];

const FEATURES = [
  "Central policy and client register",
  "Automated renewal reminders to staff and clients",
  "Commission tracking and reconciliation",
  "Claims logging and status tracking",
  "Reporting for principals and underwriters",
  "Role-based access for agents and admin staff",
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
    title: "Get set up",
    body: "If it fits, we agree pricing for your agency and get your team set up on it.",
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
            policies, renewals, claims and commissions in one place. Live since{" "}
            {AMS_LAUNCH_LABEL}.
          </p>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={amsDemoLink()} variant="accent" external>
            Book a demo
          </Button>
          <Button href="/contact?interest=ams" variant="ghost">
            Ask us a question
          </Button>
        </div>
        <p className="mt-4 text-[13.5px] text-ink-3">
          Free, no commitment. Pricing depends on the size of your agency, and
          we&apos;ll go through it on the call.
        </p>
      </PageHero>

      <Section tone="white">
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
              Everything the agency runs on, in one place
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {FEATURES.map((p) => (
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
        <div className="mt-10">
          <Button href={amsDemoLink()} variant="accent" external>
            Book a demo
          </Button>
        </div>
      </Section>
    </>
  );
}

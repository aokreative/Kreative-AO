import Link from "next/link";
﻿import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PRODUCTS, AMS_DEMO_EVENT, DUKA_DEMO_EVENT } from "@/lib/site";
import { CalButton } from "@/components/cal-button";
import { Badge, Button, Section } from "@/components/ui/primitives";
import { Frame } from "@/components/frame";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = pageMeta(
  "/products",
  "Software Products: Duka POS & AMS",
  "Software A&O Kreative builds and runs: Duka POS for retail, and an Agency Management System for insurance agencies. Both live today.",
);

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Software we own, not just software we ship"
        intro={
          <p>
            Two products in market, both live today: one for shops, one for
            insurance agencies. Book a demo of either.
          </p>
        }
      />

      <Section tone="white" className="pt-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {PRODUCTS.map((p, i) => {
            const imgSrc = p.slug === "duka-pos" ? "/brand/products-duka.jpg" : "/brand/products-ams.jpg";
            const isFirst = i === 0;
            return (
              <div
                key={p.slug}
                className={`card glass flex flex-col overflow-hidden bg-surface ${
                  isFirst ? "md:col-span-12 md:flex-row" : "md:col-span-11 md:col-start-2 md:flex-row-reverse"
                }`}
              >
                <div className={`md:w-[45%] shrink-0 border-b md:border-b-0 ${isFirst ? "md:border-r" : "md:border-l"} border-line-soft`}>
                  <Frame src={imgSrc} alt={p.name} className="w-full h-full" />
                </div>
                <div className="flex flex-col gap-5 p-8 flex-grow">
                  <div className="flex justify-between items-start gap-4 flex-wrap">
                    <div>
                      <Badge tone={p.status === "live" ? "live" : "building"}>
                        {p.statusLabel}
                      </Badge>
                      <h2 className="mt-4 text-[27px] leading-tight">{p.name}</h2>
                      <p className="mt-3 text-[16px] text-ink-2">{p.summary}</p>
                      <p className="label mt-4 text-ink-3">{p.audience}</p>
                    </div>
                  </div>
                  <div className="mt-auto pt-2 flex flex-wrap gap-3">
                    {p.slug === "duka-pos" ? (
                      <>
                        <CalButton event={DUKA_DEMO_EVENT} variant="accent">
                          Book a demo
                        </CalButton>
                        <Button href={p.href} variant="ghost">
                          See what it does
                        </Button>
                      </>
                    ) : (
                      <>
                        <CalButton event={AMS_DEMO_EVENT} variant="accent">
                          Book a demo
                        </CalButton>
                        <Button href={p.href} variant="ghost">
                          See what it does
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          
          <div className="card glass md:col-span-8 md:col-start-3 flex flex-col md:flex-row overflow-hidden bg-surface">
            <div className="md:w-[45%] shrink-0 border-b md:border-b-0 md:border-r border-line-soft">
              <Frame src="/brand/skyline.jpg" alt="Internal software" className="w-full h-full" />
            </div>
            <div className="flex flex-col gap-5 p-8 flex-grow justify-center">
              <p className="text-[15px] text-ink-2">
                We also run our own CRM in production. It isn&apos;t for sale — it
                exists because we needed it — but it is a fair sample of what our{" "}
                <Link className="text-accent-ink underline underline-offset-4" href="/services/ai-automation">
                  software team
                </Link>{" "}
                builds when the client is us.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

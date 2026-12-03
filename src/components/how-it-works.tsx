import Image from "next/image";
import { Eyebrow } from "@/components/ui/primitives";

export type HowStep = {
  title: string;
  body: string;
  /** A real screen from the product, filled with sample data. */
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A screenshot inside a light browser frame, so it reads as a real app screen. */
function AppShot({ step, host }: { step: HowStep; host: string }) {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_24px_60px_-28px_rgba(20,20,40,0.35)]">
      <div className="flex items-center gap-2 border-b border-black/5 bg-surface-2 px-4 py-2.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-black/15" />
        <span className="size-2.5 rounded-full bg-black/15" />
        <span className="size-2.5 rounded-full bg-black/15" />
        <span className="ml-3 truncate rounded-full bg-white px-3 py-0.5 text-[11.5px] text-ink-3">{host}</span>
      </div>
      <Image
        src={step.src}
        alt={step.alt}
        width={step.width}
        height={step.height}
        sizes="(min-width: 1024px) 720px, 100vw"
        className="block h-auto w-full"
      />
    </figure>
  );
}

export function HowItWorks({
  eyebrow = "How it works",
  title,
  intro,
  host,
  steps,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  host: string;
  steps: HowStep[];
}) {
  return (
    <div>
      <div className="max-w-[62ch]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-[clamp(26px,3.4vw,38px)] leading-tight">{title}</h2>
        {intro && <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{intro}</p>}
      </div>
      <ol className="mt-12 flex flex-col gap-14 sm:gap-20">
        {steps.map((s, i) => (
          <li
            key={s.src}
            className={`grid items-center gap-6 lg:gap-12 ${
              i % 2
                ? "lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]"
                : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]"
            }`}
          >
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="tnum font-display text-[15px] text-accent-ink">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[22px] leading-snug">{s.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{s.body}</p>
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}>
              <AppShot step={s} host={host} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

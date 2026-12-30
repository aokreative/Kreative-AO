import { Hero, WorkList, AmsNote, JournalList, Closing } from "@/components/home/home-sections";
import { Statement } from "@/components/home/statement";
import { ServiceIndex } from "@/components/home/service-index";
import { DukaStory } from "@/components/home/duka-story";
import { markSvg } from "@/components/new-year/mark";
import { FORCED, inSeason } from "@/components/new-year/season";
import { NewYearWelcome } from "@/components/new-year/welcome";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Rebuilt hourly so the New Year surprise leaves on its own date.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      {inSeason(FORCED) && <NewYearWelcome mark={markSvg()} />}
      <Hero />
      <Statement />
      <ServiceIndex />
      <DukaStory />
      <AmsNote />
      <WorkList />
      <JournalList />
      <Closing />
    </>
  );
}

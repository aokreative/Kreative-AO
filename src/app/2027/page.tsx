import { pageMeta } from "@/lib/seo";
import { markSvg } from "@/components/new-year/mark";
import { Surprise } from "@/components/new-year/surprise";
import "@/components/new-year/new-year.css";

export const metadata = {
  ...pageMeta(
    "/2027",
    "Happy New Year",
    "A little New Year surprise from A&O Kreative. Press, hold and see what happens.",
    { url: "/brand/2027.jpg", alt: "2027 drawn in golden fingerprint lines, with fireworks" },
  ),
  // Seasonal page, shared by link: keep it out of search results.
  robots: { index: false, follow: true },
};

export default function NewYearPage() {
  return <Surprise mark={markSvg()} />;
}

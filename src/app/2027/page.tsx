import fs from "node:fs";
import path from "node:path";
import { pageMeta } from "@/lib/seo";
import { Surprise } from "./surprise";
import "./2027.css";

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

/** The A&O fingerprint, coloured by CSS so it can turn gold. */
function markSvg() {
  return fs
    .readFileSync(path.join(process.cwd(), "public/brand/aok-mark-reverse.svg"), "utf8")
    .replace(' role="img" aria-label="A&amp;O Kreative"', ' aria-hidden="true" focusable="false"')
    .replace(/<defs>.*?<\/defs>/, "")
    .replace(/fill="(#EFE4CF|url\(#s\))"/g, 'fill="currentColor"');
}

export default function NewYearPage() {
  return <Surprise mark={markSvg()} />;
}

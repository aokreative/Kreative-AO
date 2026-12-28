import fs from "node:fs";
import path from "node:path";
import Link from "next/link";

const FROM = Date.parse("2026-12-30T00:00:00+03:00");
const UNTIL = Date.parse("2027-01-11T00:00:00+03:00");

function mark() {
  return fs
    .readFileSync(path.join(process.cwd(), "public/brand/aok-mark-reverse.svg"), "utf8")
    .replace(' role="img" aria-label="A&amp;O Kreative"', ' aria-hidden="true" focusable="false" width="100%" height="100%"')
    .replace(/<defs>.*?<\/defs>/, "")
    .replace(/fill="(#EFE4CF|url\(#s\))"/g, 'fill="currentColor"');
}

function showing() {
  if (process.env.VERCEL_ENV === "preview" || process.env.SHOW_NEW_YEAR === "1") return true;
  const now = Date.now();
  return now >= FROM && now < UNTIL;
}

/** The way in to /2027. On the home page from 30 December to 10 January
    (Nairobi time) only; preview builds always show it. */
export function NewYearNote() {
  if (!showing()) return null;
  return (
    <Link
      href="/2027"
      className="mt-6 inline-flex min-h-[52px] items-center gap-3 rounded-full bg-midnight py-2 pl-4 pr-6 text-[16px] font-semibold text-white shadow-e2 transition-colors hover:bg-harbour"
    >
      <span className="block h-[24px] w-[36px] text-gilt" dangerouslySetInnerHTML={{ __html: mark() }} />
      Open your 2027 surprise
    </Link>
  );
}

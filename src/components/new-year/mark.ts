import fs from "node:fs";
import path from "node:path";

/** The A&O fingerprint, coloured by CSS so it can turn gold. */
export function markSvg() {
  return fs
    .readFileSync(path.join(process.cwd(), "public/brand/aok-mark-reverse.svg"), "utf8")
    .replace(' role="img" aria-label="A&amp;O Kreative"', ' aria-hidden="true" focusable="false"')
    .replace(/<defs>.*?<\/defs>/, "")
    .replace(/fill="(#EFE4CF|url\(#s\))"/g, 'fill="currentColor"');
}

"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { getCalApi } from "@calcom/embed-react";
import { buttonClass, type ButtonVariant } from "@/components/ui/primitives";
import { calLink } from "@/lib/site";

type CalApi = Awaited<ReturnType<typeof getCalApi>>;

let calReady: Promise<CalApi> | null = null;

/** Load Cal's embed script once per page and give it the site's colours. */
function loadCal() {
  if (!calReady) {
    calReady = getCalApi().then((cal) => {
      const root = document.documentElement;
      const dark =
        root.dataset.theme === "dark" ||
        (!root.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
      cal("ui", {
        theme: dark ? "dark" : "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "var(--color-teal)" },
          dark: { "cal-brand": "var(--color-orange-lift)" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      return cal;
    });
    calReady.catch(() => {
      calReady = null;
    });
  }
  return calReady;
}

/**
 * A button that opens the Cal.com scheduler in a popup on this site, so the
 * visitor books without leaving it. It is a real link to the Cal.com page
 * underneath: without JavaScript it opens that page in a new tab, and if
 * the embed script can't load, the click falls back to that page.
 */
export function CalButton({
  event,
  children,
  variant = "primary",
  className = "",
}: {
  /** Cal.com event slug, e.g. "discovery-call". */
  event: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  const cal = useRef<CalApi | null>(null);
  const link = calLink(event);
  const href = `https://cal.com/${link}`;

  const warm = () => {
    loadCal()
      .then((api) => {
        cal.current = api;
      })
      .catch(() => {});
  };

  useEffect(() => {
    // Fetch the small embed script once the page settles, so the first click
    // opens the popup straight away. The calendar itself loads on click.
    // Idle callbacks can be held back for a long time, hence the timeout.
    const id = window.setTimeout(warm, 1200);
    return () => window.clearTimeout(id);
  }, []);

  const open = (api: CalApi) =>
    api("modal", { calLink: link, config: { layout: "month_view" } });

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let ctrl/cmd/shift-click open the Cal.com page in a new tab as usual.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (cal.current) {
      open(cal.current);
      return;
    }
    // Still loading: give it a few seconds, then fall back to the Cal.com
    // page in this tab so the visitor can always book.
    const fallback = window.setTimeout(() => {
      window.location.href = href;
    }, 4000);
    loadCal()
      .then((api) => {
        window.clearTimeout(fallback);
        cal.current = api;
        open(api);
      })
      .catch(() => {
        window.clearTimeout(fallback);
        window.location.href = href;
      });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      onPointerEnter={warm}
      onFocus={warm}
      className={buttonClass(variant, className)}
    >
      {children}
    </a>
  );
}

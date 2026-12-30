"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Surprise } from "./surprise";
import "./new-year.css";

// Opened, or not, by NEW_YEAR_GATE before the page first painted.
const subscribe = () => () => {};
const isOpen = () => document.documentElement.dataset.ny === "open";

/** The surprise, laid over the home page on arrival. */
export function NewYearWelcome({ mark }: { mark: string }) {
  const [state, setState] = useState<"open" | "leaving" | "gone">("open");
  const open = useSyncExternalStore(subscribe, isOpen, () => true);
  const gate = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !gate.current) return;
    // Keep keyboards and screen readers out of the page underneath.
    const behind = [
      ...document.querySelectorAll<HTMLElement>("body > a, body > header, body > footer, [data-floating]"),
      ...Array.from(gate.current.parentElement?.children ?? []).filter((el): el is HTMLElement => el !== gate.current),
    ];
    behind.forEach((el) => (el.inert = true));
    return () => behind.forEach((el) => (el.inert = false));
  }, [open]);

  if (!open || state === "gone") return null;
  return (
    <div
      ref={gate}
      className="ny27-gate"
      data-leaving={state === "leaving" || undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year from A&O Kreative"
    >
      <Surprise
        mark={mark}
        onEnter={() => {
          setState("leaving");
          setTimeout(() => {
            document.documentElement.dataset.ny = "seen";
            setState("gone");
          }, 600);
        }}
      />
    </div>
  );
}

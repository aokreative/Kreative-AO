"use client";

import { useEffect, useRef } from "react";

/**
 * The same query the CSS uses to hide the native arrow and to show the round
 * cursor (globals.css). Keep them identical: if the arrow were hidden while
 * the round cursor was not shown, the visitor would have no cursor at all.
 */
const CURSOR_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 901px)";

/**
 * Round follower cursor: a small dot that tracks the pointer exactly and a
 * larger ring that trails it with easing and swells over links and buttons.
 * Only on a mouse or trackpad in a window wider than 900px, and never when
 * the visitor prefers reduced motion. It switches on and off as the window
 * is resized, so the native arrow comes back whenever the round one can't
 * be shown. Touch devices keep their normal behaviour.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const root = document.documentElement;
    const fit = window.matchMedia(CURSOR_QUERY);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;
    let shown = false;
    let active = false;

    const show = () => {
      if (shown) return;
      shown = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };
    const hide = () => {
      shown = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    // The ring eases after the pointer, then the loop sleeps once it has
    // caught up, so a still mouse costs nothing. pointermove wakes it.
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      if (Math.abs(mx - rx) < 0.1 && Math.abs(my - ry) < 0.1) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      if (!shown) {
        // Coming back in: jump the ring to the pointer instead of sweeping
        // across the screen from wherever it was left.
        rx = mx;
        ry = my;
        ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      show();
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onOver = (e: Event) => {
      const el = e.target as Element | null;
      const hit = el?.closest?.("a, button, [role='button'], [data-cursor]") as Element | null;
      if (hit) {
        ring.classList.add("is-grow");
        label.textContent = hit.getAttribute("data-cursor") || "";
      } else {
        ring.classList.remove("is-grow");
        label.textContent = "";
      }
    };

    // relatedTarget is null when the pointer leaves this page: out of the
    // window, or into an iframe such as the Cal.com booking calendar, which
    // draws its own cursor. Hide ours there rather than leave it frozen.
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) hide();
    };

    const start = () => {
      if (active) return;
      active = true;
      root.classList.add("has-cursor");
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      document.addEventListener("pointerout", onOut, { passive: true });
      window.addEventListener("blur", hide);
    };

    const stop = () => {
      if (!active) return;
      active = false;
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", hide);
      cancelAnimationFrame(raf);
      raf = 0;
      hide();
    };

    const sync = () => (fit.matches && !still.matches ? start() : stop());
    sync();
    fit.addEventListener("change", sync);
    still.addEventListener("change", sync);

    return () => {
      fit.removeEventListener("change", sync);
      still.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ENTER, SEEN, inSeason } from "./season";

/* Small, faint fireworks behind the page once a visitor has come through the
   surprise. They sit under every word and card, and nothing runs between
   bursts. */
const INKS = ["184,144,47", "214,160,60", "92,122,170", "206,116,70"];
const OFF = "ny27-off";
type Burst = { x: number; y: number; r: number; age: number; ink: string; tilt: number; rings: number; n: number };
const LIFE = 2.1;

export function QuietFireworks({ forced }: { forced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!inSeason(forced) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const begin = () => {
      if (!sessionStorage.getItem(OFF)) setOn(true);
    };
    try {
      if (sessionStorage.getItem(SEEN)) begin();
    } catch {
      return; // storage blocked: leave the site as it is
    }
    window.addEventListener(ENTER, begin);
    return () => window.removeEventListener(ENTER, begin);
  }, [forced]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!on || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let count = 0;
    let bursts: Burst[] = [];
    let timer: ReturnType<typeof setTimeout>;

    const size = () => {
      const k = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * k;
      canvas.height = h * k;
      ctx.setTransform(k, 0, 0, k, 0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const b of bursts) {
        b.age += dt;
        const t = b.age / LIFE;
        if (t >= 1) continue;
        const open = 1 - Math.pow(1 - t, 3.2);
        const tail = Math.max(0.02, 0.2 * (1 - t));
        ctx.strokeStyle = `rgba(${b.ink},${0.62 * Math.min(1, (1 - t) * 1.8)})`;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        for (let ring = 1; ring <= b.rings; ring++) {
          const far = (ring / b.rings) * b.r;
          const n = Math.round((b.n * ring) / b.rings);
          for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 + b.tilt * ring;
            const fall = t * t * 26;
            const r1 = far * open;
            const r0 = far * Math.max(0, open - tail);
            ctx.moveTo(b.x + Math.cos(a) * r1 * 0.86, b.y + Math.sin(a) * r1 + fall);
            ctx.lineTo(b.x + Math.cos(a) * r0 * 0.86, b.y + Math.sin(a) * r0 + fall * 0.8);
          }
        }
        ctx.stroke();
      }
      bursts = bursts.filter((b) => b.age < LIFE);
      if (bursts.length) raf = requestAnimationFrame(frame);
      else {
        raf = 0;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const fire = () => {
      if (!document.hidden) {
        const small = w < 700;
        const left = count % 2 === 0;
        // Edges first: the middle belongs to the page.
        const inset = small ? 0.04 + Math.random() * 0.2 : 0.03 + Math.random() * 0.12;
        bursts.push({
          x: w * (left ? inset : 1 - inset),
          y: h * (0.16 + Math.random() * 0.6),
          r: (small ? 52 : 74) + Math.random() * (small ? 26 : 46),
          age: 0,
          ink: INKS[count % INKS.length],
          tilt: Math.random(),
          rings: 3,
          n: small ? 26 : 34,
        });
        if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      }
      count++;
      // A short flourish on the way in, then one every few seconds.
      timer = setTimeout(fire, count < 5 ? 520 : 4000 + Math.random() * 3000);
    };

    size();
    window.addEventListener("resize", size);
    timer = setTimeout(fire, 350);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-1] h-full w-full" />
      <button
        type="button"
        aria-label="Turn off the fireworks"
        title="Turn off the fireworks"
        onClick={() => {
          sessionStorage.setItem(OFF, "1");
          setOn(false);
        }}
        className="fixed bottom-4 left-4 z-30 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-white/80 text-ink-3 transition-colors hover:text-ink sm:bottom-6 sm:left-6"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M18.4 5.6l-2.9 2.9M8.5 15.5l-2.9 2.9" />
          <path d="M3 21 21 3" stroke="#fff" strokeWidth="4.5" />
          <path d="M3 21 21 3" />
        </svg>
      </button>
    </>
  );
}

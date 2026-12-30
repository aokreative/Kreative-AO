"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/logo";
import { SITE } from "@/lib/site";
import { NewYearSky } from "./fireworks";
import { ENTER, SEEN } from "./season";

const HOLD_MS = 1500;
type Stage = "print" | "launching" | "party";

/** On its own page the way on is a link home. Laid over the home page, the
    site is already underneath, so `onEnter` just lifts it away. */
export function Surprise({ mark, onEnter }: { mark: string; onEnter?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const printRef = useRef<HTMLButtonElement>(null);
  const sky = useRef<NewYearSky | null>(null);
  const frame = useRef(0);
  const charge = useRef(0);
  const holding = useRef(false);
  const keyed = useRef(false);
  const done = useRef(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const [stage, setStage] = useState<Stage>("print");
  const [tapped, setTapped] = useState(false);
  const [slipped, setSlipped] = useState(false);
  const [shared, setShared] = useState<"" | "copied" | "failed">("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine = new NewYearSky(canvas, still, () => setStage("party"));
    sky.current = engine;
    const aim = () => {
      engine.resize();
      const b = printRef.current?.getBoundingClientRect();
      if (b) engine.aim(b.left + b.width / 2, b.top + b.height / 2);
    };
    const visible = () => (document.hidden ? engine.stop() : engine.start());
    aim();
    engine.start();
    // Fetch the heavy, wide cut the numbers use before they are needed.
    document.fonts?.load('800 expanded 100px "Archivo Variable"', "2027").catch(() => {});
    window.addEventListener("resize", aim);
    document.addEventListener("visibilitychange", visible);
    return () => {
      engine.stop();
      cancelAnimationFrame(frame.current);
      window.removeEventListener("resize", aim);
      document.removeEventListener("visibilitychange", visible);
    };
  }, []);

  // Move screen readers and keyboards on to the message once it appears.
  useEffect(() => {
    if (stage === "party") titleRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const paint = useCallback(() => {
    printRef.current?.style.setProperty("--charge", charge.current.toFixed(3));
    if (sky.current) sky.current.charge = charge.current;
  }, []);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    holding.current = false;
    cancelAnimationFrame(frame.current);
    charge.current = 0;
    if (sky.current) sky.current.charge = 0;
    navigator.vibrate?.([20, 40, 60]);
    setStage("launching");
    sky.current?.launch();
  }, []);

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      charge.current = Math.max(0, Math.min(1, charge.current + (holding.current ? dt / HOLD_MS : -dt / 500)));
      paint();
      if (charge.current >= 1) return finish();
      if (holding.current || charge.current > 0) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [finish, paint]);

  const press = useCallback(() => {
    if (done.current || holding.current) return;
    holding.current = true;
    setSlipped(false);
    navigator.vibrate?.(12);
    run();
  }, [run]);

  const release = useCallback(() => {
    if (done.current || !holding.current) return;
    holding.current = false;
    setSlipped(true);
  }, []);

  const enter = () => {
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {
      // Storage blocked: they may see the surprise again, nothing worse.
    }
    window.dispatchEvent(new Event(ENTER));
    onEnter?.();
  };
  const wayOn = (className: string, label: React.ReactNode, name?: string) =>
    onEnter ? (
      <button type="button" onClick={enter} className={className} aria-label={name}>
        {label}
      </button>
    ) : (
      <Link href="/" onClick={enter} className={className} aria-label={name}>
        {label}
      </Link>
    );
  // The home page keeps its own h1.
  const Title = onEnter ? "h2" : "h1";

  const share = async () => {
    const url = `${SITE.url}/2027`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Happy New Year", text: "Happy New Year! There's a little surprise in here for you.", url });
      } catch {
        // They closed the share sheet; nothing to say.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared("copied");
    } catch {
      setShared("failed");
    }
  };

  return (
    <section
      className="ny27"
      data-stage={stage}
      onPointerDown={(e) => {
        if (stage !== "party" || (e.target as Element).closest("a,button")) return;
        setTapped(true);
        sky.current?.move(e.clientX, e.clientY);
        sky.current?.firework(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => sky.current?.move(e.clientX, e.clientY)}
      onPointerUp={(e) => e.pointerType !== "mouse" && sky.current?.move(-999, -999)}
      onPointerLeave={() => sky.current?.move(-999, -999)}
    >
      <canvas ref={canvasRef} className="ny27-sky" aria-hidden="true" />

      {wayOn("ny27-logo", <Wordmark onDark />, "A&O Kreative, go to our website")}
      {stage === "print" && wayOn("ny27-skip", "Skip to our website")}

      {stage !== "party" && (
        <div className="ny27-open">
          <Title>Put your thumb on 2027</Title>
          <button
            ref={printRef}
            type="button"
            className="ny27-print"
            aria-describedby="ny27-how"
            aria-label="Hold to open your New Year surprise"
            disabled={stage === "launching"}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              press();
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if (e.key !== " " && e.key !== "Enter") return;
              e.preventDefault();
              keyed.current = true;
              press();
            }}
            onKeyUp={() => {
              keyed.current = false;
              release();
            }}
            onBlur={release}
            // Screen readers send a plain click and can't hold, so it opens.
            onClick={(e) => e.detail === 0 && !keyed.current && finish()}
          >
            <span className="ny27-mark" dangerouslySetInnerHTML={{ __html: mark }} />
            <span className="ny27-mark ny27-mark-lit" dangerouslySetInnerHTML={{ __html: mark }} />
          </button>
          <p id="ny27-how" aria-live="polite">
            {slipped ? "Nearly. Keep holding until it's all gold." : "Press and hold the fingerprint until it turns gold."}
          </p>
        </div>
      )}

      {stage === "party" && (
        <div className="ny27-party">
          <Title ref={titleRef} tabIndex={-1}>
            Happy New Year<span className="sr-only"> 2027</span>
          </Title>
          <p>
            Whatever you&rsquo;re building in 2027, we&rsquo;re cheering for you.
            From all of us at A&amp;O Kreative.
          </p>
          <p className="ny27-tap">Tap the numbers for more fireworks</p>
          <div className="ny27-actions">
            {wayOn("ny27-home", "Go to our website")}
            <button type="button" onClick={share} className="ny27-share">
              {shared === "copied" ? "Link copied" : shared === "failed" ? "aokreative.com/2027" : "Send to a friend"}
            </button>
          </div>
          <span className="sr-only" role="status">
            {shared === "copied" ? "Link copied. Paste it to anyone." : ""}
          </span>
        </div>
      )}

      {/* Shows how: a finger tapping the numbers until the visitor does. */}
      {stage === "party" && !tapped && (
        <span className="ny27-cue" aria-hidden="true">
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
            <path d="M9 3.5a1.75 1.75 0 0 1 3.5 0V10l5 .9a2.6 2.6 0 0 1 2.1 3l-.7 4a4.2 4.2 0 0 1-4.1 3.5h-3.2a4.2 4.2 0 0 1-3.3-1.6l-3.9-4.9a1.6 1.6 0 0 1 2.4-2.1L9 14.9Z" />
          </svg>
        </span>
      )}
    </section>
  );
}

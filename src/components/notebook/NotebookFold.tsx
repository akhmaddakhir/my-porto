"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface NotebookFoldProps {
  page1: ReactNode;
  page2: ReactNode;
  page3: ReactNode;
  page4: ReactNode;
  spine?: ReactNode;
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Open 2-page 3D notebook with 4 sections (1 section per 2-page spread, 3 flips):
 * - Spread 1: Hero (top) + Spine + Blank sheet 1 (bottom)
 * - Each flip lifts the bottom blank sheet upward from the spine (origin-top, 0 -> 90deg),
 *   then unfolds its back face (the next section) onto the top half (origin-bottom, -90 -> 0deg).
 * - On mobile (< sm), stacks all 4 pages vertically for natural scrolling.
 */
export function NotebookFold({
  page1,
  page2,
  page3,
  page4,
  spine,
}: NotebookFoldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([
    null,
    null,
    null,
    null,
  ]);
  const bottomFlipRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const bottomShadowRefs = useRef<(HTMLDivElement | null)[]>([
    null,
    null,
    null,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();
    let initialized = false;
    let smoothProgress = 0;

    const computeTargetProgress = () => {
      const container = containerRef.current;
      if (!container) return 0;
      const runway = container.closest<HTMLElement>("[data-book-runway]");
      const stickyEl = container.closest<HTMLElement>("[data-book-sticky]");
      if (!runway || !stickyEl) return 0;

      const runwayRect = runway.getBoundingClientRect();
      const stickyTop =
        window.innerWidth >= 1024 ? 76 : window.innerWidth >= 640 ? 56 : 48;
      const scrollable = Math.max(
        1,
        runwayRect.height - stickyEl.offsetHeight - stickyTop,
      );
      return clamp01((stickyTop - runwayRect.top) / scrollable) * 3;
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      const container = containerRef.current;
      if (!container) return;

      const isDesktop = window.innerWidth >= 640;
      const targetProgress = computeTargetProgress();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!initialized || prefersReduced) {
        smoothProgress = targetProgress;
        initialized = true;
      } else {
        const dampingRate = isDesktop ? 9.5 : 7.5;
        const damping = 1 - Math.exp(-dampingRate * dt);
        smoothProgress = lerp(smoothProgress, targetProgress, damping);
      }

      if (!isDesktop) {
        // Mobile: top-spiral sketchbook — pages 1..3 lift cleanly upward around origin-top
        // (0deg -> 90deg) while staying fully opaque until edge-on, revealing the next page underneath.
        const activeIndex = Math.min(3, Math.floor(smoothProgress + 0.0001));

        for (let i = 0; i < 4; i++) {
          const pageEl = pageRefs.current[i];
          const shadowEl = shadowRefs.current[i];
          if (!pageEl) continue;

          if (i < 3) {
            const flipT = clamp01(smoothProgress - i);
            // Immediate lift response at scroll start on mobile (no cubic deadzone)
            const easedT = 1 - Math.pow(1 - flipT, 1.65);
            const angle = prefersReduced ? 0 : Math.min(90, easedT * 90);
            const pastHalf = prefersReduced ? flipT >= 0.5 : angle >= 89.5;

            pageEl.style.transform = `perspective(2200px) rotateX(${angle.toFixed(2)}deg)`;
            pageEl.style.opacity = pastHalf ? "0" : "1";
            pageEl.style.zIndex = String(40 - i * 10);
            pageEl.style.pointerEvents = i === activeIndex ? "auto" : "none";
          } else {
            pageEl.style.transform = "";
            pageEl.style.opacity = "1";
            pageEl.style.zIndex = "10";
            pageEl.style.pointerEvents = activeIndex === 3 ? "auto" : "none";
          }

          if (shadowEl) {
            if (i === 0) {
              shadowEl.style.opacity = "0";
            } else {
              const prevFlip = clamp01(smoothProgress - (i - 1));
              const prevEased = easeInOutCubic(prevFlip);
              const underOpacity =
                prevFlip < 0.01 || prevFlip > 0.99 ? 0 : (1 - prevEased) * 0.2;
              shadowEl.style.opacity = underOpacity.toFixed(3);
            }
          }
        }

        if (
          !prefersReduced &&
          Math.abs(targetProgress - smoothProgress) > 0.0008
        ) {
          rafId = requestAnimationFrame(renderFrame);
        }
        return;
      }

      const activeIndex = Math.min(3, Math.floor(smoothProgress + 0.0001));
      const page4Visible = smoothProgress >= 2.5;

      // Top pages: page1 sits at base (z-10); pages 2..4 unfold from -90deg -> 0deg onto top half
      for (let i = 0; i < 4; i++) {
        const pageEl = pageRefs.current[i];
        const shadowEl = shadowRefs.current[i];
        if (!pageEl) continue;

        if (i === 0) {
          pageEl.style.transform = "";
          pageEl.style.opacity = "1";
          pageEl.style.zIndex = "10";
          pageEl.style.pointerEvents = smoothProgress < 0.5 ? "auto" : "none";
          if (shadowEl) {
            const coverT = clamp01((smoothProgress - 0.5) * 2);
            shadowEl.style.opacity = (easeInOutCubic(coverT) * 0.2).toFixed(3);
          }
        } else {
          const flipT = clamp01(smoothProgress - (i - 1));
          const easedT = easeInOutCubic(flipT);
          const pastHalf = prefersReduced ? flipT >= 0.5 : easedT >= 0.5;
          const angle = prefersReduced ? 0 : Math.min(0, (easedT - 1) * 180);

          pageEl.style.transform = `perspective(1800px) rotateX(${angle.toFixed(2)}deg)`;
          pageEl.style.opacity = pastHalf ? "1" : "0";
          pageEl.style.zIndex = String(10 + i * 10);
          pageEl.style.pointerEvents =
            i === activeIndex || (i === 3 && page4Visible) ? "auto" : "none";

          if (shadowEl) {
            const liftShadow = pastHalf ? (1 - (easedT - 0.5) * 2) * 0.16 : 0;
            const nextCoverT =
              i < 3 ? clamp01((smoothProgress - i - 0.5) * 2) : 0;
            const coverShadow = easeInOutCubic(nextCoverT) * 0.2;
            shadowEl.style.opacity = Math.max(liftShadow, coverShadow).toFixed(
              3,
            );
          }
        }
      }

      // Bottom sheets: 3 lifting sheets (for flips 0..2) over a static base sheet (index 3)
      for (let i = 0; i < 3; i++) {
        const sheetEl = bottomFlipRefs.current[i];
        const sheetShadow = bottomShadowRefs.current[i];
        if (!sheetEl) continue;

        const flipT = clamp01(smoothProgress - i);
        const easedT = easeInOutCubic(flipT);
        const pastHalf = prefersReduced ? flipT >= 0.5 : easedT >= 0.5;
        const angle = prefersReduced ? 0 : Math.min(90, easedT * 180);

        sheetEl.style.transform = `perspective(1800px) rotateX(${angle.toFixed(2)}deg)`;
        sheetEl.style.opacity = pastHalf ? "0" : "1";
        sheetEl.style.zIndex = String(40 - i * 10);

        if (sheetShadow) {
          sheetShadow.style.opacity = (Math.min(1, easedT * 2) * 0.16).toFixed(
            3,
          );
        }
      }

      // Underlying shading on bottom sheets 1..2 while covered by sheet above
      for (let i = 1; i < 3; i++) {
        const underShadowEl = bottomShadowRefs.current[i];
        if (!underShadowEl) continue;
        const prevFlip = clamp01(smoothProgress - (i - 1));
        const currFlip = clamp01(smoothProgress - i);
        const under = (1 - Math.min(1, easeInOutCubic(prevFlip) * 2)) * 0.18;
        const lift = Math.min(1, easeInOutCubic(currFlip) * 2) * 0.16;
        underShadowEl.style.opacity = Math.max(0, under, lift).toFixed(3);
      }

      const runway = container.closest<HTMLElement>("[data-book-runway]");
      if (runway) {
        const nextVal = page4Visible ? "true" : "false";
        if (runway.dataset.page4Visible !== nextVal) {
          runway.dataset.page4Visible = nextVal;
          runway.dispatchEvent(new CustomEvent("notebook-page4-change"));
        }
      }

      if (
        !prefersReduced &&
        Math.abs(targetProgress - smoothProgress) > 0.0008
      ) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    scheduleFrame();
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
    };
  }, []);

  const pages = [page1, page2, page3, page4];

  return (
    <div ref={containerRef} className="relative flex flex-col">
      <div className="relative h-[calc(100dvh-88px)] min-h-[440px] max-h-[600px] sm:h-[clamp(420px,66dvh,560px)] sm:min-h-0 sm:max-h-none">
        {pages.map((page, index) => (
          <div
            key={index}
            ref={(el) => {
              pageRefs.current[index] = el;
            }}
            className={`absolute inset-0 origin-top will-change-transform sm:origin-bottom ${
              index > 0 ? "sm:pointer-events-none sm:opacity-0" : ""
            }`}
            style={{ backfaceVisibility: "hidden" }}>
            {page}
            <div
              ref={(el) => {
                shadowRefs.current[index] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[12px] bg-ink sm:rounded-[22px]"
              style={{ opacity: 0 }}
            />
          </div>
        ))}
      </div>

      {spine}

      <div
        aria-hidden="true"
        className="relative hidden h-[200px] sm:block md:h-[230px] lg:h-[270px]">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              bottomFlipRefs.current[idx] = el;
            }}
            className="absolute inset-0 origin-top overflow-hidden rounded-[22px] bg-canvas will-change-transform"
            style={{
              zIndex: 40 - idx * 10,
              backfaceVisibility: "hidden",
            }}>
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(221, 215, 204, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(221, 215, 204, 0.55) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 45%, transparent 90%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 45%, transparent 90%)",
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/[0.14] to-transparent" />

            {/* Lower half of bridging flower on the first bottom sheet (Hero spread) */}
            {idx === 0 && (
              <svg
                viewBox="0 140 220 92"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute top-0 left-1 z-10 h-auto w-[96px] md:w-[116px] lg:left-2 lg:w-[144px]">
                <path
                  d="M64 140C56 164 48 190 42 220M56 140C68 164 82 186 94 206"
                  stroke="var(--accent)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M58 150C84 146 112 152 132 168C106 174 78 166 58 150Z"
                  fill="var(--canvas)"
                  stroke="var(--accent)"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M52 170C30 162 14 148 10 134C32 138 46 152 52 170Z"
                  fill="var(--canvas)"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M48 186C70 184 90 192 104 206C82 210 62 202 48 186Z"
                  fill="var(--canvas)"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            )}

            <div
              ref={(el) => {
                bottomShadowRefs.current[idx] = el;
              }}
              className="pointer-events-none absolute inset-0 rounded-[22px] bg-ink"
              style={{ opacity: 0 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

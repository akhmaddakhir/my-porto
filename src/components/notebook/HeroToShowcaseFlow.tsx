"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  ScrapClarity,
  ScrapDetails,
  ScrapLightweight,
} from "./PrincipleScraps";

interface HeroToShowcaseFlowProps {
  children: ReactNode;
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInOutQuint(t: number) {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function getOffsetRelativeTo(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  let current: HTMLElement | null = el;

  while (current && current !== ancestor) {
    left += current.offsetLeft;
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }

  return {
    left,
    top,
    width: el.offsetWidth,
    height: el.offsetHeight,
  };
}

/**
 * Coordinates the 3 physical paper scraps on desktop (md+) so the exact same
 * papers from Hero Page 2 travel down into VisualShowcaseSection's center lane,
 * converge into a stack, and smoothly shuffle on top of one another on scroll.
 */
export function HeroToShowcaseFlow({ children }: HeroToShowcaseFlowProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const clusterRef = useRef<HTMLDivElement>(null);
  const scrap1Ref = useRef<HTMLDivElement>(null);
  const scrap2Ref = useRef<HTMLDivElement>(null);
  const scrap3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();
    let initialized = false;
    let smoothProgress = 0;

    let metrics = {
      originCenterX: 0,
      targetCenterX: 0,
      pinViewportY: 360,
      showcaseYDelta: 0,
      startY: 0,
      endY: 1,
      totalTravel: 1,
      convergeEnd: 0.2,
      phase2Start: 0.3,
      phase2Span: 0.16,
      phase3Start: 0.65,
      phase3Span: 0.16,
      s1OriginX: -148,
      s1OriginY: -62,
      s2OriginX: 148,
      s2OriginY: -64,
      s3OriginX: 0,
      s3OriginY: 66,
    };

    const measure = () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      const cluster = clusterRef.current;
      if (!wrapper || !track) return;
      const origin = wrapper.querySelector<HTMLElement>("[data-scraps-origin]");
      const target = wrapper.querySelector<HTMLElement>("[data-scraps-target]");
      if (!origin || !target) return;

      const targetBox = getOffsetRelativeTo(target, wrapper);
      const runway = wrapper.querySelector<HTMLElement>("[data-book-runway]");
      const stickyEl = wrapper.querySelector<HTMLElement>("[data-book-sticky]");
      const runwayBox = runway ? getOffsetRelativeTo(runway, wrapper) : null;

      const isSmUp = window.innerWidth >= 640;
      const isMdUp = window.innerWidth >= 768;

      let originCenterX = targetBox.left + targetBox.width / 2;
      const targetCenterX = isMdUp
        ? targetBox.left + targetBox.width / 2
        : Math.min(140, wrapper.offsetWidth * 0.27);
      const vh = window.innerHeight || 1;
      const showcaseViewportY = vh * 0.46;
      let pinViewportY = showcaseViewportY;
      let showcaseYDelta = 0;
      let startY = 0;
      let trackStartY = 0;

      if (runwayBox && stickyEl) {
        const originInSticky = getOffsetRelativeTo(origin, stickyEl);
        const stickyTop =
          window.innerWidth >= 1024 ? 76 : isSmUp ? 56 : 48;
        const originCenterInSticky =
          originInSticky.top + originInSticky.height / 2;
        originCenterX = originInSticky.left + originInSticky.width / 2;
        pinViewportY = stickyTop + originCenterInSticky;
        showcaseYDelta = showcaseViewportY - pinViewportY;
        trackStartY = runwayBox.top + originCenterInSticky;
        startY =
          runwayBox.top +
          Math.max(0, runwayBox.height - stickyEl.offsetHeight) +
          originCenterInSticky;
      } else {
        const originBox = getOffsetRelativeTo(origin, wrapper);
        const originCenterY = originBox.top + originBox.height / 2;
        originCenterX = originBox.left + originBox.width / 2;
        pinViewportY = showcaseViewportY;
        showcaseYDelta = 0;
        trackStartY = originCenterY;
        startY = originCenterY;
      }

      if (cluster) {
        cluster.style.top = `${pinViewportY}px`;
      }

      const endY = targetBox.top + targetBox.height + 40;
      const totalTravel = Math.max(1, endY - startY);

      track.style.top = `${trackStartY}px`;
      track.style.height = `${Math.max(1, endY - trackStartY)}px`;

      const toProgress = (docY: number) =>
        clamp01((docY - startY) / totalTravel);

      const band1 = wrapper.querySelector<HTMLElement>(
        '[data-category-band="clarity"]',
      );
      const band2 = wrapper.querySelector<HTMLElement>(
        '[data-category-band="lightweight"]',
      );
      const band3 = wrapper.querySelector<HTMLElement>(
        '[data-category-band="details"]',
      );

      let convergeEnd = 0.2;
      let phase2Start = 0.3;
      let phase2Span = 0.16;
      let phase3Start = 0.65;
      let phase3Span = 0.16;

      if (band1 && band2 && band3) {
        const b1 = getOffsetRelativeTo(band1, wrapper);
        const b2 = getOffsetRelativeTo(band2, wrapper);
        const b3 = getOffsetRelativeTo(band3, wrapper);

        convergeEnd = Math.max(
          isSmUp ? 0.12 : 0.14,
          toProgress(b1.top + (isSmUp ? 40 : 120)),
        );

        // Transition 1 -> 2 happens across the gap between Category 1 and Category 2
        const p2Start = toProgress(b1.top + b1.height - 140);
        const p2End = toProgress(b2.top + 120);
        phase2Start = p2Start;
        phase2Span = Math.max(0.08, p2End - p2Start);

        // Transition 2 -> 3 happens across the gap between Category 2 and Category 3
        const p3Start = toProgress(b2.top + b2.height - 140);
        const p3End = toProgress(b3.top + 120);
        phase3Start = p3Start;
        phase3Span = Math.max(0.08, p3End - p3Start);
      }

      let s1OriginX = isMdUp ? -148 : -118;
      let s1OriginY = isMdUp ? -62 : -52;
      let s2OriginX = isMdUp ? 148 : 118;
      let s2OriginY = isMdUp ? -64 : -54;
      let s3OriginX = 0;
      let s3OriginY = isMdUp ? 66 : 56;

      // On mobile (< sm), Page 4 sits flat underneath (transform: none) so getBoundingClientRect is exact.
      // On sm+, Page 4 starts rotated -180deg in 3D, which would invert getBoundingClientRect Y values;
      // use the exact CSS offsets from PrinciplesSection so scraps never flip upside-down on detach.
      if (!isSmUp) {
        const originRect = origin.getBoundingClientRect();
        const originMidX = originRect.left + originRect.width / 2;
        const originMidY = originRect.top + originRect.height / 2;
        const c0 = origin.children[0]?.getBoundingClientRect();
        const c1 = origin.children[1]?.getBoundingClientRect();
        const c2 = origin.children[2]?.getBoundingClientRect();

        if (c0) {
          s1OriginX = c0.left + c0.width / 2 - originMidX;
          s1OriginY = c0.top + c0.height / 2 - originMidY;
        }
        if (c1) {
          s2OriginX = c1.left + c1.width / 2 - originMidX;
          s2OriginY = c1.top + c1.height / 2 - originMidY;
        }
        if (c2) {
          s3OriginX = c2.left + c2.width / 2 - originMidX;
          s3OriginY = c2.top + c2.height / 2 - originMidY;
        }
      }

      metrics = {
        originCenterX,
        targetCenterX,
        pinViewportY,
        showcaseYDelta,
        startY,
        endY,
        totalTravel,
        convergeEnd,
        phase2Start,
        phase2Span,
        phase3Start,
        phase3Span,
        s1OriginX,
        s1OriginY,
        s2OriginX,
        s2OriginY,
        s3OriginX,
        s3OriginY,
      };
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      const cluster = clusterRef.current;
      const s1 = scrap1Ref.current;
      const s2 = scrap2Ref.current;
      const s3 = scrap3Ref.current;
      if (!wrapper || !cluster || !s1 || !s2 || !s3) return;

      const wrapperRect = wrapper.getBoundingClientRect();
      const {
        originCenterX,
        targetCenterX,
        pinViewportY,
        showcaseYDelta,
        startY,
        endY,
        totalTravel,
        convergeEnd,
        phase2Start,
        phase2Span,
        phase3Start,
        phase3Span,
        s1OriginX,
        s1OriginY,
        s2OriginX,
        s2OriginY,
        s3OriginX,
        s3OriginY,
      } = metrics;
      const desiredDocY = pinViewportY - wrapperRect.top;
      const targetProgress = clamp01((desiredDocY - startY) / totalTravel);

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!initialized || prefersReduced || targetProgress <= 0) {
        smoothProgress = targetProgress;
        initialized = true;
      } else {
        const damping = 1 - Math.exp(-20 * dt);
        smoothProgress = lerp(smoothProgress, targetProgress, damping);
      }

      // Converge immediately from exact origin positions into the stacked deck
      const convergeStart = 0;
      const convergeSpan = Math.max(0.1, convergeEnd);
      const alignT = easeInOutCubic(
        clamp01(
          (smoothProgress - convergeStart) / Math.max(0.08, convergeSpan * 0.9),
        ),
      );
      const currentX = lerp(originCenterX, targetCenterX, alignT);

      // Converge from spread-out notebook positions into a neat, compact stacked deck before Category 1
      const w = window.innerWidth;
      const isSmUp = w >= 640;
      const isMdUp = w >= 768;
      const isLgUp = w >= 1024;
      const convergeT = easeInOutCubic(
        clamp01((smoothProgress - convergeStart) / convergeSpan),
      );
      const startDeckScale = isLgUp
        ? 1
        : isMdUp
          ? 0.92
          : isSmUp
            ? 0.84
            : w >= 420
              ? 0.86
              : 0.78;
      const targetDeckScale = isMdUp ? 0.88 : isSmUp ? 0.82 : 0.72;
      const deckScale = lerp(startDeckScale, targetDeckScale, convergeT);
      const currentY = lerp(0, showcaseYDelta, convergeT);

      // Handoff: while on Page 4 (targetProgress <= 0), the scraps stay attached inside
      // PrinciplesSection so they flip in 3D with the page. Once scrolled past the notebook,
      // they detach seamlessly into this fixed/absolute cluster without sticky jitter.
      const originEl = wrapper.querySelector<HTMLElement>(
        "[data-scraps-origin]",
      );
      const isDetached = targetProgress > 0.0005;
      if (originEl) {
        originEl.style.opacity = isDetached ? "0" : "";
      }
      if (targetProgress >= 1) {
        cluster.style.position = "absolute";
        cluster.style.top = `${endY}px`;
        cluster.style.left = "0px";
      } else {
        cluster.style.position = "fixed";
        cluster.style.top = `${pinViewportY}px`;
        cluster.style.left = `${wrapperRect.left}px`;
      }
      cluster.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      cluster.style.opacity = isDetached ? "1" : "0";
      cluster.style.visibility = isDetached ? "visible" : "hidden";

      // Pull-up transitions synced directly to the gaps between Category 1 -> 2 -> 3
      const rawPhase2 = clamp01((smoothProgress - phase2Start) / phase2Span);
      const rawPhase3 = clamp01((smoothProgress - phase3Start) / phase3Span);
      const phase2 = easeInOutQuint(rawPhase2);
      const phase3 = easeInOutQuint(rawPhase3);

      // Vertical pull-up arc (0 -> 1 -> 0): card slides straight UP to clear the top edge, swaps z-index, then settles back DOWN on top
      const pullUp2 = Math.sin(phase2 * Math.PI);
      const pullUp3 = Math.sin(phase3 * Math.PI);

      // Scrap 1 (top-left): starts at exact origin -> settles center on top -> stays tucked neatly behind as 2 & 3 rise
      const s1X = lerp(s1OriginX, 0, convergeT) + phase2 * -4 + phase3 * -3;
      const s1Y = lerp(s1OriginY, 0, convergeT) + phase2 * 6 + phase3 * 4;
      const s1Rot = lerp(-4.5, -3, convergeT);
      const s1Scale = deckScale * (1 - phase2 * 0.03 - phase3 * 0.02);
      const s1Z = phase2 < 0.5 ? 30 : 15;

      // Scrap 2 (top-right): starts at exact origin -> tucked behind 1 -> pulls UP (-140px) and settles DOWN on top -> tucked behind 3
      const s2X = lerp(s2OriginX, 6, convergeT) * (1 - phase2) + phase3 * 4;
      const s2Y =
        lerp(s2OriginY, 4, convergeT) * (1 - phase2) +
        pullUp2 * -140 +
        phase3 * 6;
      const s2Rot = lerp(6.5, 4, convergeT) - pullUp2 * 2;
      const s2Scale =
        deckScale *
        (lerp(1, 0.96, convergeT) +
          phase2 * 0.04 +
          pullUp2 * 0.03 -
          phase3 * 0.03);
      const s2Z = phase3 >= 0.5 ? 20 : phase2 >= 0.5 ? 40 : 20;

      // Scrap 3 (bottom-center): starts at exact origin -> pulls UP (-140px) and settles DOWN on top
      const s3X = lerp(s3OriginX, -6, convergeT) * (1 - phase3);
      const s3Y = lerp(s3OriginY, 8, convergeT) * (1 - phase3) + pullUp3 * -140;
      const s3Rot = lerp(-1, -1.5, convergeT) + pullUp3 * 2;
      const s3Scale =
        deckScale * (lerp(1, 0.94, convergeT) + phase3 * 0.06 + pullUp3 * 0.03);
      const s3Z = phase3 >= 0.5 ? 50 : 10;

      const s1Width = isSmUp ? 305 : 285;
      const s2Width = isSmUp ? 305 : 290;
      const s3Width = isSmUp ? 270 : 260;

      s1.style.width = `${s1Width.toFixed(1)}px`;
      s1.style.zIndex = String(s1Z);
      s1.style.transform = `translate3d(calc(-50% + ${s1X.toFixed(2)}px), calc(-50% + ${s1Y.toFixed(2)}px), 0) rotate(${s1Rot.toFixed(2)}deg) scale(${s1Scale.toFixed(4)})`;

      s2.style.width = `${s2Width.toFixed(1)}px`;
      s2.style.zIndex = String(s2Z);
      s2.style.transform = `translate3d(calc(-50% + ${s2X.toFixed(2)}px), calc(-50% + ${s2Y.toFixed(2)}px), 0) rotate(${s2Rot.toFixed(2)}deg) scale(${s2Scale.toFixed(4)})`;

      s3.style.width = `${s3Width.toFixed(1)}px`;
      s3.style.zIndex = String(s3Z);
      s3.style.transform = `translate3d(calc(-50% + ${s3X.toFixed(2)}px), calc(-50% + ${s3Y.toFixed(2)}px), 0) rotate(${s3Rot.toFixed(2)}deg) scale(${s3Scale.toFixed(4)})`;

      // Keep running smoothly until damped progress catches up with scroll target
      if (Math.abs(targetProgress - smoothProgress) > 0.0003) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    let lastWidth = window.innerWidth;
    const onResize = () => {
      const nextWidth = window.innerWidth;
      // Ignore mobile URL bar height-only resizes that cause scroll jitter
      if (nextWidth < 640 && nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      measure();
      scheduleFrame();
    };

    measure();
    const resizeObserver = new ResizeObserver(onResize);
    if (wrapperRef.current) {
      resizeObserver.observe(wrapperRef.current);
    }

    const runwayEl =
      wrapperRef.current?.querySelector<HTMLElement>("[data-book-runway]");
    runwayEl?.addEventListener("notebook-page4-change", scheduleFrame);

    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      runwayEl?.removeEventListener("notebook-page4-change", scheduleFrame);
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      {children}

      {/* Floating paper cluster: fixed during active travel to eliminate sticky scroll jitter */}
      <div
        ref={trackRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-30"
      />
      <div
        ref={clusterRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 invisible h-0 w-0 opacity-0 will-change-transform">
        <div
          ref={scrap1Ref}
          className="absolute top-0 left-0 will-change-transform">
          <ScrapClarity fluid />
        </div>
        <div
          ref={scrap2Ref}
          className="absolute top-0 left-0 will-change-transform">
          <ScrapLightweight fluid />
        </div>
        <div
          ref={scrap3Ref}
          className="absolute top-0 left-0 will-change-transform">
          <ScrapDetails fluid />
        </div>
      </div>
    </div>
  );
}

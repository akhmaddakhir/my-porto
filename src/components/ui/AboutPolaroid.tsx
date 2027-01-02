"use client";

import { useEffect, useRef, useState } from "react";
import { DakhirSignature } from "@/components/illustrations/DakhirSignature";

const POLAROID_PHOTO_SRC = "/images/name-card.png";

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Draggable Star Wars Stormtrooper helmet anchored over the portrait's face.
 * Follows the polaroid everywhere and snaps back onto the face when released.
 */
function StormtrooperMask() {
  const maskRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const [isPulling, setIsPulling] = useState(false);

  const applyMaskTransform = (x: number, y: number, pulling: boolean) => {
    const el = maskRef.current;
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const rotate = pulling ? Math.max(-18, Math.min(18, 3.5 + x * 0.14)) : 3.5;
    const scale = pulling ? 1.06 : 1;

    el.style.transition =
      pulling || reduced
        ? "none"
        : "transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    el.style.transform = `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${rotate}deg) scale(${scale})`;

    if (shadowRef.current) {
      shadowRef.current.style.transition =
        pulling || reduced ? "none" : "opacity 260ms ease-out";
      shadowRef.current.style.opacity = pulling ? "0" : "1";
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();
    e.preventDefault();

    const startX = e.clientX;
    const startY = e.clientY;
    const pointerId = e.pointerId;
    setIsPulling(true);
    applyMaskTransform(0, 0, true);

    const onMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      applyMaskTransform(
        moveEvent.clientX - startX,
        moveEvent.clientY - startY,
        true,
      );
    };

    const onUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) return;
      setIsPulling(false);
      applyMaskTransform(0, 0, false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.stopPropagation();
      e.preventDefault();
      applyMaskTransform(-72, -16, false);
      window.setTimeout(() => applyMaskTransform(0, 0, false), 850);
    }
  };

  return (
    <>
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[62%] left-[54%] z-10 h-4 w-[66px] -translate-x-1/2 rounded-full bg-ink/60 blur-[5px] sm:w-[74px]"
      />
      <div
        ref={maskRef}
        role="button"
        tabIndex={0}
        aria-label="Stormtrooper helmet, drag to peek at the face underneath"
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        style={{ transform: "translate3d(-50%, 0px, 0) rotate(3.5deg)" }}
        className={`absolute top-0 left-[54.5%] z-20 w-[104px] touch-none select-none drop-shadow-[0_10px_10px_rgba(0,0,0,0.42)] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:top-[1px] sm:w-[114px] ${
          isPulling ? "cursor-grabbing" : "cursor-grab"
        }`}>
        <img
          src="/images/stormtrooper-mask.svg"
          alt=""
          draggable={false}
          className="pointer-events-none h-auto w-full select-none brightness-[0.98] contrast-[0.97]"
        />
      </div>
    </>
  );
}

/**
 * Polaroid card tucked beneath the cutting mat over a dashed "About me" slot.
 * Gradually slides out from behind the mat as the user scrolls down, tucks back in
 * when scrolling up, and can be dragged aside to reveal and click the /about link.
 */
export function AboutPolaroid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const offsetRef = useRef({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const cardHoveredRef = useRef(false);
  const progressRef = useRef(0);

  const dragState = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastClientX: 0,
    lastClientY: 0,
    startScrollY: 0,
    startTuckY: 0,
    originX: 0,
    originY: 0,
    currentX: 0,
    currentY: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    const card = cardRef.current;
    if (!container || !card) return;

    const applyTransform = (progress: number) => {
      const eased = easeOutCubic(progress);
      const tuckY = -125 * (1 - eased);
      const { x, y } = offsetRef.current;
      const isAtRest = x === 0 && y === 0;

      if (draggingRef.current) {
        const state = dragState.current;
        const dx = state.lastClientX - state.startX;
        const dy =
          state.lastClientY -
          state.startY +
          (window.scrollY - state.startScrollY);
        const nextX = state.originX + dx;
        const nextY = state.originY + dy;
        state.currentX = nextX;
        state.currentY = nextY;
        card.style.transition = "none";
        card.style.transform = `translate3d(${nextX}px, ${state.startTuckY + nextY}px, 0) rotate(-2.5deg)`;
        return;
      }

      const hoverY = isAtRest && cardHoveredRef.current ? 16 : 0;
      const rotate = cardHoveredRef.current ? -3.2 : 0;
      const scale = cardHoveredRef.current ? 1.03 : 1;

      if (!card.style.transition || card.style.transition === "none") {
        card.style.transition = "none";
      }
      card.style.transform = `translate3d(${x}px, ${tuckY + y + hoverY}px, 0) rotate(${rotate}deg) scale(${scale})`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progressRef.current = 1;
      applyTransform(1);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const getTargetProgress = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const startTop = vh * 0.98;
      const endTop = vh * 0.72;
      return clamp01((startTop - rect.top) / Math.max(1, startTop - endTop));
    };

    progressRef.current = getTargetProgress();
    applyTransform(progressRef.current);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = getTargetProgress();
      const alpha = 1 - Math.exp(-8.5 * dt);
      const next = progressRef.current + (target - progressRef.current) * alpha;

      if (Math.abs(target - next) < 0.001) {
        progressRef.current = target;
        applyTransform(target);
        rafId = 0;
        return;
      }

      progressRef.current = next;
      applyTransform(next);
      rafId = requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
    };
  }, []);

  const syncCardTransform = (
    x: number,
    y: number,
    dragging: boolean,
    animateHover = false,
  ) => {
    const card = cardRef.current;
    if (!card) return;
    const eased = easeOutCubic(progressRef.current);
    const tuckY = dragging ? dragState.current.startTuckY : -125 * (1 - eased);
    const isAtRest = x === 0 && y === 0;
    const hoverY = !dragging && isAtRest && cardHoveredRef.current ? 16 : 0;
    const rotate = dragging ? -2.5 : cardHoveredRef.current ? -3.2 : 0;
    const scale = !dragging && cardHoveredRef.current ? 1.03 : 1;

    card.style.transition = animateHover
      ? "transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 260ms ease-out"
      : "none";
    card.style.transform = `translate3d(${x}px, ${tuckY + y + hoverY}px, 0) rotate(${rotate}deg) scale(${scale})`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();

    const startX = e.clientX;
    const startY = e.clientY;
    const startScrollY = window.scrollY;
    const currentTuckY = -125 * (1 - easeOutCubic(progressRef.current));
    const isAtRest = offsetRef.current.x === 0 && offsetRef.current.y === 0;
    const hoverY = isAtRest && cardHoveredRef.current ? 14 : 0;
    const originX = offsetRef.current.x;
    const originY = offsetRef.current.y + hoverY;
    const pointerId = e.pointerId;

    dragState.current = {
      active: true,
      pointerId,
      startX,
      startY,
      lastClientX: startX,
      lastClientY: startY,
      startScrollY,
      startTuckY: currentTuckY,
      originX,
      originY,
      currentX: originX,
      currentY: originY,
    };

    draggingRef.current = true;
    setIsDragging(true);
    syncCardTransform(originX, originY, true);

    const onWindowPointerMove = (moveEvent: PointerEvent) => {
      if (!dragState.current.active || moveEvent.pointerId !== pointerId)
        return;
      dragState.current.lastClientX = moveEvent.clientX;
      dragState.current.lastClientY = moveEvent.clientY;
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY + (window.scrollY - startScrollY);
      const nextX = originX + dx;
      const nextY = originY + dy;
      dragState.current.currentX = nextX;
      dragState.current.currentY = nextY;
      syncCardTransform(nextX, nextY, true);
    };

    const onWindowPointerUp = (upEvent: PointerEvent) => {
      if (!dragState.current.active || upEvent.pointerId !== pointerId) return;
      const latestTuckY = -125 * (1 - easeOutCubic(progressRef.current));
      const finalX = dragState.current.currentX;
      const finalY =
        dragState.current.startTuckY + dragState.current.currentY - latestTuckY;

      dragState.current.active = false;
      draggingRef.current = false;
      offsetRef.current = { x: finalX, y: finalY };
      setIsDragging(false);
      syncCardTransform(finalX, finalY, false, true);

      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
    };

    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
  };

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto -mt-20 flex max-w-[1060px] justify-center px-6 pb-8 sm:-mt-24 ${
        isDragging ? "z-30" : "z-10"
      }`}>
      <div className="relative flex h-[234px] w-[224px] items-center justify-center">
        <div className="relative flex h-[218px] w-[209px] items-center justify-center rounded-[12px] pt-14 text-center sm:h-[232px] sm:w-[224px] sm:pt-16">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <rect
              x="1"
              y="1"
              width="calc(100% - 2px)"
              height="calc(100% - 2px)"
              rx="12"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeLinecap="round"
              className="opacity-85"
            />
          </svg>
          <span className="relative px-3 font-marker text-[15px] tracking-[-0.01em] text-accent">
            About me
          </span>
        </div>

        <div
          ref={cardRef}
          role="button"
          tabIndex={0}
          aria-label="Polaroid card, drag to reveal the About me link"
          onPointerEnter={() => {
            cardHoveredRef.current = true;
            if (!draggingRef.current) {
              syncCardTransform(
                offsetRef.current.x,
                offsetRef.current.y,
                false,
                true,
              );
            }
          }}
          onPointerLeave={() => {
            cardHoveredRef.current = false;
            if (!draggingRef.current) {
              syncCardTransform(
                offsetRef.current.x,
                offsetRef.current.y,
                false,
                true,
              );
            }
          }}
          onPointerDown={handlePointerDown}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              const moved =
                Math.hypot(offsetRef.current.x, offsetRef.current.y) > 16;
              offsetRef.current = moved ? { x: 0, y: 0 } : { x: -165, y: 12 };
              syncCardTransform(
                offsetRef.current.x,
                offsetRef.current.y,
                false,
              );
            }
          }}
          className={`absolute flex w-[195px] touch-none select-none flex-col items-center rounded-[8px] bg-canvas p-3 pb-2 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.48)] hover:shadow-[0_26px_54px_rgba(0,0,0,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft sm:w-[210px] ${
            isDragging
              ? "cursor-grabbing shadow-[0_24px_52px_rgba(0,0,0,0.65)]"
              : "cursor-grab"
          }`}>
          <div className="relative h-[160px] w-full overflow-visible rounded-[4px] bg-ink sm:h-[174px]">
            {POLAROID_PHOTO_SRC ? (
              <>
                <img
                  src={POLAROID_PHOTO_SRC}
                  alt="Foto profil"
                  draggable={false}
                  className="pointer-events-none absolute -bottom-2.5 left-1/2 h-[108%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-3.5 z-10 flex -rotate-[6deg] select-none items-center gap-1 font-hand text-[12px] leading-none text-canvas/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] sm:bottom-2 sm:left-4 sm:text-[13px]">
                  <span>it&apos;s me</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="text-accent-soft">
                    <path
                      d="M3 14C6 12 10 8 12 3M12 3L8 5M12 3L14 7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-1.5 z-10 flex rotate-[5deg] select-none flex-col items-start font-hand text-[10px] leading-[1.05] text-canvas/75 sm:top-3 sm:left-2 sm:text-[11px]">
                  <span>open the</span>
                  <span className="flex items-center gap-0.5">
                    mask
                    <svg
                      width="13"
                      height="11"
                      viewBox="0 0 16 12"
                      fill="none"
                      className="text-accent-soft">
                      <path
                        d="M1 8C5 8 10 6 14 3M14 3L10 2M14 3L12 7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </>
            ) : null}
            <StormtrooperMask />
          </div>

          <div className="mt-0.5 -mb-2 flex justify-center">
            <DakhirSignature className="w-[116px] sm:w-[126px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

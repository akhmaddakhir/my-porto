"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import {
  DoodleDeskBreakScene,
  DoodleDuck,
  DoodleMatPeeker,
  DoodleOrigami,
} from "@/components/illustrations/DeskDoodles";
import { FOLIO_PROJECTS } from "@/data/projects";

function FolioActionButton({
  href,
  label,
  variant = "primary",
}: {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex h-[50px] min-w-[154px] cursor-pointer items-center justify-center px-6 font-marker text-[15px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:h-[54px] sm:text-base ${
        isPrimary ? "text-canvas" : "text-accent"
      }`}>
      <svg
        viewBox="0 0 180 54"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full">
        <path
          d="M4 6.5C58 4.2 124 4.5 175 6.8C176.5 21 176 35.5 174.5 47.5C119 49.2 59 48.8 5.5 47.2C3.8 34.5 3.5 19.5 4 6.5Z"
          fill={isPrimary ? "var(--accent)" : "var(--accent-soft)"}
          stroke="var(--accent)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-colors duration-150 ${
            isPrimary
              ? "group-hover:fill-[color-mix(in_srgb,var(--accent)_78%,var(--ink))] group-hover:stroke-[color-mix(in_srgb,var(--accent)_78%,var(--ink))]"
              : "group-hover:fill-hairline"
          }`}
        />
      </svg>
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {label}
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </a>
  );
}

const AUTO_SLIDE_INTERVAL_MS = 3500;
const CAROUSEL_SCROLL_DURATION_MS = 720;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * 3-tab archival studio folio resting on the dark desk.
 * Full-width project image stage with a clean editorial caption bar below.
 */
export function CuttingMatSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollAnimRef = useRef<number | null>(null);

  const activeProject = FOLIO_PROJECTS[activeIndex];
  const slideCount =
    activeProject.labeledSlides?.length ?? activeProject.screens?.length ?? 0;

  const cancelScrollAnim = useCallback(() => {
    if (scrollAnimRef.current !== null) {
      window.cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }
    if (carouselRef.current) {
      carouselRef.current.style.scrollSnapType = "";
    }
  }, []);

  const scrollToSlide = useCallback(
    (slideIndex: number) => {
      const el = carouselRef.current;
      if (!el || el.clientWidth === 0) return;

      cancelScrollAnim();
      const targetLeft = slideIndex * el.clientWidth;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.scrollLeft = targetLeft;
        return;
      }

      const startLeft = el.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 1) return;

      el.style.scrollSnapType = "none";
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(
          1,
          (now - startTime) / CAROUSEL_SCROLL_DURATION_MS,
        );
        el.scrollLeft = startLeft + distance * easeInOutCubic(progress);

        if (progress < 1) {
          scrollAnimRef.current = window.requestAnimationFrame(step);
        } else {
          el.scrollLeft = targetLeft;
          el.style.scrollSnapType = "";
          scrollAnimRef.current = null;
        }
      };

      scrollAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelScrollAnim],
  );

  useEffect(() => cancelScrollAnim, [cancelScrollAnim]);

  useEffect(() => {
    if (slideCount <= 1 || isCarouselPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      const el = carouselRef.current;
      if (!el || el.clientWidth === 0 || el.scrollWidth <= el.clientWidth + 2) {
        return;
      }

      const currentSlide = Math.round(el.scrollLeft / el.clientWidth);
      const nextSlide = (currentSlide + 1) % slideCount;
      scrollToSlide(nextSlide);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [
    activeProject.id,
    activeSlide,
    isCarouselPaused,
    scrollToSlide,
    slideCount,
  ]);

  const handleTabSelect = (index: number) => {
    cancelScrollAnim();
    setActiveIndex(index);
    setActiveSlide(0);
    setIsCarouselPaused(false);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0 });
    }
  };

  return (
    <section
      id="work"
      aria-label="Selected projects"
      className="relative z-20 mx-auto w-[94%] max-w-[1140px] pt-16 pb-0 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto mb-2 max-w-[1060px] sm:mb-3">
        <DoodleDuck className="absolute -top-14 left-0 hidden h-auto w-[96px] -rotate-6 text-canvas/80 sm:block sm:w-[116px]" />
        <DoodleOrigami className="absolute -top-12 right-0 hidden h-auto w-[92px] rotate-[8deg] text-canvas/80 sm:block sm:w-[112px]" />
        <div className="flex justify-center pt-4 sm:pt-6">
          <DoodleDeskBreakScene className="h-auto w-[320px] text-accent sm:w-[440px]" />
        </div>
      </div>

      <div className="mb-5 flex items-end justify-between gap-4 px-1">
        <h2 className="font-display text-3xl tracking-[-0.02em] text-canvas sm:text-4xl">
          Project Folio
        </h2>
        <span className="font-mono text-xs text-canvas/75">
          {activeProject.index} / 0{FOLIO_PROJECTS.length}
        </span>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-11 right-8 z-30 hidden sm:block">
          <DoodleMatPeeker className="text-accent" />
        </div>

        <div
          role="tablist"
          aria-label="Project list"
          className="relative z-20 flex flex-wrap items-end gap-1.5 pl-1 sm:gap-2">
          {FOLIO_PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                id={`project-tab-${project.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`project-panel-${project.id}`}
                onClick={() => handleTabSelect(index)}
                className={`cursor-pointer rounded-t-[10px] border border-b-0 px-4 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-5 ${
                  isActive
                    ? "border-canvas/20 bg-surface-elevated text-ink shadow-[0_-6px_18px_rgba(0,0,0,0.2)]"
                    : "border-canvas/10 bg-canvas/10 text-canvas/85 hover:bg-canvas/15 hover:text-canvas"
                }`}>
                <span className="font-mono text-[11px] opacity-80">
                  {project.index}
                </span>{" "}
                <span className="ml-1.5 font-display text-base tracking-[-0.01em] sm:text-lg">
                  {project.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`project-panel-${activeProject.id}`}
          role="tabpanel"
          aria-labelledby={`project-tab-${activeProject.id}`}
          className="relative z-10 rounded-b-[14px] rounded-tr-[14px] border border-canvas/20 bg-surface-elevated p-6 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-10">
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:gap-10">
            <div
              onMouseEnter={() => setIsCarouselPaused(true)}
              onMouseLeave={() => setIsCarouselPaused(false)}
              onTouchStart={() => setIsCarouselPaused(true)}
              onTouchEnd={() => setIsCarouselPaused(false)}
              onFocus={() => setIsCarouselPaused(true)}
              onBlur={() => setIsCarouselPaused(false)}
              className="aspect-[10/9] w-full shrink-0 overflow-hidden rounded-[10px] border border-hairline bg-canvas sm:aspect-[16/10.5] md:w-[62%]">
              {activeProject.labeledSlides?.length ? (
                <div className="relative flex h-full w-full flex-col bg-canvas">
                  <div
                    ref={carouselRef}
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      if (el.clientWidth > 0) {
                        setActiveSlide(Math.round(el.scrollLeft / el.clientWidth));
                      }
                    }}
                    className="flex min-h-0 flex-1 snap-x snap-mandatory items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {activeProject.labeledSlides.map((item) => (
                      <div
                        key={item.id}
                        className="relative flex h-full w-full shrink-0 snap-center flex-col items-center justify-center pt-3 pb-1">
                        <div className="flex min-h-0 flex-1 aspect-[9/19.2] flex-col overflow-hidden rounded-[22px] border-[4px] border-ink bg-surface-elevated shadow-[0_18px_36px_rgba(30,29,27,0.22)]">
                          <div
                            aria-hidden="true"
                            className="flex shrink-0 items-center justify-center bg-surface-elevated pt-1.5 pb-1">
                            <span className="h-[6px] w-9 rounded-full bg-ink" />
                          </div>
                          <div className="relative min-h-0 flex-1 overflow-hidden bg-surface-elevated">
                            <img
                              src={item.imageSrc}
                              alt={item.title}
                              draggable={false}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div
                            aria-hidden="true"
                            className="flex shrink-0 items-center justify-center bg-surface-elevated pt-1 pb-1.5">
                            <span className="h-[2.5px] w-10 rounded-full bg-ink/30" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label="Previous project"
                    disabled={activeSlide === 0}
                    onClick={() => scrollToSlide(Math.max(0, activeSlide - 1))}
                    className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface-elevated/90 text-ink shadow-xs transition-opacity hover:bg-surface disabled:pointer-events-none disabled:opacity-25">
                    <CaretLeft size={16} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    disabled={activeSlide >= activeProject.labeledSlides.length - 1}
                    onClick={() =>
                      scrollToSlide(
                        Math.min(
                          activeProject.labeledSlides!.length - 1,
                          activeSlide + 1,
                        ),
                      )
                    }
                    className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface-elevated/90 text-ink shadow-xs transition-opacity hover:bg-surface disabled:pointer-events-none disabled:opacity-25">
                    <CaretRight size={16} weight="bold" aria-hidden="true" />
                  </button>

                  <div className="flex shrink-0 items-center justify-center gap-2 pt-1 pb-2">
                    <span className="font-mono text-[11px] font-medium text-ink">
                      {activeProject.labeledSlides[activeSlide]?.title}
                    </span>
                    <div className="flex items-center">
                      {activeProject.labeledSlides.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          aria-label={`View ${item.title}`}
                          onClick={() => scrollToSlide(idx)}
                          className="flex h-6 min-w-6 cursor-pointer items-center justify-center">
                          <span
                            className={`h-1.5 rounded-full transition-all ${
                              activeSlide === idx
                                ? "w-4 bg-ink"
                                : "w-1.5 bg-ink/35"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : activeProject.screens?.length ? (
                <div className="relative flex h-full w-full flex-col bg-canvas">
                  <div
                    ref={carouselRef}
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      if (el.clientWidth > 0) {
                        setActiveSlide(Math.round(el.scrollLeft / el.clientWidth));
                      }
                    }}
                    className="flex min-h-0 flex-1 snap-x snap-mandatory items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center sm:gap-7 sm:overflow-visible sm:px-6 sm:py-4">
                    {activeProject.screens.map((src, idx) => (
                      <div
                        key={src}
                        className="flex h-full min-h-0 w-full shrink-0 snap-center items-center justify-center pt-3 pb-2 sm:w-auto sm:shrink sm:py-0">
                        <div className="flex h-full aspect-[9/19.2] flex-col overflow-hidden rounded-[22px] border-[4px] border-ink bg-surface-elevated shadow-[0_18px_36px_rgba(30,29,27,0.22)]">
                          <div
                            aria-hidden="true"
                            className="flex shrink-0 items-center justify-center bg-surface-elevated pt-1.5 pb-1">
                            <span className="h-[6px] w-9 rounded-full bg-ink" />
                          </div>

                          <div className="relative min-h-0 flex-1 overflow-hidden bg-surface-elevated">
                            <img
                              src={src}
                              alt={`${activeProject.title} screen ${idx + 1}`}
                              draggable={false}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>

                          <div
                            aria-hidden="true"
                            className="flex shrink-0 items-center justify-center bg-surface-elevated pt-1 pb-1.5">
                            <span className="h-[2.5px] w-10 rounded-full bg-ink/30" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {activeProject.screens.length > 1 ? (
                    <div className="flex shrink-0 items-center justify-center pb-1.5 sm:hidden">
                      {activeProject.screens.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          aria-label={`View screen ${idx + 1}`}
                          onClick={() => scrollToSlide(idx)}
                          className="flex h-6 min-w-6 cursor-pointer items-center justify-center">
                          <span
                            className={`h-1.5 rounded-full transition-all ${
                              activeSlide === idx
                                ? "w-4 bg-ink"
                                : "w-1.5 bg-ink/35"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : activeProject.webScrollSrc ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-canvas px-5 py-4 sm:px-8 sm:py-5">
                  <div className="relative flex w-full max-w-[520px] flex-1 flex-col overflow-hidden rounded-t-[10px] border-[4px] border-ink bg-ink shadow-[0_16px_32px_rgba(30,29,27,0.2)]">
                    <span
                      aria-hidden="true"
                      className="mx-auto my-1 h-[3px] w-[3px] shrink-0 rounded-full bg-canvas/35"
                    />
                    <div className="flex flex-1 flex-col overflow-hidden rounded-[4px] bg-surface-elevated">
                      <div className="flex shrink-0 items-center justify-between border-b border-hairline bg-surface px-2.5 py-1">
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent/75" />
                          <span className="h-1.5 w-1.5 rounded-full bg-ink-subtle/45" />
                          <span className="h-1.5 w-1.5 rounded-full bg-ink-subtle/30" />
                        </div>
                        {activeProject.urlLabel ? (
                          <span className="rounded bg-canvas px-2 py-0.5 font-mono text-[8px] text-ink-muted">
                            {activeProject.urlLabel}
                          </span>
                        ) : null}
                        <span className="w-6" aria-hidden="true" />
                      </div>
                      <div className="relative flex-1 overflow-hidden bg-surface-elevated">
                        <img
                          src={activeProject.webScrollSrc}
                          alt={activeProject.title}
                          draggable={false}
                          className="web-scroll-pan block h-auto w-full hover:[animation-play-state:paused]"
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="relative h-[8px] w-full max-w-[548px] shrink-0 rounded-b-[8px] bg-ink shadow-[0_6px_14px_rgba(30,29,27,0.22)]">
                    <span className="absolute top-0 left-1/2 h-[2.5px] w-10 -translate-x-1/2 rounded-b-full bg-canvas/25" />
                  </div>
                </div>
              ) : activeProject.imageSrc ? (
                <img
                  src={activeProject.imageSrc}
                  alt={activeProject.title}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>

            <div className="flex flex-1 flex-col items-start justify-center gap-4">
              <div className="flex flex-col items-start">
                <h3 className="font-display text-4xl leading-[0.96] tracking-[-0.02em] text-ink sm:text-5xl">
                  {activeProject.title}
                </h3>
                <span className="mt-1 font-marker text-xs leading-none text-accent sm:text-sm">
                  {activeProject.role} · {activeProject.year}
                </span>
              </div>
              {activeProject.summary ? (
                <p className="max-w-[38ch] font-serif text-[21px] leading-[1.35] text-ink/90 sm:text-[23px]">
                  {activeProject.summary}
                </p>
              ) : null}
              {activeProject.summaryPoints?.length ? (
                <ul className="max-w-[38ch] list-disc space-y-1.5 pl-4 font-serif text-lg leading-[1.35] text-ink/90 sm:text-[21px]">
                  {activeProject.summaryPoints.map((point) => (
                    <li key={point.name}>
                      <span className="font-medium text-ink">
                        {point.name}:
                      </span>{" "}
                      {point.description}
                    </li>
                  ))}
                </ul>
              ) : null}
              {(() => {
                const activeHref =
                  activeProject.labeledSlides?.[activeSlide]?.href ??
                  activeProject.href;
                if (!activeHref && !activeProject.siteHref) return null;
                return (
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {activeProject.siteHref ? (
                      <FolioActionButton
                        key={`${activeProject.id}-site`}
                        href={activeProject.siteHref}
                        label="View site"
                        variant="primary"
                      />
                    ) : null}
                    {activeHref ? (
                      <FolioActionButton
                        key={`${activeProject.id}-github-${activeProject.siteHref ? "secondary" : "primary"}`}
                        href={activeHref}
                        label="GitHub"
                        variant={activeProject.siteHref ? "secondary" : "primary"}
                      />
                    ) : null}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

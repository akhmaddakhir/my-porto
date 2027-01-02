interface ScrapProps {
  className?: string;
  fluid?: boolean;
}

/**
 * Scrap 1: Ruled lined spiral-torn paper ("Aplikasi harus terasa ringan.").
 * Shared between PrinciplesSection (notebook page 2) and VisualShowcaseSection (sticky center).
 */
export function ScrapClarity({ className = "", fluid = false }: ScrapProps) {
  return (
    <div
      className={`${fluid ? "w-full" : "w-[285px] sm:w-[305px]"} bg-surface px-6 pt-8 pb-7 drop-shadow-[0_10px_22px_rgba(30,29,27,0.18)] ${className}`}
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--surface) 88%, var(--ink-subtle) 12%)",
        backgroundImage:
          "linear-gradient(to right, transparent 32px, color-mix(in srgb, var(--accent) 88%, transparent) 32px, color-mix(in srgb, var(--accent) 88%, transparent) 34px, transparent 34px), repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, color-mix(in srgb, var(--accent) 62%, transparent) 35px, color-mix(in srgb, var(--accent) 62%, transparent) 37px)",
        backgroundPosition: "0 0, 0 27px",
        clipPath:
          "polygon(0% 1.5%, 3% 0%, 6% 6%, 10% 6%, 13% 0%, 19% 0%, 22% 6%, 26% 6%, 29% 0%, 35% 0%, 38% 6%, 42% 6%, 45% 0%, 51% 0%, 54% 6%, 58% 6%, 61% 0%, 67% 0%, 70% 6%, 74% 6%, 77% 0%, 83% 0%, 86% 6%, 90% 6%, 93% 0%, 100% 0.5%, 99.6% 52%, 100% 99%, 48% 100%, 0.4% 99.2%)",
      }}>
      <p className="pl-5 font-hand text-[30px] leading-[37px] font-medium tracking-[-0.01em] whitespace-nowrap text-ink sm:text-[33px]">
        Keep it
        <br />
        light &amp;
        <br />
        fast.
      </p>
    </div>
  );
}

/**
 * Scrap 2: Graph-paper cutout with inset grid frame and crisp torn fiber lip.
 */
export function ScrapLightweight({ className = "", fluid = false }: ScrapProps) {
  return (
    <div
      className={`${fluid ? "w-full" : "w-[290px] sm:w-[305px]"} drop-shadow-[0_10px_22px_rgba(30,29,27,0.2)] ${className}`}>
      {/* Prominent light torn-fiber lip peeking under the diagonal tear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-y-[6px] bg-surface-elevated"
        style={{
          clipPath:
            "polygon(0 73%, 100% 43%, 100% 73%, 88% 76%, 76% 81%, 63% 84%, 50% 88%, 36% 91%, 23% 95%, 10% 96%, 0 99%)",
        }}
      />
      <div
        className="relative w-full bg-surface p-3 pb-10"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--surface) 58%, var(--ink-subtle) 42%)",
          clipPath:
            "polygon(0 0, 100% 0, 100% 68%, 89% 72%, 78% 76%, 66% 80%, 54% 83%, 41% 87%, 28% 90%, 15% 94%, 5% 96%, 0 98%)",
        }}>
        <div
          className="border-[1.5px] border-ink-muted/75 px-4 pt-3.5 pb-6"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in srgb, var(--ink-muted) 42%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--ink-muted) 42%, transparent) 1px, transparent 1px)",
            backgroundSize: "19px 19px",
          }}>
          <p className="font-mono text-[22px] leading-[1.2] font-normal tracking-[-0.02em] text-ink sm:text-[25px]">
            Every
            <br />
            tap
            <br />
            counts.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Scrap 3: Paperclipped muted-sage cutout ("Desain untuk jempol.").
 */
export function ScrapDetails({ className = "", fluid = false }: ScrapProps) {
  return (
    <div
      className={`${fluid ? "w-full" : "w-[260px] sm:w-[270px]"} bg-surface px-7 pt-11 pb-9 drop-shadow-[0_10px_22px_rgba(30,29,27,0.18)] ${className}`}
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--surface) 74%, var(--ink-subtle) 26%)",
        clipPath: "polygon(0.5% 1%, 99% 0%, 100% 98.5%, 0% 100%)",
      }}>
      <svg
        width="24"
        height="46"
        viewBox="0 0 24 44"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-7 -rotate-6 text-ink-muted">
        <path
          d="M17 11V31C17 35.418 13.418 39 9 39C4.582 39 1 35.418 1 31V8C1 3.582 4.582 0 9 0C13.418 0 17 3.582 17 8V28C17 30.209 15.209 32 13 32C10.791 32 9 30.209 9 28V10"
          stroke="currentColor"
          strokeWidth="2.9"
          strokeLinecap="round"
        />
      </svg>
      <p className="font-serif text-[30px] leading-[1.02] font-semibold tracking-[-0.025em] whitespace-nowrap italic text-ink sm:text-[34px]">
        Built for
        <br />
        the thumb.
      </p>
    </div>
  );
}

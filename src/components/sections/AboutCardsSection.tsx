const ENERGY_ITEMS = [
  "Learning something new",
  "A good nap",
  "Good food, especially when someone else is paying",
] as const;

const SOUL_ITEMS = [
  "Gaming for hours",
  "Getting lost in music",
  "Laughing with friends",
] as const;

const NERD_OUT_ITEMS = ["Games", "More games", "Still games"] as const;

/**
 * Page 4 of the 4-page notebook: two overlapping tilted cards on the bottom spread.
 * Left: Cream card with 4-block solid accent collage + paperclip + serif "energy" list.
 * Right: Solid accent card with masking tape + handwritten lists.
 */
export function AboutCardsSection() {
  return (
    <section
      aria-label="Things I enjoy"
      className="relative flex h-full w-full flex-col justify-center overflow-hidden rounded-[12px] bg-canvas px-4 py-4 text-ink shadow-md sm:rounded-[22px] sm:px-7 sm:py-5 sm:shadow-none md:px-10 md:py-6 lg:px-14 lg:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(221, 215, 204, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(221, 215, 204, 0.55) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 88%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 88%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-0">
        <article className="relative z-10 flex w-full flex-col justify-between rounded-[12px] border border-hairline bg-surface-elevated p-3.5 text-accent shadow-[0_14px_34px_rgba(30,29,27,0.16)] sm:w-[49%] sm:-rotate-[1.2deg] sm:p-4 md:p-5 lg:w-[48%] lg:p-6">
          <svg
            width="20"
            height="38"
            viewBox="0 0 20 38"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 left-7 -rotate-6 text-ink-muted">
            <path
              d="M14 10V27C14 30.314 11.314 33 8 33C4.686 33 2 30.314 2 27V7C2 4.239 4.239 2 7 2C9.761 2 12 4.239 12 7V24C12 25.657 10.657 27 9 27C7.343 27 6 25.657 6 24V9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:gap-3" aria-hidden="true">
            <div className="flex flex-col gap-1.5 sm:gap-2 lg:gap-3">
              <div className="aspect-[2.4/1] w-full bg-accent sm:aspect-[1.3/1] lg:aspect-[1/1.05]" />
              <div className="aspect-[3.2/1] w-full rounded-full bg-accent sm:aspect-[2/1] lg:aspect-[1.65/1]" />
            </div>
            <div className="flex flex-col gap-1.5 sm:gap-2 lg:gap-3">
              <div className="aspect-[3/1] w-full bg-accent sm:aspect-[1.8/1] lg:aspect-[1.45/1]" />
              <div className="aspect-[2.5/1] w-full bg-accent sm:aspect-[1.35/1] lg:aspect-[1/1.12]" />
            </div>
          </div>

          <div className="mt-3 sm:mt-3.5 lg:mt-6">
            <h2 className="font-serif text-[17px] font-medium tracking-tight text-accent sm:text-[17px] md:text-[19px] lg:text-[21px]">
              What keeps me going
            </h2>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-5 font-serif text-[13.5px] leading-[1.3] text-accent sm:mt-2 sm:space-y-0.5 sm:text-[13px] sm:leading-[1.3] md:text-[14px] lg:mt-2.5 lg:space-y-1 lg:text-[15.5px] lg:leading-[1.35]">
              {ENERGY_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="relative z-0 flex w-full flex-col justify-center rounded-[12px] bg-accent px-4 py-4 text-canvas shadow-[0_14px_34px_rgba(30,29,27,0.2)] sm:-ml-4 sm:mt-1 sm:min-h-[280px] sm:w-[51%] sm:rotate-[1.2deg] sm:px-6 sm:py-5 sm:pl-8 md:min-h-[320px] md:px-7 md:py-6 md:pl-9 lg:-ml-5 lg:mt-2 lg:min-h-[370px] lg:w-[50%] lg:px-8 lg:py-8 lg:pl-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 right-10 h-5 w-16 rotate-3 bg-canvas/80 shadow-xs"
          />

          <div>
            <h2 className="font-hand text-[16px] leading-snug text-canvas sm:text-[17px] md:text-[18px] lg:text-[20px]">
              What makes me happy
            </h2>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 font-hand text-[14.5px] leading-[1.25] text-canvas/95 sm:mt-1.5 sm:text-[14.5px] md:text-[16px] lg:mt-2.5 lg:space-y-1 lg:text-[17.5px] lg:leading-[1.35]">
              {SOUL_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-3 sm:mt-4 lg:mt-7">
            <h2 className="font-hand text-[16px] leading-snug text-canvas sm:text-[17px] md:text-[18px] lg:text-[20px]">
              What I can talk about for hours
            </h2>
            <p className="pl-5 font-hand text-[13.5px] leading-snug text-canvas/90 sm:pl-6 sm:text-[14px] md:text-[15px] lg:pl-8 lg:text-[16.5px]">
              (besides code)
            </p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 font-hand text-[14.5px] leading-[1.25] text-canvas/95 sm:mt-1.5 sm:text-[14.5px] md:text-[16px] lg:mt-2.5 lg:space-y-1 lg:text-[17.5px] lg:leading-[1.35]">
              {NERD_OUT_ITEMS.map((item, idx) => (
                <li key={`${item}-${idx}`}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

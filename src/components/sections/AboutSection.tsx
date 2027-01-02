import { PortraitSketch } from "@/components/illustrations/PortraitSketch";

const ABOUT_CARD = {
  statement:
    "I build mobile apps that are fast, thoughtful, and easy to use.",
  stickyTitle: "I'm a mobile developer,\nbut I'm also...",
  traits: [
    "a gamer",
    "a huge LANY fan",
    "an anime watcher",
    "a novel reader",
  ] as const,
};

/**
 * Page 2 of the 4-page notebook: grid-paper About spread with editorial statement,
 * sticky note on the left, and a free-form tilted pencil sketch portrait on the right.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex h-full w-full flex-col justify-start overflow-hidden rounded-[12px] bg-canvas px-5 pt-6 pb-4 text-ink shadow-md sm:justify-center sm:rounded-[22px] sm:px-8 sm:py-5 sm:shadow-none md:px-10 md:py-6 lg:px-14 lg:py-7">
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

      <h2
        id="about-heading"
        className="relative z-10 max-w-[34ch] font-serif text-xl leading-[1.15] font-medium tracking-[-0.02em] text-accent sm:text-[21px] md:text-[24px] lg:text-[29px]">
        {ABOUT_CARD.statement}
      </h2>

      <div className="relative z-10 mt-3 flex min-h-0 flex-1 flex-col items-start gap-2 min-[440px]:flex-row min-[440px]:items-center min-[440px]:gap-5 sm:mt-4 sm:flex-none sm:gap-6 md:mt-6 md:gap-10 lg:mt-7 lg:gap-16">
        <div className="relative w-full max-w-[250px] shrink-0 -rotate-[1.2deg] border border-hairline bg-surface-elevated px-4 pt-5 pb-3.5 shadow-[0_8px_22px_rgba(30,29,27,0.1)] min-[440px]:max-w-[235px] sm:max-w-[270px] sm:px-6 sm:pt-7 sm:pb-6 md:max-w-[320px] md:px-7 md:pt-8 md:pb-8 lg:max-w-[370px] lg:px-8 lg:pt-10 lg:pb-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-18 -translate-x-1/2 bg-accent/85 shadow-[0_1px_3px_rgba(0,0,0,0.18)] sm:-top-3 sm:h-6 sm:w-20 lg:-top-3.5 lg:h-7 lg:w-24"
          />

          <p className="whitespace-pre-line font-hand text-[15px] leading-[1.2] text-accent sm:text-[18px] sm:leading-[1.22] md:text-[20px] lg:text-[23px] lg:leading-[1.24]">
            {ABOUT_CARD.stickyTitle}
          </p>

          <ul className="mt-1.5 space-y-0.5 pl-3 font-hand text-[15px] leading-[1.2] text-accent sm:mt-2.5 sm:space-y-1 sm:pl-4 sm:text-[18px] sm:leading-[1.22] md:mt-3 md:space-y-1.5 md:text-[20px] lg:mt-4 lg:space-y-2 lg:text-[23px] lg:leading-[1.24]">
            {ABOUT_CARD.traits.map((trait) => (
              <li key={trait}>{trait}</li>
            ))}
          </ul>
        </div>

        <div className="flex min-h-0 w-full flex-1 items-center justify-center sm:w-auto sm:justify-end">
          <PortraitSketch className="h-auto max-h-full w-[130px] min-[440px]:w-[165px] sm:max-h-none sm:w-[205px] md:w-[250px] lg:w-[320px]" />
        </div>
      </div>
    </section>
  );
}

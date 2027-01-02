import {
  DoodleAnya,
  DoodleCamera,
  DoodleElizabeth,
  DoodleForestSpirit,
  DoodleGamepad,
  DoodleGodzilla,
  DoodleNobitaCry,
  DoodleStrawHat,
} from "@/components/illustrations/DeskDoodles";

interface ShowcaseCardData {
  id: string;
  alt: string;
  imageSrc: string;
  heightClass: string;
  rotateClass: string;
}

interface CategoryBand {
  id: string;
  label: string;
  left: ShowcaseCardData[];
  right: ShowcaseCardData[];
}

const CATEGORY_BANDS: CategoryBand[] = [
  {
    id: "clarity",
    label: "Category 1 · Keep it light & fast",
    left: [
      {
        id: "clarity-1",
        alt: "Showcase card 01",
        imageSrc: "/images/projects/kimiaxplore-1.webp",
        heightClass: "h-[250px]",
        rotateClass: "md:-rotate-[2deg]",
      },
      {
        id: "clarity-2",
        alt: "Showcase card 02",
        imageSrc: "/images/projects/kimiaxplore-1.webp",
        heightClass: "h-[225px]",
        rotateClass: "md:rotate-[1.4deg]",
      },
    ],
    right: [
      {
        id: "clarity-3",
        alt: "Showcase card 03",
        imageSrc: "/images/projects/kimiaxplore-1.webp",
        heightClass: "h-[235px]",
        rotateClass: "md:rotate-[1.8deg]",
      },
      {
        id: "clarity-4",
        alt: "Showcase card 04",
        imageSrc: "/images/projects/kimiaxplore-1.webp",
        heightClass: "h-[255px]",
        rotateClass: "md:-rotate-[1.4deg]",
      },
    ],
  },
  {
    id: "lightweight",
    label: "Category 2 · Every tap counts",
    left: [
      {
        id: "lightweight-1",
        alt: "Showcase card 05",
        imageSrc: "/images/showcase/temanresto-map.webp",
        heightClass: "h-[230px]",
        rotateClass: "md:rotate-[1.4deg]",
      },
      {
        id: "lightweight-2",
        alt: "Showcase card 06",
        imageSrc: "/images/showcase/temanresto-map.webp",
        heightClass: "h-[255px]",
        rotateClass: "md:-rotate-[1.8deg]",
      },
    ],
    right: [
      {
        id: "lightweight-3",
        alt: "Showcase card 07",
        imageSrc: "/images/showcase/temanresto-map.webp",
        heightClass: "h-[260px]",
        rotateClass: "md:-rotate-[1.5deg]",
      },
      {
        id: "lightweight-4",
        alt: "Showcase card 08",
        imageSrc: "/images/showcase/temanresto-map.webp",
        heightClass: "h-[225px]",
        rotateClass: "md:rotate-[1.6deg]",
      },
    ],
  },
  {
    id: "details",
    label: "Category 3 · Built for the thumb",
    left: [
      {
        id: "details-1",
        alt: "Showcase card 09",
        imageSrc: "/images/projects/ngirit-2.webp",
        heightClass: "h-[245px]",
        rotateClass: "md:-rotate-[1.6deg]",
      },
      {
        id: "details-2",
        alt: "Showcase card 10",
        imageSrc: "/images/projects/ngirit-2.webp",
        heightClass: "h-[225px]",
        rotateClass: "md:rotate-[1.3deg]",
      },
    ],
    right: [
      {
        id: "details-3",
        alt: "Showcase card 11",
        imageSrc: "/images/projects/ngirit-2.webp",
        heightClass: "h-[235px]",
        rotateClass: "md:rotate-[1.7deg]",
      },
      {
        id: "details-4",
        alt: "Showcase card 12",
        imageSrc: "/images/projects/ngirit-2.webp",
        heightClass: "h-[250px]",
        rotateClass: "md:-rotate-[1.4deg]",
      },
    ],
  },
];

function ShowcaseCard({ card }: { card: ShowcaseCardData }) {
  return (
    <div
      aria-label={card.alt}
      className={`relative z-10 block w-[310px] rounded-[12px] border-[5px] border-surface-elevated bg-surface-elevated shadow-[0_18px_42px_rgba(0,0,0,0.48)] sm:w-[360px] md:w-auto ${card.rotateClass}`}>
      <div
        className={`overflow-hidden rounded-[8px] bg-canvas ${card.heightClass}`}>
        {card.imageSrc ? (
          <img
            src={card.imageSrc}
            alt={card.alt}
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>
    </div>
  );
}

/**
 * Floating UI showcase directly on the dark desk below the notebook.
 * Organized into 3 spaced category bands (4 cards each) flanking the open center lane
 * so the descending principle paper stack has dedicated breathing room between transitions.
 */
export function VisualShowcaseSection() {
  return (
    <section
      aria-label="Visual work showcase"
      className="relative mx-auto w-full max-w-[1280px] px-5 pt-36 pb-14 sm:px-8 sm:pt-52 sm:pb-20">
      <div className="relative space-y-44 sm:space-y-60">
        {/* Continuous landing lane for HeroToShowcaseFlow's sticky paper stack (left on mobile, center on md+) */}
        <div
          data-scraps-target
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[44%] md:left-1/3 md:w-1/3"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:absolute md:inset-0 md:block">
          <DoodleForestSpirit className="absolute -top-28 left-6 -rotate-6 text-canvas/80 lg:left-12" />
          <DoodleElizabeth className="absolute -bottom-28 left-8 -rotate-6 text-canvas/80 lg:left-16" />
          <DoodleStrawHat className="absolute -bottom-20 right-8 rotate-[9deg] text-canvas/80 lg:right-16" />
        </div>

        {CATEGORY_BANDS.map((band) => (
          <div
            key={band.id}
            data-category-band={band.id}
            aria-label={band.label}
            className="relative grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-6">
            {band.id === "lightweight" && (
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:absolute md:inset-0 md:block">
                <DoodleNobitaCry className="absolute -top-36 left-4 -rotate-6 text-canvas/80 lg:left-10" />
                <DoodleGodzilla className="absolute -top-40 right-4 rotate-[6deg] text-canvas/80 lg:right-12" />
                <DoodleGamepad className="absolute top-[46%] -left-10 -rotate-12 text-canvas/75 xl:-left-16" />
              </div>
            )}
            {band.id === "details" && (
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:absolute md:inset-0 md:block">
                <DoodleAnya className="absolute -top-[122px] left-4 -rotate-6 text-canvas/80 lg:left-10" />
                <DoodleCamera className="absolute -top-32 right-6 rotate-[8deg] text-canvas/80 lg:right-14" />
              </div>
            )}
            <div className="flex flex-col gap-10 pl-[58%] sm:pl-[54%] md:col-span-4 md:gap-24 md:pl-0">
              {band.left.map((card) => (
                <ShowcaseCard key={card.id} card={card} />
              ))}
            </div>

            <div aria-hidden="true" className="hidden md:col-span-4 md:block" />

            <div className="flex flex-col gap-10 pl-[58%] sm:pl-[54%] md:col-span-4 md:gap-24 md:pt-20 md:pl-0">
              {band.right.map((card) => (
                <ShowcaseCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

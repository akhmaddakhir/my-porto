export interface OtherProjectItem {
  id: string;
  title: string;
  imageSrc: string;
  href: string;
}

export interface FolioProject {
  id: string;
  index: string;
  year: string;
  tabLabel: string;
  title: string;
  role: string;
  summary?: string;
  summaryPoints?: { name: string; description: string }[];
  href?: string;
  siteHref?: string;
  urlLabel?: string;
  webScrollSrc?: string;
  screens?: string[];
  labeledSlides?: OtherProjectItem[];
  imageSrc?: string;
}

const OTHER_PROJECTS: OtherProjectItem[] = [
  {
    id: "ngirit",
    title: "Ngirit",
    imageSrc: "/images/projects/ngirit-1.webp",
    href: "https://github.com/akhmaddakhir/ngirit_app",
  },
  {
    id: "dzikr",
    title: "Dzikr",
    imageSrc: "/images/projects/dzikr-1.webp",
    href: "https://github.com/akhmaddakhir/Dzikr",
  },
  {
    id: "appblocker",
    title: "AppBlocker",
    imageSrc: "/images/projects/appblocker-1.webp",
    href: "https://github.com/akhmaddakhir/AppBlocker",
  },
];

export const FOLIO_PROJECTS: FolioProject[] = [
  {
    id: "kimiaxplore",
    index: "01",
    year: "2026",
    tabLabel: "KimiaXplore",
    title: "KimiaXplore",
    role: "Mobile App",
    summary:
      "Chemistry learning app for high school students, with lessons, flashcards, quizzes, simulations, and an AI tutor.",
    href: "https://github.com/akhmaddakhir/KimiaXplore",
    screens: [
      "/images/projects/kimiaxplore-1.webp",
      "/images/projects/kimiaxplore-2.webp",
    ],
  },
  {
    id: "teman-resto",
    index: "02",
    year: "2026",
    tabLabel: "Teman Resto",
    title: "Teman Resto",
    role: "Mobile App",
    summary:
      "Restaurant reservation app with table booking and route maps, plus a dashboard for restaurant partners.",
    href: "https://github.com/akhmaddakhir/Teman-Resto",
    screens: [
      "/images/projects/teman-resto-1.webp",
      "/images/projects/teman-resto-2.webp",
    ],
  },
  {
    id: "teman-singgah",
    index: "03",
    year: "2026",
    tabLabel: "Teman Singgah",
    title: "Teman Singgah",
    role: "Web App",
    summary:
      "Lodging booking website for browsing and booking stays, with a dashboard for hosts.",
    href: "https://github.com/akhmaddakhir/Teman-Singgah",
    siteHref: "https://temansinggah.web.id",
    urlLabel: "temansinggah.web.id",
    webScrollSrc: "/images/projects/teman-singgah-full.webp",
  },
  {
    id: "other",
    index: "04",
    year: "2026",
    tabLabel: "Other",
    title: "Other Projects",
    role: "Mobile & Utility Apps",
    summaryPoints: [
      {
        name: "Ngirit",
        description:
          "a budgeting app that locks QRIS and transfers when your spending limit runs out.",
      },
      {
        name: "Dzikr",
        description:
          "a tasbih and dhikr app with a floating counter, so you can keep counting while using other apps.",
      },
      {
        name: "AppBlocker",
        description: "blocks selected apps until the time you set.",
      },
    ],
    labeledSlides: OTHER_PROJECTS,
  },
];

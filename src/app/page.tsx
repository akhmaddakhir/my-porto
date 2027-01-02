import { AboutCardsSection } from "@/components/sections/AboutCardsSection";
import { AboutPolaroid } from "@/components/ui/AboutPolaroid";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CuttingMatSection } from "@/components/sections/CuttingMatSection";
import { DeskDoodleFilter } from "@/components/illustrations/DeskDoodles";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroToShowcaseFlow } from "@/components/notebook/HeroToShowcaseFlow";
import { NotebookFold } from "@/components/notebook/NotebookFold";
import {
  NotebookRunway,
  NotebookShell,
  NotebookSpine,
} from "@/components/notebook/NotebookShell";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { VisualShowcaseSection } from "@/components/sections/VisualShowcaseSection";

export default function Home() {
  return (
    <main
      className="relative min-h-[100dvh] w-full overflow-x-clip bg-ink pt-12 pb-8 text-canvas sm:pt-14 sm:pb-10 lg:pt-[76px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 26% at 50% 6%, rgba(246, 244, 239, 0.07) 0%, transparent 72%), radial-gradient(rgba(246, 244, 239, 0.055) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 28px 28px",
      }}>
      <DeskDoodleFilter />

      <HeroToShowcaseFlow>
        <NotebookRunway>
          <NotebookShell>
            <NotebookFold
              page1={<HeroSection />}
              page2={<AboutSection />}
              page3={<AboutCardsSection />}
              page4={<PrinciplesSection />}
              spine={<NotebookSpine withRibbon />}
            />
          </NotebookShell>
        </NotebookRunway>

        <VisualShowcaseSection />
      </HeroToShowcaseFlow>

      <CuttingMatSection />
      <AboutPolaroid />
      <ContactSection />
    </main>
  );
}

"use client";
import Scene from "../Scene";
import TransparentReveal from "../sections/TransparentReveal";
import ValuePillars from "../sections/ValuePillars";
import SolutionsExplorer from "../sections/SolutionsExplorer";
import TechnologyShowcase from "../sections/TechnologyShowcase";
import WasteToValue from "../sections/WasteToValue";
import ImpactDashboard from "../sections/ImpactDashboard";
import SdgExplorer from "../sections/SdgExplorer";
import UaeGccSection from "../sections/UaeGccSection";
import InsightsStrip from "../sections/InsightsStrip";
import GlobalPresence from "../sections/GlobalPresence";
import PartnerCta from "../sections/PartnerCta";

export default function Home() {
  return (
    <div data-home-page>
      <Scene />
      <TransparentReveal />
      <ValuePillars />
      <SolutionsExplorer />
      <TechnologyShowcase />
      <WasteToValue />
      <ImpactDashboard />
      <SdgExplorer />
      <UaeGccSection />
      <InsightsStrip />
      <GlobalPresence />

      <PartnerCta />
    </div>
  );
}

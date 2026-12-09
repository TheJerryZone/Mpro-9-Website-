"use client";
import Link from "next/link";
import { useT } from "../../lib/i18n";
import Scene from "../Scene";
import TransparentReveal from "../sections/TransparentReveal";
import HelixRibbonShowcase from "../sections/HelixRibbonShowcase";
import ValuePillars from "../sections/ValuePillars";
import SolutionsExplorer from "../sections/SolutionsExplorer";
import TechnologyShowcase from "../sections/TechnologyShowcase";
import WasteToValue from "../sections/WasteToValue";
import ImpactDashboard from "../sections/ImpactDashboard";
import SdgExplorer from "../sections/SdgExplorer";
import UaeGccSection from "../sections/UaeGccSection";
import InsightsStrip from "../sections/InsightsStrip";
import GlobalPresence from "../sections/GlobalPresence";
import { IconArrow } from "../Icons";

export default function Home() {
  const t = useT();

  return (
    <>
      <Scene />
      <TransparentReveal />
      <HelixRibbonShowcase />
      <ValuePillars />
      <SolutionsExplorer />
      <TechnologyShowcase />
      <WasteToValue />
      <ImpactDashboard />
      <SdgExplorer />
      <UaeGccSection />
      <InsightsStrip />
      <GlobalPresence />

      {}
      <section data-reveal-group className="relative overflow-hidden border-t border-black/10 bg-[linear-gradient(180deg,#f6faf5_0%,#eef6f1_55%,#e6f0ea_100%)] pb-12 pt-20 text-ink lg:pb-16 lg:pt-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 78%, rgba(21, 150, 106, 0.09) 0%, transparent 45%), radial-gradient(circle at 80% 24%, rgba(242, 140, 56, 0.09) 0%, transparent 50%)",
          }}
          aria-hidden="true"
        />

          <div className="wrap relative text-center">
          <span className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white/60 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-forest">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            {t("PARTNER WITH MPRO9", "تعاون مع MPRO9")}
          </span>

          <h2 className="display mx-auto mt-4 max-w-3xl text-[clamp(1.55rem,2.7vw,2.35rem)] leading-[1.12] text-ink">
            {t("Let's Create Measurable Environmental and Economic Value Together.", "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس.")}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/70">
            {t(
              "Talk to our team about your waste, sustainability and Net Zero challenges.",
              "تحدّث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري."
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact?subject=consultation" className="btn btn-orange px-6 py-3 text-xs font-bold shadow-lg">
              {t("Book a Consultation", "احجز استشارة")}
              <IconArrow className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="btn btn-emerald px-6 py-3 text-xs font-bold"
            >
              {t("Contact MPRO9", "تواصل مع MPRO9")}
              <IconArrow className="h-4 w-4" />
            </Link>
            <a href="#impact-simulator" className="btn border-ink/20 bg-white/60 px-5 py-3 text-xs font-semibold text-ink hover:bg-ink hover:text-paper">
              {t("Try Our Interactive Tools", "جرّب أدواتنا التفاعلية")}
            </a>
          </div>

        </div>
      </section>
    </>
  );
}

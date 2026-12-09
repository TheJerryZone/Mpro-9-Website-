import type { Metadata } from "next";
import SustainabilityOverview from "../../../components/services/SustainabilityOverview";
export const metadata: Metadata = {
  title: "Sustainability Solutions",
  description: "Seven specialist sustainability practices spanning municipal systems, corporate Net Zero, EPR, credit eligibility, ESG reporting, smart waste technology and infrastructure.",
  alternates: { canonical: "/services/sustainability-solutions" },
};
export default function Page() { return <SustainabilityOverview />; }

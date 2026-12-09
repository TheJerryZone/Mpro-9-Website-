import type { Metadata } from "next";
import View from "../../components/views/Services";

export const metadata: Metadata = {
  title: "Solutions & Services",
  description:
    "Municipal sustainability, Corporate Net Zero, EPR compliance, carbon-credit eligibility assessment, ESG reporting, smart waste technology and sustainable infrastructure.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Solutions & Services | MPRO 9",
    description: "Integrated solutions across the waste and climate value chain.",
    url: "/services",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export default function Page() {
  return <View />;
}

import type { Metadata } from "next";
import View from "../../components/views/Work";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore MPRO 9 project statuses, the proposed Dubai School Model and our case study verification process.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | MPRO 9",
    description: "Project status, verification and the proposed Dubai School Model.",
    url: "/projects",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export default function Page() {
  return <View />;
}

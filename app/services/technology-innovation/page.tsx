import type { Metadata } from "next";
import TechnologyView from "../../../components/views/TechnologyView";
export const metadata: Metadata = {
  title: "Technology & Innovation",
  description: "WASTRAQ flagship waste intelligence, KARBANTRAQ under development, and Water & Resource Intelligence future concept, with clearly labelled illustrative dashboard previews.",
  alternates: { canonical: "/services/technology-innovation" },
};
export default function Page() { return <TechnologyView />; }

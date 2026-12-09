import type { Metadata } from "next";
import View from "../../components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact MPRO 9 in Dubai, UAE (Global Headquarters) or Mysuru, India (Engineering & Operations Hub).",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact MPRO 9",
    description: "Reach MPRO 9 offices in Dubai and Mysuru.",
    url: "/contact",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export default function Page() {
  return <View />;
}

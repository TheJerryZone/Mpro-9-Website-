import type { Metadata } from "next";
import View from "../../components/views/About";

export const metadata: Metadata = {
  title: "About MPRO 9",
  description:
    "MPRO 9 is an environmental technology and engineering company headquartered in Dubai, UAE with its engineering and operations hub in Mysuru, India.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About MPRO 9",
    description: "Engineering a Circular Future from Dubai and Mysuru.",
    url: "/about",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export default function Page() {
  return <View />;
}

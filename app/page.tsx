import type { Metadata } from "next";
import View from "../components/views/Home";

export const metadata: Metadata = {
  title: { absolute: "MPRO 9 | Engineering a Circular Future" },
  description:
    "Turning Waste into Environmental and Economic Value. Circular economy solutions, WASTRAQ environmental intelligence, Net Zero advisory and recovery engineering from Dubai and Mysuru.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MPRO 9 | Engineering a Circular Future",
    description:
      "We help governments and organisations adopt intelligent circular economy solutions through sustainability technology, environmental intelligence and engineering.",
    url: "/",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export default function Page() {
  return <View />;
}

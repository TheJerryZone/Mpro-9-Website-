import type { Metadata } from "next";
import View from "../../components/views/Work";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Verified sustainability platforms, applied AI waste recognition, robotic sorting systems and digital products built by MPRO 9.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | MPRO 9",
    description: "Verified platforms, environmental technology and engineering work by MPRO 9.",
    url: "/projects",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export default function Page() {
  return <View />;
}

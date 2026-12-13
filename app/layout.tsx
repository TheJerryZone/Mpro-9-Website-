import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "./globals.css";
import Shell from "../components/Shell";
import { ENTRANCE_GATE_SCRIPT } from "../components/entrance/gateScript";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: {
    default: "MPRO 9 | Engineering a Circular Future",
    template: "%s | MPRO 9",
  },
  description:
    "MPRO 9 helps governments, municipalities, manufacturers and organisations adopt intelligent circular economy solutions through sustainability technology, environmental intelligence and engineering.",
  icons: { icon: "https://mpro9.com/assets/icons/mpro9dubai.jpeg" },
  openGraph: {
    type: "website",
    siteName: "MPRO 9",
    images: ["https://mpro9.com/assets/og/mpro9-home.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#05070B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ENTRANCE_GATE_SCRIPT }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

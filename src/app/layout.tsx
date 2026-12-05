import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { hospital } from "@/data/hospital";
import { hospitalJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(hospital.siteUrl),
  title: {
    default: "KK Hospital, Peera Garhi, West Delhi | Multi-Speciality Hospital",
    template: "%s | KK Hospital",
  },
  description: hospital.description,
};

export const viewport: Viewport = {
  themeColor: "#a3222d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
        <BackToTopButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd()) }} />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Hydrate } from "@/components/shared/Hydrate";
import { loadContent } from "@/lib/content";
import { Tracking } from "@/components/shared/Tracking";
import { getSettings } from "@/lib/store";
import { Header } from "@/components/layout/Header";
import { PublicOnly } from "@/components/layout/PublicOnly";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { hospital } from "@/data/hospital";
import { hospitalJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

const baseMetadata: Metadata = {
  metadataBase: new URL(hospital.siteUrl),
  title: {
    default: "KK Hospital, Peera Garhi, Delhi NCR | Multi-Speciality Hospital",
    template: "%s | KK Hospital",
  },
  description: hospital.description,
};

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  const s = await getSettings();
  return {
    ...baseMetadata,
    verification: { google: s.gsc, other: s.fbVerify ? { "facebook-domain-verification": s.fbVerify } : {} },
  };
}

export const viewport: Viewport = {
  themeColor: "#a3222d",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const saved = await loadContent();
  return (
    <html lang="en-IN">
      <body>
        <Hydrate saved={saved} />
        <Tracking s={await getSettings()} />
        <PublicOnly>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
          >
            Skip to content
          </a>
          <Header />
        </PublicOnly>
        <main id="main">{children}</main>
        <PublicOnly>
          <Footer />
          <FloatingWhatsAppButton />
          <BackToTopButton />
        </PublicOnly>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd()) }} />
      </body>
    </html>
  );
}
